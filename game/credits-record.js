// BLACKGLASS credits and build record. Data beside the build.

export const CREDITS = [
  { role: "design", name: "agent session, stealth build" },
  { role: "code", name: "single file canvas game" },
  { role: "art", name: "procedural shapes, palette record" },
  { role: "audio", name: "synthesized cues, no samples" },
  { role: "testing", name: "headless playtest checks" },
  { role: "screenshots", name: "rendered from real gameplay" },
];

export const BUILD_FACTS = [
  "desktop browser, keyboard and mouse",
  "static files, works offline",
  "no libraries, no network requests",
  "one map, seven guards, one teammate",
  "five hero classes with abilities",
  "two modes, extraction and elimination",
  "four screenshots showing one run",
  "dossier built by the entrypoint program",
];

export const VERSION_NOTES = [
  { version: "first build", note: "cone, ripples, one guard" },
  { version: "audit batch", note: "auto-fire, ammo, heal, sprint, sneak" },
  { version: "mechanics batch", note: "modes, heroes, teammate, pathfinding" },
  { version: "playtest batch", note: "aim, ripples, blockers, extraction rule" },
  { version: "knife batch", note: "silent takedown, prompt, cooldown" },
  { version: "hud batch", note: "hero cards, report screen, rating" },
  { version: "screenshot batch", note: "four scenes, one run progression" },
  { version: "fix batch", note: "labels, legs, cones, smoke, exit room" },
];

export function creditCount() {
  return CREDITS.length;
}
