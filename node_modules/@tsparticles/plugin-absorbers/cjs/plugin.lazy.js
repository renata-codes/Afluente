"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadAbsorbersPluginSimple = loadAbsorbersPluginSimple;
async function loadAbsorbersPluginSimple(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const [{ getAbsorbersInstancesManager }, { AbsorbersPlugin },] = await Promise.all([
            import("./getAbsorbersInstancesManager.js"),
            import("./AbsorbersPlugin.js"),
        ]), pluginManager = e.pluginManager, instancesManager = await getAbsorbersInstancesManager(e);
        pluginManager.addPlugin(new AbsorbersPlugin(instancesManager));
    });
}
