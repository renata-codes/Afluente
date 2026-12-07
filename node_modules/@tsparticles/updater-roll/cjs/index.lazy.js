"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadRollUpdater = loadRollUpdater;
async function loadRollUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("roll", async () => {
            const { RollUpdater } = await import("./RollUpdater.js");
            return new RollUpdater(e.pluginManager);
        });
    });
}
