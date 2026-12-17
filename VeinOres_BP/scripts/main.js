import { world, system } from "@minecraft/server";

// Maximum number of extra ore blocks one broken block can destroy.
const MAX_VEIN_SIZE = 64;

// Every ore block that triggers vein mining.
const ORES = new Set([
  "minecraft:coal_ore",
  "minecraft:deepslate_coal_ore",
  "minecraft:iron_ore",
  "minecraft:deepslate_iron_ore",
  "minecraft:copper_ore",
  "minecraft:deepslate_copper_ore",
  "minecraft:gold_ore",
  "minecraft:deepslate_gold_ore",
  "minecraft:redstone_ore",
  "minecraft:lit_redstone_ore",
  "minecraft:deepslate_redstone_ore",
  "minecraft:lit_deepslate_redstone_ore",
  "minecraft:lapis_ore",
  "minecraft:deepslate_lapis_ore",
  "minecraft:diamond_ore",
  "minecraft:deepslate_diamond_ore",
  "minecraft:emerald_ore",
  "minecraft:deepslate_emerald_ore",
  "minecraft:nether_gold_ore",
  "minecraft:nether_quartz_ore"
]);

// A stone ore and its deepslate variant belong to the same vein,
// so both ids are allowed when either one is broken.
const PARTNER = {
  "minecraft:coal_ore": "minecraft:deepslate_coal_ore",
  "minecraft:deepslate_coal_ore": "minecraft:coal_ore",
  "minecraft:iron_ore": "minecraft:deepslate_iron_ore",
  "minecraft:deepslate_iron_ore": "minecraft:iron_ore",
  "minecraft:copper_ore": "minecraft:deepslate_copper_ore",
  "minecraft:deepslate_copper_ore": "minecraft:copper_ore",
  "minecraft:gold_ore": "minecraft:deepslate_gold_ore",
  "minecraft:deepslate_gold_ore": "minecraft:gold_ore",
  "minecraft:redstone_ore": "minecraft:deepslate_redstone_ore",
  "minecraft:lit_redstone_ore": "minecraft:deepslate_redstone_ore",
  "minecraft:deepslate_redstone_ore": "minecraft:redstone_ore",
  "minecraft:lit_deepslate_redstone_ore": "minecraft:redstone_ore",
  "minecraft:lapis_ore": "minecraft:deepslate_lapis_ore",
  "minecraft:deepslate_lapis_ore": "minecraft:lapis_ore",
  "minecraft:diamond_ore": "minecraft:deepslate_diamond_ore",
  "minecraft:deepslate_diamond_ore": "minecraft:diamond_ore",
  "minecraft:emerald_ore": "minecraft:deepslate_emerald_ore",
  "minecraft:deepslate_emerald_ore": "minecraft:emerald_ore"
};

function key(loc) {
  return loc.x + "," + loc.y + "," + loc.z;
}

function neighbors(loc) {
  return [
    { x: loc.x + 1, y: loc.y, z: loc.z },
    { x: loc.x - 1, y: loc.y, z: loc.z },
    { x: loc.x, y: loc.y + 1, z: loc.z },
    { x: loc.x, y: loc.y - 1, z: loc.z },
    { x: loc.x, y: loc.y, z: loc.z + 1 },
    { x: loc.x, y: loc.y, z: loc.z - 1 }
  ];
}

// Flood fill through connected ore blocks of the same family
// and break each one with "destroy" so it drops its items.
function veinMine(dimension, origin, allowed) {
  const visited = new Set([key(origin)]);
  const queue = [origin];
  let mined = 0;

  while (queue.length > 0 && mined < MAX_VEIN_SIZE) {
    const loc = queue.shift();
    for (const n of neighbors(loc)) {
      const nk = key(n);
      if (visited.has(nk)) continue;
      visited.add(nk);

      let blockId = "";
      try {
        blockId = dimension.getBlock(n).type.id;
      } catch (e) {
        continue; // chunk not loaded, skip this neighbor
      }
      if (!allowed.has(blockId)) continue;

      try {
        dimension.runCommand(
          "setblock " + n.x + " " + n.y + " " + n.z + " air [] destroy"
        );
      } catch (e) {
        continue;
      }
      mined++;
      if (mined >= MAX_VEIN_SIZE) break;
      queue.push(n);
    }
  }
  return mined;
}

world.afterEvents.playerBreakBlock.subscribe((event) => {
  const brokenId = event.brokenBlockPermutation.type.id;
  if (!ORES.has(brokenId)) return;

  const player = event.player;

  // Sneak toggle: while sneaking, the player mines only the single block.
  if (player.isSneaking) return;

  const allowed = new Set([brokenId]);
  const partner = PARTNER[brokenId];
  if (partner) allowed.add(partner);
  if (brokenId === "minecraft:redstone_ore") {
    allowed.add("minecraft:lit_redstone_ore");
    allowed.add("minecraft:deepslate_redstone_ore");
    allowed.add("minecraft:lit_deepslate_redstone_ore");
  }

  const dimension = event.block.dimension;
  const origin = event.block.location;

  // World changes are deferred out of the event handler.
  system.run(() => {
    const mined = veinMine(dimension, origin, allowed);
    if (mined > 0) {
      player.sendMessage("Vein mined: " + mined + " extra ores");
    }
  });
});
