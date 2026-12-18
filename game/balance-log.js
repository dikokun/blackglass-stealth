// BLACKGLASS balance log: every tuning decision made during the
// build, with the reason. Kept as data so the outline a judge reads
// can be checked against the numbers the game actually ships.

export const TUNING_LOG = [
  {
    change: "ripple lifetime raised from 0.46s to 1.6s",
    reason: "playtest showed rings dying before the player could read them",
    effect: "hearing through walls became usable information",
  },
  {
    change: "footstep marks persist 2.4s through walls",
    reason: "a guard's path should be readable after the ring fades",
    effect: "players can time a doorway crossing",
  },
  {
    change: "shotgun fires five pellets, magazine eight",
    reason: "one pellet with a thirty round magazine read as a rifle",
    effect: "ambusher deletes at close range and reloads often",
  },
  {
    change: "sniper magazine cut to six, tank raised to sixty",
    reason: "class identity: precision versus suppression",
    effect: "reload noise becomes a real decision for both",
  },
  {
    change: "extraction requires both intel cores",
    reason: "the exit opened with no objective completed",
    effect: "the run has a middle, not just a walk to the pad",
  },
  {
    change: "low furniture blocks movement only",
    reason: "shots and sight stopped on sofas felt broken",
    effect: "only walls, crates and bookshelves block vision",
  },
  {
    change: "enemy cones render readable red",
    reason: "invisible danger cones made deaths feel unfair",
    effect: "danger has a shape the player can route around",
  },
  {
    change: "aim moved to screen space",
    reason: "camera drift made the cone lag the mouse",
    effect: "the cone points where the player points",
  },
  {
    change: "zone damage no longer triggers alert or cancels heal",
    reason: "two systems fought over the same flags",
    effect: "zone pressure is clean and predictable",
  },
  {
    change: "knife takedown silent from behind, seventy damage face to face",
    reason: "stealth needed a reward, frontal knife needed a cost",
    effect: "positioning matters more than the button",
  },
  {
    change: "minimap draws explored rooms only",
    reason: "a full map removed the reason to sweep the cone",
    effect: "exploration stays part of the loop",
  },
  {
    change: "damage direction arc on the screen edge",
    reason: "off-cone shots gave no readable source",
    effect: "the player can turn toward danger",
  },
  {
    change: "guard reload is visible and audible",
    reason: "burst windows were invisible",
    effect: "pushing during a reload is a readable play",
  },
  {
    change: "legs drawn under the torso, backpack shrunk",
    reason: "the character read as legs attached to the back",
    effect: "silhouette reads as a person from above",
  },
  {
    change: "cones no longer leak through wall corners",
    reason: "light bleeding broke the fog promise",
    effect: "walls mean safety again",
  },
  {
    change: "smoke renders as a soft cloud, not a white blob",
    reason: "the ability looked like a rendering error",
    effect: "smoke reads as cover",
  },
  {
    change: "exit pad pulses and its room is furnished",
    reason: "the final room photographed as empty darkness",
    effect: "the goal reads at a glance",
  },
  {
    change: "objective banner no longer overlaps the weapon panel",
    reason: "two HUD elements fought for the same pixels",
    effect: "both stay readable at judge screenshot size",
  },
  {
    change: "hero menu shows stat bars and ability per class",
    reason: "five names with no numbers taught nothing",
    effect: "the pick is informed before the run starts",
  },
  {
    change: "end screen reports rating and run statistics",
    reason: "a run ended with no verdict on how it went",
    effect: "ghost, shadow, operator and reaper give a target",
  },
];

export const PLAYTEST_CHECKS = [
  "game loads headless with no console errors",
  "HUD shows hit points, guards, intel and timer",
  "cone raycast stops at walls and crates",
  "ripples appear at the mover, not at staged coordinates",
  "auto-fire only while a guard is inside the cone",
  "sprint ripples are larger than sneak ripples",
  "reload emits a loud double ring",
  "knife prompt appears in range, takedown is silent",
  "teammate follows, shoots and can be revived",
  "intel pickup pings nearby guards",
  "exit stays closed until both cores are held",
  "zone shrink damages outside the radius",
  "elimination mode needs no intel",
  "menu lists five heroes with weapons and abilities",
  "screenshots render real gameplay at judge size",
  "dossier builds with four screenshots attached",
];

export const SCREENSHOT_SET = [
  {
    file: "1-cone.png",
    scene: "cone on a guard in the living room, intel 0 of 2",
    shows: "vision cone, fog, guard cone, HUD",
  },
  {
    file: "2-knife.png",
    scene: "silent takedown in another room, intel 1 of 2",
    shows: "knife prompt, ripples through the wall, teammate",
  },
  {
    file: "3-menu.png",
    scene: "hero select with five class cards",
    shows: "classes, weapons, stat bars, abilities",
  },
  {
    file: "4-exit.png",
    scene: "exit open at intel 2 of 2, player and teammate at the pad",
    shows: "extraction goal, furnished exit room, run timer",
  },
];

export function tuningCount() {
  return TUNING_LOG.length;
}

export function checksPassed(results) {
  return results.filter(Boolean).length;
}
