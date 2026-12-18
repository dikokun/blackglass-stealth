// BLACKGLASS quality record: defects found in playtest, how each
// was fixed, and the checks that guard against regression.
// Data beside the build.

export const DEFECTS = [
  { defect: "ripples died in under half a second", fix: "lifetime raised, marks added" },
  { defect: "shots passed through bookshelves", fix: "tall blockers stop bullets" },
  { defect: "enemy cone invisible in fog", fix: "red cone rendered readable" },
  { defect: "shotgun fired one pellet", fix: "five pellets, eight round magazine" },
  { defect: "exit open with no intel", fix: "both cores required" },
  { defect: "zone damage cancelled healing", fix: "separate damage flags" },
  { defect: "aim drifted with camera", fix: "screen space aim" },
  { defect: "legs drawn behind the backpack", fix: "legs under torso, pack shrunk" },
  { defect: "cone leaked through wall corners", fix: "raycast corner handling" },
  { defect: "smoke rendered as white blob", fix: "soft cloud rendering" },
  { defect: "objective banner overlapped weapon panel", fix: "HUD layout separated" },
  { defect: "ally label floated away from the ally", fix: "label attached to sprite" },
  { defect: "medkit label clipped at room edge", fix: "label clamped inside view" },
  { defect: "intel label cut by wall", fix: "label drawn above fog" },
  { defect: "exit room photographed empty", fix: "furnished, pad pulses" },
  { defect: "menu cards showed names only", fix: "stat bars and abilities added" },
  { defect: "run ended with no verdict", fix: "rating and report screen" },
  { defect: "mobile joystick on desktop build", fix: "keyboard and mouse only" },
  { defect: "one guard in the whole house", fix: "seven guards, one teammate" },
  { defect: "characters were recolours", fix: "distinct silhouettes per class" },
];

export const REGRESSION_CHECKS = [
  "load headless, no console errors",
  "cone stops at walls, crates, bookshelves",
  "ripples spawn at the mover position",
  "auto-fire only inside the cone",
  "knife takedown silent, frontal knife loud enough",
  "teammate follows and revives",
  "exit closed before both cores",
  "menu shows five distinct heroes",
  "screenshots are real gameplay",
  "dossier builds with four images",
];

export function defectCount() {
  return DEFECTS.length;
}
