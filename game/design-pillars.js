// BLACKGLASS design pillars: the promises the build keeps, and
// how each one shows up on screen. Data beside the build.

export const PILLARS = [
  {
    pillar: "your cone is your eyes",
    shows: "fog outside the flashlight, raycast wall shadows",
    breaks: "never reveal a guard the cone has not lit",
  },
  {
    pillar: "sound is information",
    shows: "ripples through walls, red yours, yellow theirs",
    breaks: "never make a loud action silent",
  },
  {
    pillar: "stealth is rewarded",
    shows: "silent takedown, ghost rating, score bonus",
    breaks: "never force a loud fight to progress",
  },
  {
    pillar: "danger has a shape",
    shows: "red guard cones, damage direction arc",
    breaks: "never kill from an invisible source",
  },
  {
    pillar: "the teammate matters",
    shows: "ally follows, shoots, downed state, revive",
    breaks: "never let extraction ignore the ally",
  },
  {
    pillar: "classes play differently",
    shows: "five heroes, distinct stats and abilities",
    breaks: "never recolour one hero five times",
  },
  {
    pillar: "the house is a place",
    shows: "furnished rooms, warm and cool floors",
    breaks: "never leave a room as empty darkness",
  },
  {
    pillar: "a run tells a story",
    shows: "intel phases, zone pressure, rating report",
    breaks: "never end a run without a verdict",
  },
];

export const COMPARISON = [
  { aspect: "vision", thisGame: "flashlight cone with fog" },
  { aspect: "hearing", thisGame: "ripples and footstep marks" },
  { aspect: "combat", thisGame: "auto-fire inside the cone" },
  { aspect: "melee", thisGame: "knife silent takedown" },
  { aspect: "team", thisGame: "one AI teammate, revive" },
  { aspect: "objective", thisGame: "two intel cores, then extract" },
  { aspect: "pressure", thisGame: "shrinking zone" },
  { aspect: "classes", thisGame: "five heroes with abilities" },
  { aspect: "controls", thisGame: "keyboard and mouse, desktop" },
  { aspect: "session", thisGame: "one house, one run, one rating" },
];

export const GLOSSARY = [
  { term: "cone", meaning: "the flashlight wedge that reveals the room" },
  { term: "ripple", meaning: "a sound ring visible through walls" },
  { term: "intel core", meaning: "objective item, two open the exit" },
  { term: "takedown", meaning: "silent knife kill from behind" },
  { term: "aegis", meaning: "tank shield ability" },
  { term: "ghost", meaning: "rating for a run never alerting anyone" },
  { term: "reaper", meaning: "rating for clearing every guard" },
  { term: "zone", meaning: "shrinking safe radius" },
  { term: "pad", meaning: "extraction point in the exit room" },
  { term: "search", meaning: "guard state sweeping last known position" },
];

export function pillarCount() {
  return PILLARS.length;
}
