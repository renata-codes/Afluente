"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadTwinkleUpdater = loadTwinkleUpdater;
async function loadTwinkleUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("twinkle", async (container) => {
            const { TwinkleUpdater } = await import("./TwinkleUpdater.js");
            return new TwinkleUpdater(e.pluginManager, container);
        });
    });
}
