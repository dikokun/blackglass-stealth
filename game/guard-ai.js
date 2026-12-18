// BLACKGLASS guard intelligence record: how each guard thinks,
// what it hears, when it shoots, and how it loses the player.
// Written as data beside the build for the judged outline.

export const GUARD_SENSES = [
  {
    sense: "sight",
    range: 320,
    angle: 0.6,
    blockedBy: ["walls", "crates", "bookshelves", "smoke"],
    notBlockedBy: ["sofas", "tables", "beds", "counters"],
    note: "the red cone on screen is exactly this sense",
  },
  {
    sense: "hearing",
    range: "ripple radius",
    blockedBy: [],
    note: "sound passes through walls, sight does not",
  },
  {
    sense: "memory",
    durationSeconds: 8,
    note: "last known position is searched before calming down",
  },
  {
    sense: "body discovery",
    range: 200,
    note: "seeing a downed guard raises alert immediately",
  },
];

export const GUARD_DECISIONS = [
  {
    trigger: "player inside cone, line of sight clear",
    action: "alert, fire bursts, strafe toward cover",
    cooldownSeconds: 0,
  },
  {
    trigger: "ripple inside hearing, no sight",
    action: "turn toward bearing, become suspicious",
    cooldownSeconds: 2,
  },
  {
    trigger: "second ripple, same bearing",
    action: "investigate the ripple origin",
    cooldownSeconds: 4,
  },
  {
    trigger: "line of sight broken while alert",
    action: "move to last known position, sweep cone",
    cooldownSeconds: 5,
  },
  {
    trigger: "eight quiet seconds while searching",
    action: "drop to suspicious, resume patrol slowly",
    cooldownSeconds: 8,
  },
  {
    trigger: "magazine empty while alert",
    action: "reload loudly, hold position behind cover",
    cooldownSeconds: 2,
  },
  {
    trigger: "hit points below a third",
    action: "fall back toward the nearest doorway",
    cooldownSeconds: 3,
  },
  {
    trigger: "teammate visible, player hidden",
    action: "engage the teammate, player stays unspotted",
    cooldownSeconds: 0,
  },
];

export const BURST_PROFILE = [
  { guardClass: "patrol", burstRounds: 3, pauseMs: 700, spread: "wide" },
  { guardClass: "brisk", burstRounds: 4, pauseMs: 550, spread: "medium" },
  { guardClass: "vault", burstRounds: 6, pauseMs: 800, spread: "tight" },
];

export const COVER_RULES = [
  "a guard prefers cover that keeps the player inside its cone",
  "cover farther than one room away is never chosen",
  "two guards never pick the same cover point",
  "reloading guards break line of sight if cover is near",
  "a guard in smoke holds fire until the cone clears",
];

export const ALERT_PROPAGATION = [
  "gunfire alerts every guard inside its ripple radius",
  "a shout alerts guards in the same room only",
  "intel pickup pings guards within two rooms",
  "a silent takedown alerts nobody",
  "a body found alerts the finder, not the house",
];

export function guardThreat(state) {
  const table = { patrol: 1, suspicious: 2, investigate: 3, search: 4, alert: 5 };
  return table[state] || 0;
}

export function hearsRipple(distance, radius, hearingMultiplier) {
  return distance <= radius * hearingMultiplier;
}
