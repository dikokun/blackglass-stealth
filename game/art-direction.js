// BLACKGLASS art direction record: palette, lighting and the
// readability rules the screenshots are judged by. Data beside
// the build, written for the outline.

export const PALETTE = [
  { name: "floor wood warm", use: "living areas", feel: "lived in" },
  { name: "floor tile cool", use: "bathroom and kitchen", feel: "hard and echoing" },
  { name: "wall plaster", use: "room shells", feel: "quiet backdrop" },
  { name: "brick accent", use: "hallway and vault", feel: "weight" },
  { name: "cone amber", use: "player flashlight", feel: "safety" },
  { name: "cone red", use: "guard weapon cone", feel: "danger" },
  { name: "ripple red", use: "player sound", feel: "you are loud" },
  { name: "ripple yellow", use: "guard sound", feel: "they are near" },
  { name: "intel cyan", use: "cores and exit pad", feel: "objective" },
  { name: "fog blue grey", use: "outside the cone", feel: "unknown" },
  { name: "teammate teal", use: "ally marker and label", feel: "friend" },
  { name: "medkit white red", use: "healing loot", feel: "relief" },
];

export const LIGHTING_RULES = [
  "the cone edge is soft, the core is bright",
  "fog never goes fully black, layout stays readable",
  "guard cones are translucent so floors show through",
  "ripples fade over their lifetime, never pop out",
  "the exit pad pulses cyan until extraction completes",
  "smoke lightens the fog instead of hiding it",
  "muzzle flash lights the shooter for one frame",
  "intel cores glow through fog at short range",
];

export const READABILITY_RULES = [
  "every label sits attached to the thing it names",
  "no HUD element overlaps another at screenshot size",
  "hero cards show weapon, stats and ability together",
  "the objective banner names the current phase plainly",
  "ammo shows magazine and reserve, never one number",
  "cooldowns sweep, they do not blink",
  "the minimap marks sound origins and the exit",
  "damage direction is an arc, not a flash",
];

export const CHARACTER_SILHOUETTES = [
  { hero: "scout", build: "slim", marker: "small pack, short weapon" },
  { hero: "sniper", build: "tall", marker: "long rifle, narrow cone" },
  { hero: "tank", build: "broad", marker: "big pack, wide stance" },
  { hero: "ambusher", build: "compact", marker: "short shotgun, hood" },
  { hero: "trooper", build: "standard", marker: "carbine, balanced pack" },
  { guard: "patrol", build: "uniform", marker: "red cone, cap" },
  { guard: "vault", build: "heavy", marker: "armor vest, red cone" },
  { ally: "teammate", build: "standard", marker: "teal label attached" },
];

export function paletteByUse(use) {
  return PALETTE.filter((entry) => entry.use.includes(use));
}
