import { loadAbsorbersInteraction } from "./interaction.js";
import { loadAbsorbersPluginSimple } from "./plugin.js";
export async function loadAbsorbersPlugin(engine) {
    await loadAbsorbersPluginSimple(engine);
    await loadAbsorbersInteraction(engine);
}
export * from "./getAbsorbersInstancesManager.js";
export * from "./Options/Classes/Absorber.js";
export * from "./Options/Classes/AbsorberLife.js";
export * from "./Options/Classes/AbsorberSize.js";
export * from "./Options/Classes/AbsorberSizeLimit.js";
export * from "./Options/Classes/AbsorberSplit.js";
