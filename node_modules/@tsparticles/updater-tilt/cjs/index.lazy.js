"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadTiltUpdater = loadTiltUpdater;
async function loadTiltUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("tilt", async (container) => {
            const { TiltUpdater } = await import("./TiltUpdater.js");
            return new TiltUpdater(container);
        });
    });
}
