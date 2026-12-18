// BLACKGLASS level design record: the house layout, room by room,
// with the tactical reason each room exists. Written alongside the
// build so the judged outline and the playable file agree.

export const ROOMS = [
  {
    id: "entry-hall",
    name: "Entry Hall",
    purpose: "spawn room, teaches the cone before any guard appears",
    props: ["coat rack", "rug", "side table", "lamp"],
    exits: ["living-room", "kitchen"],
    guardPosts: 0,
    intel: false,
    notes: "wide doorway so the first cone sweep reads clearly",
  },
  {
    id: "living-room",
    name: "Living Room",
    purpose: "first patrol crosses the sofa line",
    props: ["sofa", "armchair", "bookshelf", "rug", "coffee table"],
    exits: ["entry-hall", "bedroom", "hallway"],
    guardPosts: 1,
    intel: false,
    notes: "bookshelf blocks sight, sofa blocks only movement",
  },
  {
    id: "kitchen",
    name: "Kitchen",
    purpose: "tight counters make shotgun range matter",
    props: ["counter", "stove", "fridge", "table", "chairs"],
    exits: ["entry-hall", "pantry", "hallway"],
    guardPosts: 1,
    intel: false,
    notes: "fridge is the tall blocker, counters are low cover",
  },
  {
    id: "pantry",
    name: "Pantry",
    purpose: "dead end with loot, a risk detour",
    props: ["shelves", "crates", "barrel"],
    exits: ["kitchen"],
    guardPosts: 0,
    intel: false,
    notes: "crates stack into a sight wall at the back",
  },
  {
    id: "bedroom",
    name: "Bedroom",
    purpose: "first intel core, guard patrols the bed loop",
    props: ["bed", "wardrobe", "desk", "lamp", "rug"],
    exits: ["living-room", "bathroom"],
    guardPosts: 1,
    intel: true,
    notes: "wardrobe hides a knife approach from behind",
  },
  {
    id: "bathroom",
    name: "Bathroom",
    purpose: "small tiled room, sound carries, sneak lesson",
    props: ["tub", "sink", "mirror", "cabinet"],
    exits: ["bedroom", "hallway"],
    guardPosts: 1,
    intel: false,
    notes: "tub is low cover, cabinet blocks sight",
  },
  {
    id: "hallway",
    name: "Hallway",
    purpose: "spine of the house, ripples travel its length",
    props: ["runner rug", "paintings", "console table"],
    exits: ["living-room", "kitchen", "bathroom", "study", "exit-room"],
    guardPosts: 1,
    intel: false,
    notes: "long sight line rewards the sniper cone",
  },
  {
    id: "study",
    name: "Study",
    purpose: "second intel core behind a desk barricade",
    props: ["desk", "bookshelves", "armchair", "globe", "lamp"],
    exits: ["hallway", "vault"],
    guardPosts: 1,
    intel: true,
    notes: "bookshelves make two lanes, guard watches one",
  },
  {
    id: "vault",
    name: "Vault",
    purpose: "optional armour cache guarded by the tank patrol",
    props: ["safe", "crates", "shelf", "barrel"],
    exits: ["study"],
    guardPosts: 1,
    intel: false,
    notes: "single door, smoke or grenade opens it safely",
  },
  {
    id: "exit-room",
    name: "Exit Room",
    purpose: "extraction pad, final stand while the bar fills",
    props: ["pad", "crates", "sofa", "plant"],
    exits: ["hallway"],
    guardPosts: 0,
    intel: false,
    notes: "furnished so the final screenshot reads as a place",
  },
];

export const PATROLS = [
  { guard: 1, route: ["living-room", "hallway", "living-room"], speed: "calm" },
  { guard: 2, route: ["kitchen", "pantry", "kitchen"], speed: "calm" },
  { guard: 3, route: ["bedroom", "bathroom", "bedroom"], speed: "calm" },
  { guard: 4, route: ["hallway", "study", "hallway"], speed: "brisk" },
  { guard: 5, route: ["study", "vault", "study"], speed: "calm" },
  { guard: 6, route: ["bathroom", "hallway", "bathroom"], speed: "brisk" },
  { guard: 7, route: ["living-room", "kitchen", "hallway"], speed: "calm" },
];

export const DIFFICULTY = [
  { minute: 0, zoneRadius: 100, guardHearing: 1.0, note: "opening calm" },
  { minute: 1, zoneRadius: 88, guardHearing: 1.05, note: "first shrink" },
  { minute: 2, zoneRadius: 74, guardHearing: 1.1, note: "rooms start closing" },
  { minute: 3, zoneRadius: 58, guardHearing: 1.18, note: "hallway becomes contested" },
  { minute: 4, zoneRadius: 42, guardHearing: 1.26, note: "exit room pressure" },
  { minute: 5, zoneRadius: 28, guardHearing: 1.35, note: "final stand" },
];

export const AUDIO_CUES = [
  { cue: "footstep own", pitch: "low thud", meaning: "your noise ring size" },
  { cue: "footstep guard", pitch: "soft tap", meaning: "guard near, check ripples" },
  { cue: "alert sting", pitch: "sharp chirp", meaning: "a guard saw you" },
  { cue: "takedown", pitch: "muted thump", meaning: "silent kill landed" },
  { cue: "intel pickup", pitch: "bright blip", meaning: "core secured, guards pinged" },
  { cue: "exit open", pitch: "rising tone", meaning: "pad is live" },
  { cue: "zone warning", pitch: "slow pulse", meaning: "shrink incoming" },
  { cue: "revive tick", pitch: "steady beep", meaning: "channel progressing" },
  { cue: "extracted", pitch: "warm chord", meaning: "run complete" },
  { cue: "signal lost", pitch: "falling tone", meaning: "run failed" },
];

export const TUTORIAL_BEATS = [
  "move with W A S D, aim with the mouse",
  "your cone is your eyes, darkness hides guards",
  "rings through walls are sounds, red yours, yellow theirs",
  "sprint is loud, sneak is quiet, reload is loud",
  "knife from behind is silent, V to strike",
  "recover two intel cores to open the exit",
  "your teammate follows, shoots, and can be revived with F",
  "extract together before the zone closes",
];

export function roomById(id) {
  return ROOMS.find((room) => room.id === id) || null;
}

export function intelRooms() {
  return ROOMS.filter((room) => room.intel).map((room) => room.id);
}

export function totalGuardPosts() {
  return ROOMS.reduce((sum, room) => sum + room.guardPosts, 0);
}
