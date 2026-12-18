// BLACKGLASS controls record: keyboard and mouse only, desktop
// browser, no touch controls. Data beside the build.

export const INPUT_RULES = [
  "movement keys are read every frame, diagonals normalized",
  "the mouse aims the cone in screen space",
  "auto-fire engages only inside the cone with clear sight",
  "sprint and sneak cancel each other, last key wins",
  "knife needs range and a facing check for takedown",
  "ability key is Space for every hero class",
  "heal and revive are channels, movement cancels heal",
  "reload can be cancelled by sprinting, ammo unchanged",
  "hero switch keys work between runs, not mid run",
  "redeploy key resets the run after death",
  "no joystick, no touch buttons, desktop only",
  "the game runs offline from static files",
];

export const ACCESSIBILITY = [
  "cone colors differ in hue and brightness, not hue alone",
  "ripples are rings with distinct sizes per source",
  "labels use plain words, no icon only prompts",
  "the objective banner repeats the current phase",
  "damage direction does not rely on sound",
  "guard state shows in cone color and posture",
];

export const PERFORMANCE = [
  "single canvas, one animation frame loop",
  "raycast cone against wall segments only",
  "guard pathfinding on a coarse room graph",
  "particles capped, ripples pooled",
  "no network requests at runtime",
  "no external fonts, images or libraries",
  "screenshots rendered from real gameplay",
];

export const FILE_LAYOUT = [
  { path: "game/index.html", role: "the playable game, one file" },
  { path: "main.ts", role: "builds the dossier the judge reads" },
  { path: "vendor/makefun-game.ts", role: "official kit library, unchanged" },
  { path: "screenshots/", role: "four real gameplay screenshots" },
  { path: "README.md", role: "badges and how to play" },
  { path: "LICENSE", role: "open source license" },
];

export function inputRuleCount() {
  return INPUT_RULES.length;
}
