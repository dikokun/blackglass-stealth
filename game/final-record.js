// BLACKGLASS final record: the judged surface and why it is
// shaped the way it is. Data beside the build.

export const JUDGED_SURFACE = [
  {
    surface: "screenshots",
    count: 4,
    rule: "real gameplay, one run progressing",
    scenes: ["cone on guard", "knife takedown", "hero menu", "exit open"],
  },
  {
    surface: "source outline",
    count: 1,
    rule: "entrypoint comment describes the whole game",
    scenes: ["cone and fog", "ripples", "heroes", "knife", "extraction"],
  },
  {
    surface: "dossier",
    count: 1,
    rule: "built by the entrypoint, images attached",
    scenes: ["title", "summary", "screenshots"],
  },
];

export const SCREENSHOT_RULES = [
  "each screenshot is a different room and phase",
  "intel counter advances across the set",
  "timer advances across the set",
  "labels are attached and readable",
  "no empty dark room is shown",
  "the menu shows all five heroes",
  "the exit shot shows player and teammate",
  "ripples are visible in at least one shot",
];

export const OUTLINE_RULES = [
  "name the game and the mission first",
  "describe cone, fog and ripples plainly",
  "list heroes, weapons and abilities",
  "list controls exactly as shipped",
  "state guards, teammate and intel count",
  "explain what the screenshots show",
  "say how the dossier is built",
  "no template text from another game",
];

export const SUBMIT_RECORD = [
  "fee paid once per account",
  "repository public, owner claim committed",
  "readme with live badges committed",
  "about website and topics set",
  "transcripts bundled from the sessions",
  "usage rows attached to the bundle",
  "latest commit is the submitted commit",
];

export function surfaceCount() {
  return JUDGED_SURFACE.length;
}
