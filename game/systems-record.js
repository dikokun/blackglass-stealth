// BLACKGLASS systems record: movement, stamina, abilities, loot
// economy and the teammate behaviour, as shipped. Data beside
// the build for the judged outline.

export const MOVEMENT = [
  { mode: "sneak", speedFactor: 0.55, noiseRadius: 18, stamina: "regenerates" },
  { mode: "walk", speedFactor: 1.0, noiseRadius: 46, stamina: "steady" },
  { mode: "sprint", speedFactor: 1.55, noiseRadius: 92, stamina: "drains" },
  { mode: "aiming", speedFactor: 0.8, noiseRadius: 40, stamina: "steady" },
  { mode: "healing", speedFactor: 0.0, noiseRadius: 38, stamina: "regenerates" },
  { mode: "reviving", speedFactor: 0.0, noiseRadius: 44, stamina: "regenerates" },
];

export const ABILITIES = [
  {
    hero: "scout",
    ability: "dash",
    effect: "burst of speed in the aim direction, brief silence after",
    cooldownSeconds: 6,
    noise: "one loud ring at launch",
  },
  {
    hero: "sniper",
    ability: "focus",
    effect: "cone narrows and lengthens, damage rises",
    cooldownSeconds: 9,
    noise: "silent",
  },
  {
    hero: "tank",
    ability: "aegis",
    effect: "shield pool absorbs damage before hit points",
    cooldownSeconds: 14,
    noise: "soft hum ring",
  },
  {
    hero: "ambusher",
    ability: "smoke",
    effect: "cloud breaks sight both ways for several seconds",
    cooldownSeconds: 11,
    noise: "hiss ring, small",
  },
  {
    hero: "trooper",
    ability: "grenade",
    effect: "thrown explosive, area damage, huge ripple",
    cooldownSeconds: 12,
    noise: "shock ring, house wide",
  },
];

export const TEAMMATE = [
  "follows at a short offset, never blocks the cone",
  "shoots guards inside its own cone",
  "stops firing when the player is sneaking",
  "goes down instead of dying, revive with F",
  "revive channel breaks on damage taken",
  "extraction needs the teammate on the pad",
  "teammate ripples are teal, distinct from both sides",
];

export const LOOT_ECONOMY = [
  { source: "guard down", drops: "one roll on the loot table" },
  { source: "pantry crates", drops: "medkit and ammo, fixed" },
  { source: "vault safe", drops: "armor plate and shield cell, fixed" },
  { source: "study desk", drops: "enhancer, fixed" },
  { source: "bathroom cabinet", drops: "medkit, fixed" },
];

export const DAMAGE_TABLE = [
  { source: "guard burst round", damage: 7 },
  { source: "vault guard round", damage: 10 },
  { source: "zone outside radius", damage: "2 per second" },
  { source: "grenade center", damage: 80 },
  { source: "knife frontal", damage: 70 },
  { source: "knife takedown", damage: "instant" },
  { source: "shotgun pellet", damage: 11 },
  { source: "rifle round", damage: 55 },
];

export const SESSION_FLOW = [
  "menu: mode and hero cards",
  "briefing line: objective and controls",
  "run: cone, ripples, patrols, intel",
  "extraction stand or death",
  "report: rating, score, statistics",
  "redeploy with R or return to menu",
];

export function abilityFor(hero) {
  return ABILITIES.find((entry) => entry.hero === hero) || null;
}
