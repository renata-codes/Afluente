"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadDestroyUpdater = loadDestroyUpdater;
async function loadDestroyUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("destroy", async (container) => {
            const { DestroyUpdater } = await import("./DestroyUpdater.js");
            return new DestroyUpdater(e.pluginManager, container);
        });
    });
}
