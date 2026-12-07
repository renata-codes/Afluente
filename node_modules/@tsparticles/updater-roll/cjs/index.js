"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadRollUpdater = loadRollUpdater;
const RollUpdater_js_1 = require("./RollUpdater.js");
async function loadRollUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("roll", () => {
            return Promise.resolve(new RollUpdater_js_1.RollUpdater(e.pluginManager));
        });
    });
}
