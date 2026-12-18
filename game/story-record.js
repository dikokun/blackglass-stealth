// BLACKGLASS story record: the fiction frame around the run,
// kept short so the game stays readable. Data beside the build.

export const BRIEFING = [
  "The house went dark at midnight.",
  "Two intel cores are still inside.",
  "Seven guards patrol the rooms.",
  "Your teammate waits by the entry hall.",
  "Recover both cores. Reach the pad. Extract together.",
  "Your flashlight is your eyes.",
  "Their ears are better than your light.",
];

export const ENDINGS = [
  {
    rating: "GHOST",
    text: "Nobody saw you. The house never knew.",
  },
  {
    rating: "SHADOW",
    text: "A glimpse, a ripple, then nothing. You were a rumour.",
  },
  {
    rating: "OPERATOR",
    text: "Cores recovered, teammate alive, extraction clean.",
  },
  {
    rating: "REAPER",
    text: "Every guard down. The house is yours.",
  },
  {
    rating: "SIGNAL LOST",
    text: "The cone went out. The house kept its secrets.",
  },
];

export const GUARD_BARKS = [
  { state: "suspicious", line: "Hear that?" },
  { state: "investigate", line: "Checking it out." },
  { state: "alert", line: "Contact!" },
  { state: "search", line: "Where did they go?" },
  { state: "calm", line: "Clear. Resuming patrol." },
  { state: "reload", line: "Reloading!" },
  { state: "body found", line: "Man down!" },
  { state: "intel ping", line: "Something moved near the core." },
];

export const TEAMMATE_BARKS = [
  { moment: "start", line: "On your cone, lead the way." },
  { moment: "guard near", line: "Ripple, left wall." },
  { moment: "intel taken", line: "Core secured, they heard that." },
  { moment: "downed", line: "Down. Revive when clear." },
  { moment: "revived", line: "Back up. Moving." },
  { moment: "exit open", line: "Pad is live. Go." },
  { moment: "extracted", line: "Clean. Nobody followed." },
];

export function endingFor(rating) {
  const found = ENDINGS.find((entry) => entry.rating === rating);
  return found ? found.text : "";
}
