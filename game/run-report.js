// BLACKGLASS run report record: what the end screen shows and how
// each number is earned during a run. Data beside the build.

export const REPORT_FIELDS = [
  { field: "result", values: ["EXTRACTED", "SIGNAL LOST"], source: "pad or death" },
  { field: "time", values: ["minutes and seconds"], source: "run clock" },
  { field: "intel", values: ["0 of 2", "1 of 2", "2 of 2"], source: "cores held" },
  { field: "guards down", values: ["count"], source: "kills by any means" },
  { field: "silent takedowns", values: ["count"], source: "knife from behind" },
  { field: "alerts", values: ["count"], source: "guards reaching alert state" },
  { field: "shots fired", values: ["count"], source: "player trigger pulls" },
  { field: "damage taken", values: ["hit points"], source: "guard fire and zone" },
  { field: "teammate", values: ["alive", "downed", "revived"], source: "ally state" },
  { field: "rating", values: ["GHOST", "SHADOW", "OPERATOR", "REAPER"], source: "ladder" },
  { field: "score", values: ["points"], source: "stealth score formula" },
];

export const MODE_RULES = [
  {
    mode: "extraction",
    win: "both intel cores held, stand on the pad with the teammate",
    lose: "player hit points reach zero",
    intelRequired: 2,
    zoneShrinks: true,
  },
  {
    mode: "elimination",
    win: "every guard down",
    lose: "player hit points reach zero",
    intelRequired: 0,
    zoneShrinks: false,
  },
];

export const HUD_ELEMENTS = [
  { element: "hit point bar", corner: "bottom left", updates: "on damage and heal" },
  { element: "armor pips", corner: "above hit points", updates: "on plate pickup" },
  { element: "intel counter", corner: "top center", updates: "on core pickup" },
  { element: "guard counter", corner: "top center", updates: "on guard down" },
  { element: "timer", corner: "top right", updates: "every second" },
  { element: "minimap", corner: "top right", updates: "on cone sweep" },
  { element: "ammo", corner: "bottom right", updates: "on shot and reload" },
  { element: "ability cooldown", corner: "bottom right", updates: "on use" },
  { element: "objective banner", corner: "top center", updates: "on phase change" },
  { element: "knife prompt", corner: "at target", updates: "in range" },
  { element: "revive prompt", corner: "at teammate", updates: "teammate downed" },
  { element: "damage arc", corner: "screen edge", updates: "on hit" },
];

export const PHASES = [
  { phase: "infiltrate", objective: "recover the first intel core" },
  { phase: "deepen", objective: "recover the second intel core" },
  { phase: "extract", objective: "reach the EXIT pad together" },
  { phase: "stand", objective: "hold the pad until extraction completes" },
  { phase: "done", objective: "read the run report" },
];

export function phaseFor(intel, onPad) {
  if (onPad && intel >= 2) return "stand";
  if (intel >= 2) return "extract";
  if (intel === 1) return "deepen";
  return "infiltrate";
}
