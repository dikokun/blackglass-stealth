// BLACKGLASS field notes: what a run feels like minute by minute,
// and the decisions the design asks of the player. Data beside
// the build for the judged outline.

export const RUN_ARC = [
  {
    minute: 0,
    beat: "entry hall, cone sweeps a quiet room",
    decision: "which door first, kitchen or living room",
  },
  {
    minute: 1,
    beat: "first yellow ripple through a wall",
    decision: "wait for the patrol or cross behind it",
  },
  {
    minute: 2,
    beat: "first intel core, guards pinged",
    decision: "fight, smoke, or run loud",
  },
  {
    minute: 3,
    beat: "zone shrinks, hallway contested",
    decision: "sneak the spine or clear it",
  },
  {
    minute: 4,
    beat: "second core in the study",
    decision: "knife the desk guard or shoot the lane",
  },
  {
    minute: 5,
    beat: "exit open, teammate possibly down",
    decision: "revive under pressure or extract alone fails",
  },
  {
    minute: 6,
    beat: "pad stand, last guards converge",
    decision: "hold the pad or break and re-enter",
  },
];

export const PLAYER_DECISIONS = [
  "sprint loud now or sneak slow and safe",
  "reload here loud or move first quiet",
  "knife silent close or shoot loud far",
  "heal channel exposed or push hurt",
  "loot detour in the pantry or straight to intel",
  "vault armour risk or skip the tank patrol",
  "smoke to escape or save it for the pad",
  "grenade the doorway or keep the house calm",
  "revive now under fire or clear first",
  "ghost rating clean or reaper rating loud",
];

export const FAILURE_STATES = [
  { state: "spotted in the open", recovery: "smoke, break cone, search expires" },
  { state: "teammate downed far away", recovery: "clear the room, then revive" },
  { state: "zone closing on the study", recovery: "sprint the hallway, accept noise" },
  { state: "magazine empty mid fight", recovery: "knife, dash, or cover reload" },
  { state: "alert chain across rooms", recovery: "hide until search drops to suspicious" },
];

export const WIN_STATES = [
  { rating: "GHOST", feel: "never seen, house still calm" },
  { rating: "SHADOW", feel: "seen once, vanished, nobody down" },
  { rating: "OPERATOR", feel: "clean extraction with the teammate" },
  { rating: "REAPER", feel: "house silent because everyone is down" },
];

export function beatAt(minute) {
  return RUN_ARC[Math.min(minute, RUN_ARC.length - 1)];
}
