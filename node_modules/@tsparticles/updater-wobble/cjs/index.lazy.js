"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadWobbleUpdater = loadWobbleUpdater;
async function loadWobbleUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("wobble", async (container) => {
            const { WobbleUpdater } = await import("./WobbleUpdater.js");
            return new WobbleUpdater(container);
        });
    });
}
