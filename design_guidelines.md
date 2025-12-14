# MurilloSkills Gaming Portal - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from gaming portals (Minecraft Wiki, League of Legends Universe) and modern gaming communities (Discord, Reddit) while maintaining a unique RPG/Minecraft aesthetic. This is an experience-focused, visual-rich application where design differentiation is critical.

## Core Design Principles
1. **Immersive Gaming Aesthetic**: Every element should feel like an extension of the Minecraft mod experience
2. **Visual Hierarchy Through Color**: Skills are color-coded (Gold-Warrior, Green-Farmer, Cyan-Fisher, Blue-Miner, Red-Archer, Orange-Blacksmith, Brown-Builder, Purple-Explorer)
3. **Pixel-Perfect Details**: Blend retro pixel art with modern web design conventions
4. **Community-First Design**: Social features are prominent, not hidden

## Typography System

**Display/Headers**: Press Start 2P or Minecraftia (pixel art font via Google Fonts)
- Hero titles: text-4xl to text-6xl
- Section headers: text-2xl to text-3xl
- Card titles: text-xl

**Body/Reading**: Inter or Geist (clean sans-serif via Google Fonts)
- Body text: text-base (16px)
- Small text/labels: text-sm
- Captions: text-xs

**Weight Hierarchy**: 
- Headers: font-bold (pixel fonts are typically single-weight)
- Body: font-normal for text, font-medium for emphasis, font-semibold for buttons/labels

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Tight spacing: p-2, m-2 (elements within cards)
- Standard spacing: p-4, gap-4, m-4 (card padding, grid gaps)
- Section spacing: py-12, py-16, py-20 (vertical section padding)
- Large spacing: py-24, mb-16 (between major sections)

**Container Strategy**:
- Full-width sections: w-full with inner max-w-7xl mx-auto
- Content sections: max-w-6xl mx-auto
- Text content: max-w-3xl for optimal readability

**Responsive Grid System**:
- Mobile (base): Single column, stack all content
- Tablet (md:): 2 columns for cards, side-by-side layouts
- Desktop (lg:): 3-4 columns for skill cards, feature grids

## Component Library

### Navigation
**Desktop Header**: 
- Sticky header with dark background (backdrop-blur for depth)
- Logo left (pixel art or text treatment)
- Main navigation center (Skills Wiki, Blog, Taverna, Profiles)
- Auth/User menu right with status indicator ("15 Adventurers Online")
- Minecraft-style button aesthetic with pixel borders

**Mobile Navigation**:
- Hamburger menu with slide-out drawer
- Same navigation items stacked vertically

### Hero Section
**Video Background Hero**:
- Full-width section with gameplay video background (dim overlay for text readability)
- Centered content with pixel art logo animation (fade-in/scale)
- Pixel-style headline with primary CTA buttons ("Download Mod", "Join Discord")
- Buttons with blurred backgrounds (backdrop-blur-md) for visibility
- Secondary info bar showing mod stats (Downloads, Active Players, Latest Version)

### Cards & Containers
**Skill Cards** (for wiki/selection):
- Border design mimicking Minecraft inventory slots
- Hover effect: subtle lift (translate-y-1) and glow in skill color
- Content: Skill icon, name, current level bar, brief description
- 3-4 column grid on desktop, 2 on tablet, 1 on mobile

**Content Cards** (blog posts, forum posts):
- Subtle border with dark background
- Metadata row (author, date, category badge)
- Hover: border color shift to accent
- Upvote/interaction buttons in footer

**Player Profile Card**:
- Featured 3D skin viewer (react-skinview3d) taking up left 40%
- Right 60%: Player name, level badges, reputation score, active skills
- Achievement badges displayed as pixel art icons in grid

### Interactive Elements

**Skill Tree Visualization**:
- Vertical timeline/tree layout showing levels 1 → 10 → 25 → 50 → 100
- Nodes represent perk unlocks with locked/unlocked states
- Click to reveal perk details in modal or side panel
- Connecting lines between nodes with progress indicator
- GIF/video demos of active abilities (Rain Dance, Titanium Aura)

**Build Calculator**:
- Interactive selector with 8 skill options
- User selects exactly 3 (visual feedback when limit reached)
- Live synergy display showing unlocked combinations (Iron Will, etc.)
- Reset button to clear selection

**Daily Challenges Widget**:
- Dashboard card showing 3-5 active challenges
- Progress bars for community goals ("5,000/10,000 zombies killed")
- Refresh timer countdown
- Pixel art icons for challenge types

### Forms & Inputs
**Text Inputs**:
- Dark background with light border
- Focus state: border glow in accent color
- Pixel-style corners (rounded-sm or sharp corners)
- Error states with red accent and pixel error icon

**Buttons**:
- Primary: Solid background with skill-specific accent, pixel border effect
- Secondary: Outlined with hover fill
- Hover: Subtle brightness increase (brightness-110)
- Active abilities: Prominent buttons with cooldown timers

**Forum Interaction**:
- Upvote/downvote arrows styled as pixel art
- Rich text editor with Minecraft-themed toolbar
- Image upload with drag-drop zone

### Data Display
**Leaderboards/Rankings**:
- Table layout with alternating row backgrounds
- Top 3 highlighted with gold/silver/bronze pixel medals
- Sortable columns (level, reputation, skills)

**XP/Progress Bars**:
- Pixelated progress bar mimicking Minecraft experience bar
- Animated fill on page load (Framer Motion)
- Label showing exact values (50/100 XP)

**Statistics Dashboard**:
- Grid of stat cards (Total XP, Skills Mastered, Reputation, Days Active)
- Large numbers with pixel font
- Icon + label for context

### Modals & Overlays
**Confirmation Screens**:
- Centered modal with dark backdrop
- Pixel-style border and corners
- Clear action buttons (Confirm/Cancel)
- Used for skill selection, prestige, reset

**Image Galleries** (Community Screenshots):
- Masonry grid layout
- Lightbox on click with navigation
- Upload interface for authenticated users

## Animations (Minimal & Purposeful)

**Page Transitions**: Subtle fade-in (200ms) for route changes
**Skill Card Hover**: Transform scale-105 + shadow glow (150ms)
**XP Gain Notification**: Toast animation sliding from top-right with XP amount
**Skill Tree Unlock**: Node pulse effect when viewing newly unlocked perk
**Hero Logo**: Scale + opacity fade-in on initial load (800ms)

**Avoid**: Continuous animations, parallax scrolling, excessive scroll-triggered effects

## Page-Specific Layouts

### Homepage
1. Video Hero with CTAs
2. Daily Challenges Dashboard (3-column cards)
3. Featured Community Posts (2-column grid)
4. Skill Showcase (horizontal scroll of 8 skills with hover previews)
5. Latest Blog Posts (3-column cards)
6. Footer with Discord embed/join button

### Skills Wiki
1. Header with skill selector (8 tabs)
2. Selected skill hero section (large icon, description, color theme)
3. Interactive skill tree visualization
4. Ability demonstrations (video embeds)
5. Related community builds section

### Taverna (Forum)
1. Category filter sidebar (sticky)
2. Post feed (infinite scroll or pagination)
3. Post card: author avatar, title, excerpt, metadata, interaction buttons
4. Floating "Create Post" button

### Player Profile
1. Hero section: 3D skin viewer + stats summary
2. Skill overview (3 active skills with levels)
3. Achievement badges gallery
4. Recent activity feed
5. Reputation leaderboard position

### Blog/Devlog
1. Featured post hero (large image, title overlay)
2. Category filters (Updates, Tutorials, Community, Behind-Scenes)
3. Post grid (3 columns) with featured images
4. Individual post: full-width image header, readable text column (max-w-3xl), related posts footer

## Images

**Hero Section**: Gameplay video background showing mod features (skills in action, builds, combat). Alternative: High-quality screenshot montage if video unavailable.

**Skill Icons**: Custom pixel art icons for each of the 8 skills, matching Minecraft aesthetic

**Blog Post Thumbnails**: Screenshots from the mod, development process images, community-submitted builds

**Profile Backgrounds**: Optional subtle texture or pattern (stone, wood grain) in dark tones

**Community Gallery**: User-submitted screenshots of builds, rare drops, achievements

**Ability Demos**: Short GIF loops or video clips showing active abilities like Rain Dance, Titanium Aura, Treasure Hunter glow effects