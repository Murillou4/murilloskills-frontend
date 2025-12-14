import {
  users,
  posts,
  comments,
  postVotes,
  badges,
  userBadges,
  dailyChallenges,
  blogPosts,
  type User,
  type UpsertUser,
  type Post,
  type InsertPost,
  type Comment,
  type InsertComment,
  type Badge,
  type InsertBadge,
  type UserBadge,
  type DailyChallenge,
  type InsertDailyChallenge,
  type BlogPost,
  type InsertBlogPost,
  type PostVote,
  type InsertPostVote,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserReputation(userId: string, amount: number): Promise<void>;
  
  getPosts(category?: string): Promise<(Post & { author: User })[]>;
  getPost(id: string): Promise<(Post & { author: User }) | undefined>;
  createPost(post: InsertPost): Promise<Post>;
  updatePost(id: string, data: Partial<Post>): Promise<Post | undefined>;
  deletePost(id: string): Promise<void>;
  
  getPostVote(postId: string, userId: string): Promise<PostVote | undefined>;
  upsertPostVote(vote: InsertPostVote): Promise<PostVote>;
  deletePostVote(postId: string, userId: string): Promise<void>;
  updatePostVoteCounts(postId: string): Promise<void>;
  
  getComments(postId: string): Promise<(Comment & { author: User })[]>;
  createComment(comment: InsertComment): Promise<Comment>;
  
  getBadges(): Promise<Badge[]>;
  createBadge(badge: InsertBadge): Promise<Badge>;
  getUserBadges(userId: string): Promise<(UserBadge & { badge: Badge })[]>;
  awardBadge(userId: string, badgeId: string): Promise<UserBadge>;
  
  getDailyChallenges(): Promise<DailyChallenge[]>;
  createDailyChallenge(challenge: InsertDailyChallenge): Promise<DailyChallenge>;
  updateChallengeProgress(id: string, progress: number): Promise<DailyChallenge | undefined>;
  
  getBlogPosts(published?: boolean): Promise<(BlogPost & { author: User | null })[]>;
  getBlogPost(slug: string): Promise<(BlogPost & { author: User | null }) | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: string, data: Partial<BlogPost>): Promise<BlogPost | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserReputation(userId: string, amount: number): Promise<void> {
    await db
      .update(users)
      .set({ reputation: sql`COALESCE(${users.reputation}, 0) + ${amount}` })
      .where(eq(users.id, userId));
  }

  async getPosts(category?: string): Promise<(Post & { author: User })[]> {
    const result = await db.query.posts.findMany({
      with: { author: true },
      orderBy: [desc(posts.createdAt)],
      where: category ? eq(posts.category, category) : undefined,
    });
    return result;
  }

  async getPost(id: string): Promise<(Post & { author: User }) | undefined> {
    const result = await db.query.posts.findFirst({
      with: { author: true },
      where: eq(posts.id, id),
    });
    return result;
  }

  async createPost(post: InsertPost): Promise<Post> {
    const [newPost] = await db.insert(posts).values(post).returning();
    return newPost;
  }

  async updatePost(id: string, data: Partial<Post>): Promise<Post | undefined> {
    const [updated] = await db
      .update(posts)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(posts.id, id))
      .returning();
    return updated;
  }

  async deletePost(id: string): Promise<void> {
    await db.delete(postVotes).where(eq(postVotes.postId, id));
    await db.delete(comments).where(eq(comments.postId, id));
    await db.delete(posts).where(eq(posts.id, id));
  }

  async getPostVote(postId: string, userId: string): Promise<PostVote | undefined> {
    const [vote] = await db
      .select()
      .from(postVotes)
      .where(and(eq(postVotes.postId, postId), eq(postVotes.userId, userId)));
    return vote;
  }

  async upsertPostVote(vote: InsertPostVote): Promise<PostVote> {
    const existing = await this.getPostVote(vote.postId, vote.userId);
    if (existing) {
      const [updated] = await db
        .update(postVotes)
        .set({ value: vote.value })
        .where(and(eq(postVotes.postId, vote.postId), eq(postVotes.userId, vote.userId)))
        .returning();
      return updated;
    }
    const [newVote] = await db.insert(postVotes).values(vote).returning();
    return newVote;
  }

  async deletePostVote(postId: string, userId: string): Promise<void> {
    await db
      .delete(postVotes)
      .where(and(eq(postVotes.postId, postId), eq(postVotes.userId, userId)));
  }

  async updatePostVoteCounts(postId: string): Promise<void> {
    const votes = await db.select().from(postVotes).where(eq(postVotes.postId, postId));
    const upvotes = votes.filter(v => v.value === 1).length;
    const downvotes = votes.filter(v => v.value === -1).length;
    await db.update(posts).set({ upvotes, downvotes }).where(eq(posts.id, postId));
  }

  async getComments(postId: string): Promise<(Comment & { author: User })[]> {
    const result = await db.query.comments.findMany({
      with: { author: true },
      where: eq(comments.postId, postId),
      orderBy: [desc(comments.createdAt)],
    });
    return result;
  }

  async createComment(comment: InsertComment): Promise<Comment> {
    const [newComment] = await db.insert(comments).values(comment).returning();
    return newComment;
  }

  async getBadges(): Promise<Badge[]> {
    return await db.select().from(badges);
  }

  async createBadge(badge: InsertBadge): Promise<Badge> {
    const [newBadge] = await db.insert(badges).values(badge).returning();
    return newBadge;
  }

  async getUserBadges(userId: string): Promise<(UserBadge & { badge: Badge })[]> {
    const result = await db.query.userBadges.findMany({
      with: { badge: true },
      where: eq(userBadges.userId, userId),
    });
    return result;
  }

  async awardBadge(userId: string, badgeId: string): Promise<UserBadge> {
    const [awarded] = await db
      .insert(userBadges)
      .values({ userId, badgeId })
      .returning();
    return awarded;
  }

  async getDailyChallenges(): Promise<DailyChallenge[]> {
    return await db
      .select()
      .from(dailyChallenges)
      .where(eq(dailyChallenges.isActive, true))
      .orderBy(desc(dailyChallenges.createdAt));
  }

  async createDailyChallenge(challenge: InsertDailyChallenge): Promise<DailyChallenge> {
    const [newChallenge] = await db.insert(dailyChallenges).values(challenge).returning();
    return newChallenge;
  }

  async updateChallengeProgress(id: string, progress: number): Promise<DailyChallenge | undefined> {
    const [updated] = await db
      .update(dailyChallenges)
      .set({ currentProgress: progress })
      .where(eq(dailyChallenges.id, id))
      .returning();
    return updated;
  }

  async getBlogPosts(published?: boolean): Promise<(BlogPost & { author: User | null })[]> {
    const result = await db.query.blogPosts.findMany({
      with: { author: true },
      orderBy: [desc(blogPosts.publishedAt)],
      where: published !== undefined ? eq(blogPosts.isPublished, published) : undefined,
    });
    return result;
  }

  async getBlogPost(slug: string): Promise<(BlogPost & { author: User | null }) | undefined> {
    const result = await db.query.blogPosts.findFirst({
      with: { author: true },
      where: eq(blogPosts.slug, slug),
    });
    return result;
  }

  async createBlogPost(post: InsertBlogPost): Promise<BlogPost> {
    const [newPost] = await db.insert(blogPosts).values(post).returning();
    return newPost;
  }

  async updateBlogPost(id: string, data: Partial<BlogPost>): Promise<BlogPost | undefined> {
    const [updated] = await db
      .update(blogPosts)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(blogPosts.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
