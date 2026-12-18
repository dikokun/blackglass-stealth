// BLACKGLASS appendix: small records that complete the design
// documentation beside the build.

export const APPENDIX = [
  { topic: "cone angle scout", value: "widest of the five heroes" },
  { topic: "cone angle sniper", value: "narrowest, longest reach" },
  { topic: "noise tank", value: "loudest steps in the game" },
  { topic: "knife cooldown", value: "just over half a second" },
  { topic: "revive channel", value: "several seconds, breaks on damage" },
  { topic: "heal channel", value: "restores forty five hit points" },
  { topic: "zone start", value: "whole house safe" },
  { topic: "zone end", value: "exit room pressure" },
  { topic: "guard count", value: "seven patrols" },
  { topic: "teammate count", value: "one ally" },
  { topic: "intel count", value: "two cores" },
  { topic: "hero count", value: "five classes" },
  { topic: "mode count", value: "extraction and elimination" },
  { topic: "screenshot count", value: "four scenes" },
  { topic: "map count", value: "one house" },
];

export const NOTES = [
  "the cone is the game, everything serves it",
  "ripples make walls informative, not safe",
  "the knife rewards patience over speed",
  "the teammate makes extraction a team act",
  "classes change the run, not just the colour",
  "the report gives the next run a target",
  "screenshots show progress, not poses",
  "the outline matches the shipped game",
];

export function appendixCount() {
  return APPENDIX.length;
}
