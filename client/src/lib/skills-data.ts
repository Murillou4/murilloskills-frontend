import { Pickaxe, Sword, Wheat, Fish, Target, Hammer, Building, Compass } from "lucide-react";

export interface SkillPerk {
  level: number;
  name: string;
  description: string;
  isActive?: boolean;
}

export interface SkillData {
  id: string;
  name: string;
  description: string;
  icon: typeof Pickaxe;
  color: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  perks: SkillPerk[];
  activeAbility?: {
    name: string;
    description: string;
    cooldown: string;
  };
}

export const SKILLS_DATA: SkillData[] = [
  {
    id: "miner",
    name: "Miner",
    description: "Master the depths of the earth. Break blocks faster, find rare ores, and unlock the secrets hidden beneath the surface.",
    icon: Pickaxe,
    color: "skill-miner",
    bgClass: "bg-skill-miner",
    textClass: "text-skill-miner",
    borderClass: "border-skill-miner",
    perks: [
      { level: 1, name: "Apprentice Miner", description: "Begin your journey into the depths" },
      { level: 10, name: "Ore Scanner", description: "Highlight nearby ore veins through walls", isActive: true },
      { level: 25, name: "Fortune's Touch", description: "+15% chance for double ore drops" },
      { level: 50, name: "Vein Miner", description: "Break entire ore veins at once" },
      { level: 75, name: "Night Vision", description: "See clearly in dark caves" },
      { level: 100, name: "Titanium Aura", description: "Immunity to lava and fire damage while mining", isActive: true },
    ],
    activeAbility: {
      name: "Ore Scanner",
      description: "Reveal all ore blocks within 32 blocks for 30 seconds",
      cooldown: "60 seconds",
    },
  },
  {
    id: "warrior",
    name: "Warrior",
    description: "Become the ultimate combat master. Deal devastating damage, resist enemy attacks, and dominate any battlefield.",
    icon: Sword,
    color: "skill-warrior",
    bgClass: "bg-skill-warrior",
    textClass: "text-skill-warrior",
    borderClass: "border-skill-warrior",
    perks: [
      { level: 1, name: "Battle Ready", description: "Your combat journey begins" },
      { level: 10, name: "Iron Will", description: "+10% damage resistance in combat" },
      { level: 25, name: "Berserker", description: "+25% attack damage when below 50% health" },
      { level: 50, name: "Lifesteal", description: "Heal 5% of damage dealt to enemies" },
      { level: 75, name: "Battle Cry", description: "Intimidate nearby enemies, reducing their damage" },
      { level: 100, name: "Immortal Rage", description: "Survive one fatal hit every 5 minutes", isActive: true },
    ],
    activeAbility: {
      name: "Battle Cry",
      description: "All enemies within 10 blocks deal 30% less damage for 15 seconds",
      cooldown: "90 seconds",
    },
  },
  {
    id: "farmer",
    name: "Farmer",
    description: "Cultivate the land with supernatural efficiency. Grow crops faster, harvest more, and become one with nature.",
    icon: Wheat,
    color: "skill-farmer",
    bgClass: "bg-skill-farmer",
    textClass: "text-skill-farmer",
    borderClass: "border-skill-farmer",
    perks: [
      { level: 1, name: "Green Thumb", description: "Your farming adventure starts here" },
      { level: 10, name: "Quick Growth", description: "Crops near you grow 15% faster" },
      { level: 25, name: "Bountiful Harvest", description: "+25% crop yield when harvesting" },
      { level: 50, name: "Area Planting", description: "Plant seeds in a 3x3 area at once" },
      { level: 75, name: "Auto Replant", description: "Harvested crops automatically replant" },
      { level: 100, name: "Rain Dance", description: "Summon rain to boost all crop growth", isActive: true },
    ],
    activeAbility: {
      name: "Rain Dance",
      description: "Summon rain for 5 minutes, tripling crop growth speed",
      cooldown: "10 minutes",
    },
  },
  {
    id: "fisher",
    name: "Fisher",
    description: "Master the art of fishing. Catch rare treasures, hook legendary fish, and unlock the mysteries of the deep.",
    icon: Fish,
    color: "skill-fisher",
    bgClass: "bg-skill-fisher",
    textClass: "text-skill-fisher",
    borderClass: "border-skill-fisher",
    perks: [
      { level: 1, name: "First Cast", description: "Begin your fishing journey" },
      { level: 10, name: "Quick Catch", description: "Fish bite 20% faster" },
      { level: 25, name: "Treasure Hunter", description: "+30% chance to find treasure", isActive: true },
      { level: 50, name: "Double Hook", description: "Chance to catch two items at once" },
      { level: 75, name: "Water Breathing", description: "Breathe underwater indefinitely" },
      { level: 100, name: "Legendary Angler", description: "Catch exclusive legendary fish and items" },
    ],
    activeAbility: {
      name: "Treasure Sense",
      description: "Highlight nearby underwater treasures and shipwrecks for 2 minutes",
      cooldown: "5 minutes",
    },
  },
  {
    id: "archer",
    name: "Archer",
    description: "Perfect your ranged combat skills. Shoot faster, hit harder, and never miss your target.",
    icon: Target,
    color: "skill-archer",
    bgClass: "bg-skill-archer",
    textClass: "text-skill-archer",
    borderClass: "border-skill-archer",
    perks: [
      { level: 1, name: "Novice Archer", description: "Take aim and begin" },
      { level: 10, name: "Swift Draw", description: "Draw your bow 15% faster" },
      { level: 25, name: "Piercing Shot", description: "Arrows pierce through enemies" },
      { level: 50, name: "Explosive Arrows", description: "Critical hits cause small explosions" },
      { level: 75, name: "Infinite Quiver", description: "50% chance arrows aren't consumed" },
      { level: 100, name: "Rain of Arrows", description: "Fire a devastating barrage of arrows", isActive: true },
    ],
    activeAbility: {
      name: "Rain of Arrows",
      description: "Fire 20 arrows in a cone dealing massive damage",
      cooldown: "2 minutes",
    },
  },
  {
    id: "blacksmith",
    name: "Blacksmith",
    description: "Forge legendary equipment. Enhance your gear, reduce repair costs, and craft items of unmatched quality.",
    icon: Hammer,
    color: "skill-blacksmith",
    bgClass: "bg-skill-blacksmith",
    textClass: "text-skill-blacksmith",
    borderClass: "border-skill-blacksmith",
    perks: [
      { level: 1, name: "Apprentice Smith", description: "Begin learning the forge" },
      { level: 10, name: "Efficient Repairs", description: "Repairs cost 20% less XP" },
      { level: 25, name: "Masterwork", description: "+15% tool and armor durability" },
      { level: 50, name: "Enchant Boost", description: "Enchanting costs reduced by 25%" },
      { level: 75, name: "Unbreaking Touch", description: "Items have increased durability" },
      { level: 100, name: "Legendary Forge", description: "Craft exclusive legendary items" },
    ],
    activeAbility: {
      name: "Instant Repair",
      description: "Fully repair all equipped items instantly",
      cooldown: "15 minutes",
    },
  },
  {
    id: "builder",
    name: "Builder",
    description: "Construct magnificent structures. Place blocks faster, extend your reach, and build beyond imagination.",
    icon: Building,
    color: "skill-builder",
    bgClass: "bg-skill-builder",
    textClass: "text-skill-builder",
    borderClass: "border-skill-builder",
    perks: [
      { level: 1, name: "Foundation Layer", description: "Start your building career" },
      { level: 10, name: "Extended Reach", description: "+2 blocks placement range" },
      { level: 25, name: "Scaffold Master", description: "Climb scaffolding faster" },
      { level: 50, name: "Hollow Fill", description: "Place blocks in hollow cube shapes" },
      { level: 75, name: "Flight Mode", description: "Temporary creative-like flight while building" },
      { level: 100, name: "Instant Build", description: "Place multiple blocks instantly", isActive: true },
    ],
    activeAbility: {
      name: "Builder's Flight",
      description: "Gain creative-like flight for 3 minutes",
      cooldown: "10 minutes",
    },
  },
  {
    id: "explorer",
    name: "Explorer",
    description: "Traverse the world with unmatched speed. Move faster, fall safer, and discover hidden treasures everywhere.",
    icon: Compass,
    color: "skill-explorer",
    bgClass: "bg-skill-explorer",
    textClass: "text-skill-explorer",
    borderClass: "border-skill-explorer",
    perks: [
      { level: 1, name: "Wanderer", description: "Begin your exploration" },
      { level: 10, name: "Swift Stride", description: "+10% movement speed" },
      { level: 25, name: "Feather Fall", description: "Reduced fall damage" },
      { level: 50, name: "Step Assist", description: "Auto-jump up single blocks" },
      { level: 75, name: "Endurance", description: "Hunger depletes 30% slower" },
      { level: 100, name: "Cartographer", description: "Reveal entire chunks on your map", isActive: true },
    ],
    activeAbility: {
      name: "Dash",
      description: "Burst forward with extreme speed for 3 seconds",
      cooldown: "30 seconds",
    },
  },
];

export const SYNERGIES = [
  {
    id: "iron-will",
    name: "Iron Will",
    skills: ["warrior", "miner"],
    description: "Gain bonus defense while underground",
    bonus: "+20% damage resistance below Y=60",
  },
  {
    id: "natures-blessing",
    name: "Nature's Blessing",
    skills: ["farmer", "fisher"],
    description: "Crops and fishing have improved yields near water",
    bonus: "+15% yield near water sources",
  },
  {
    id: "forge-master",
    name: "Forge Master",
    skills: ["blacksmith", "miner"],
    description: "Ores yield extra ingots when smelted",
    bonus: "+25% smelting output",
  },
  {
    id: "swift-hunter",
    name: "Swift Hunter",
    skills: ["archer", "explorer"],
    description: "Movement speed bonus while holding a bow",
    bonus: "+15% speed with bow equipped",
  },
  {
    id: "master-builder",
    name: "Master Builder",
    skills: ["builder", "blacksmith"],
    description: "Crafted building blocks have enhanced durability",
    bonus: "Placed blocks take 50% less damage",
  },
  {
    id: "survival-expert",
    name: "Survival Expert",
    skills: ["farmer", "explorer"],
    description: "Food provides longer saturation",
    bonus: "+40% saturation from food",
  },
  {
    id: "aquatic-warrior",
    name: "Aquatic Warrior",
    skills: ["warrior", "fisher"],
    description: "Deal bonus damage underwater",
    bonus: "+30% damage underwater",
  },
  {
    id: "precision-mining",
    name: "Precision Mining",
    skills: ["miner", "archer"],
    description: "Breaking blocks from far has no penalty",
    bonus: "No mining speed penalty at range",
  },
];

export function getSkillById(id: string): SkillData | undefined {
  return SKILLS_DATA.find(skill => skill.id === id);
}

export function getSynergiesForSkills(skillIds: string[]): typeof SYNERGIES {
  return SYNERGIES.filter(synergy => 
    synergy.skills.every(skillId => skillIds.includes(skillId))
  );
}
