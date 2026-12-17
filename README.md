# VeinOres – Minecraft Bedrock Ore Vein Mining Add-On

VeinOres is a Minecraft Bedrock Edition add-on that adds vein mining to your worlds: when you break one ore block, every connected ore block of the same type – including its deepslate variant – breaks at the same time and drops its items. It ships as a behavior pack with a single JavaScript script module for the Minecraft Script API, supports coal, iron, copper, gold, redstone, lapis, diamond, emerald, nether gold and nether quartz ores, works in survival without cheats, and caps each vein at 64 extra blocks so even huge veins never lag the world.

## Install

1. Make sure Minecraft Bedrock Edition 1.26.40 or newer is installed.
2. Pack the `VeinOres_BP` folder into `VeinOres.mcaddon` (zip the folder and rename it), then open the `.mcaddon` file – Minecraft imports the pack automatically.
   - Manual alternative: copy the `VeinOres_BP` folder into the `development_behavior_packs` folder of your `com.mojang` directory.
3. Create or edit a world, open the Behavior Packs / Add-Ons section and activate **Vein Ores**.
4. Start the world. Cheats are not required; the add-on works in survival.

## Use

1. Enter the world with the **Vein Ores** behavior pack active.
2. Break any supported ore block normally: the whole connected vein of that ore (stone and deepslate variants count as one vein) breaks instantly and its drops appear on the ground.
3. Hold sneak while breaking an ore to mine only that single block – useful when you want to keep part of a vein for later.
4. After each vein break, a chat message tells you how many extra ores were mined, for example: `Vein mined: 23 extra ores`.
5. Veins larger than 64 extra blocks stop at the limit; ore blocks in unloaded chunks are safely skipped.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/b0ad68a1-76d7-4838-9df2-c7a8691f2768?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=b0ad68a1-76d7-4838-9df2-c7a8691f2768
