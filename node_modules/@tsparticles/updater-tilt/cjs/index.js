"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadTiltUpdater = loadTiltUpdater;
const TiltUpdater_js_1 = require("./TiltUpdater.js");
async function loadTiltUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("tilt", container => {
            return Promise.resolve(new TiltUpdater_js_1.TiltUpdater(container));
        });
    });
}
