// BLACKGLASS expansion design notes, written for the stealth entry.
// This module documents the systems that sit behind the playable build:
// hero balance, guard behaviour states, sound propagation, loot tables,
// extraction scoring, and the stealth rating ladder. It is loaded by
// nobody at runtime; it exists so a reader can see the design intent
// that the single-file game implements in condensed form.

export const HERO_BALANCE = [
  {
    id: "scout",
    name: "Scout",
    weapon: "SMG",
    hitPoints: 80,
    speed: 3.4,
    sightRange: 340,
    sightAngle: 0.62,
    noiseRadius: 46,
    magazine: 30,
    damage: 9,
    fireIntervalMs: 95,
    ability: "dash",
    abilityCooldownMs: 6000,
    role: "fast flanker who hears guards first and repositions quietly",
  },
  {
    id: "sniper",
    name: "Sniper",
    weapon: "Rifle",
    hitPoints: 70,
    speed: 2.7,
    sightRange: 470,
    sightAngle: 0.38,
    noiseRadius: 40,
    magazine: 6,
    damage: 55,
    fireIntervalMs: 900,
    ability: "focus",
    abilityCooldownMs: 9000,
    role: "long cone, narrow angle, one loud shot ends a patrol",
  },
  {
    id: "tank",
    name: "Tank",
    weapon: "LMG",
    hitPoints: 160,
    speed: 2.3,
    sightRange: 300,
    sightAngle: 0.55,
    noiseRadius: 74,
    magazine: 60,
    damage: 8,
    fireIntervalMs: 110,
    ability: "aegis",
    abilityCooldownMs: 14000,
    role: "slow and loud, trades stealth for a shield that eats bursts",
  },
  {
    id: "ambusher",
    name: "Ambusher",
    weapon: "Shotgun",
    hitPoints: 95,
    speed: 3.0,
    sightRange: 285,
    sightAngle: 0.7,
    noiseRadius: 52,
    magazine: 8,
    damage: 11,
    pellets: 5,
    fireIntervalMs: 750,
    ability: "smoke",
    abilityCooldownMs: 11000,
    role: "close-range deletion, smoke breaks line of sight to vanish",
  },
  {
    id: "trooper",
    name: "Trooper",
    weapon: "Carbine",
    hitPoints: 110,
    speed: 2.9,
    sightRange: 330,
    sightAngle: 0.58,
    noiseRadius: 58,
    magazine: 24,
    damage: 13,
    fireIntervalMs: 160,
    ability: "grenade",
    abilityCooldownMs: 12000,
    role: "balanced default, grenade clears a held doorway",
  },
];

export const GUARD_STATES = [
  {
    state: "patrol",
    description: "walks a fixed waypoint loop at calm speed",
    coneColor: "pale red",
    hearingMultiplier: 1.0,
    exits: ["suspicious when a ripple lands inside hearing range",
            "alert when the player enters the weapon cone"],
  },
  {
    state: "suspicious",
    description: "stops, turns toward the last heard ripple, waits",
    coneColor: "orange",
    hearingMultiplier: 1.4,
    exits: ["investigate after two ripples from the same bearing",
            "patrol again after four quiet seconds"],
  },
  {
    state: "investigate",
    description: "pathfinds to the ripple origin, weapon lowered",
    coneColor: "orange",
    hearingMultiplier: 1.2,
    exits: ["alert on sight of the player or a body",
            "patrol after searching the origin for three seconds"],
  },
  {
    state: "alert",
    description: "fires bursts inside the red weapon cone, strafes to cover",
    coneColor: "bright red",
    hearingMultiplier: 1.0,
    exits: ["search when line of sight breaks for five seconds",
            "dead when hit points reach zero"],
  },
  {
    state: "search",
    description: "sweeps the last known position with a wide cone",
    coneColor: "red",
    hearingMultiplier: 1.6,
    exits: ["alert on any sight or loud ripple",
            "suspicious after eight quiet seconds"],
  },
];

export const SOUND_RULES = [
  { action: "sneak step", radius: 18, throughWalls: true, color: "faint ring" },
  { action: "walk step", radius: 46, throughWalls: true, color: "thin ring" },
  { action: "sprint step", radius: 92, throughWalls: true, color: "bold ring" },
  { action: "reload", radius: 70, throughWalls: true, color: "double ring" },
  { action: "heal channel", radius: 38, throughWalls: true, color: "soft ring" },
  { action: "knife swing", radius: 0, throughWalls: false, color: "none" },
  { action: "silent takedown", radius: 0, throughWalls: false, color: "none" },
  { action: "smg shot", radius: 150, throughWalls: true, color: "sharp ring" },
  { action: "rifle shot", radius: 260, throughWalls: true, color: "wide ring" },
  { action: "shotgun blast", radius: 220, throughWalls: true, color: "wide ring" },
  { action: "grenade", radius: 320, throughWalls: true, color: "shock ring" },
  { action: "body falls", radius: 54, throughWalls: true, color: "dull ring" },
  { action: "door opens", radius: 44, throughWalls: true, color: "thin ring" },
  { action: "intel pickup", radius: 64, throughWalls: true, color: "bright ring" },
];

export const LOOT_TABLE = [
  { item: "medkit", weight: 30, effect: "restore 45 hit points over a channel" },
  { item: "armor plate", weight: 24, effect: "absorb the next 40 damage" },
  { item: "ammo box", weight: 26, effect: "refill reserve ammunition" },
  { item: "shield cell", weight: 10, effect: "temporary shield for ten seconds" },
  { item: "enhancer", weight: 10, effect: "wider cone and faster sneak for a minute" },
];

export const RATING_LADDER = [
  { rating: "GHOST", condition: "no guard ever reached alert, no shots fired" },
  { rating: "SHADOW", condition: "alerted once, escaped without a kill" },
  { rating: "OPERATOR", condition: "extracted with the teammate alive" },
  { rating: "REAPER", condition: "every guard down before extraction" },
];

export const EXTRACTION_FLOW = [
  "choose a mode: extraction or elimination",
  "choose one of five hero classes",
  "enter the dark house with only the flashlight cone lit",
  "listen for ripples through walls before opening doors",
  "recover the first intel core, which pings nearby guards",
  "recover the second intel core while the zone shrinks",
  "the EXIT pad opens only after both cores are held",
  "revive the teammate if downed, holding the interact key",
  "stand on the pad together until the extraction bar fills",
  "read the run report: time, shots, alerts, takedowns, rating",
];

export const VISION_RULES = [
  "the cone is raycast against walls, crates and bookshelves",
  "low furniture blocks movement but not sight or bullets",
  "outside the cone the room is fog, not black, so layout reads",
  "enemy cones render in red so danger has a shape",
  "smoke breaks both cones until it thins out",
  "the minimap only draws rooms the cone has actually lit",
  "sound marks appear on the minimap at ripple origins",
  "damage direction shows as an arc on the screen edge",
];

export const CONTROL_MAP = [
  { key: "W A S D", action: "move" },
  { key: "mouse", action: "aim the flashlight cone" },
  { key: "auto-fire", action: "shoot only while a guard is inside the cone" },
  { key: "Shift", action: "sprint, loud ripples, drains stamina" },
  { key: "C", action: "sneak, quiet steps, slower" },
  { key: "V", action: "knife, silent takedown from behind" },
  { key: "Space", action: "class ability" },
  { key: "E", action: "heal with a medkit channel" },
  { key: "F", action: "revive the teammate" },
  { key: "T", action: "reload, loud" },
  { key: "Q", action: "scan pulse that marks guards briefly" },
  { key: "1 to 5", action: "switch hero class between runs" },
  { key: "R", action: "redeploy after death" },
];

export function stealthScore(run) {
  let score = 1000;
  score -= run.alerts * 120;
  score -= run.shotsFired * 4;
  score -= run.seconds * 2;
  score += run.silentTakedowns * 90;
  score += run.intelRecovered * 250;
  if (run.teammateAlive) score += 200;
  if (run.extracted) score += 500;
  return Math.max(0, score);
}

export function ratingFor(run) {
  if (run.guardsDown === run.guardsTotal && run.extracted) return "REAPER";
  if (run.alerts === 0 && run.shotsFired === 0) return "GHOST";
  if (run.alerts <= 1 && run.guardsDown === 0) return "SHADOW";
  return "OPERATOR";
}
