import { AbsorbersPlugin } from "./AbsorbersPlugin.js";
import { getAbsorbersInstancesManager } from "./getAbsorbersInstancesManager.js";
export async function loadAbsorbersPluginSimple(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const pluginManager = e.pluginManager, instancesManager = await getAbsorbersInstancesManager(e);
        pluginManager.addPlugin(new AbsorbersPlugin(instancesManager));
    });
}
export * from "./getAbsorbersInstancesManager.js";
export * from "./Options/Classes/Absorber.js";
export * from "./Options/Classes/AbsorberLife.js";
export * from "./Options/Classes/AbsorberSize.js";
export * from "./Options/Classes/AbsorberSizeLimit.js";
export * from "./Options/Classes/AbsorberSplit.js";
