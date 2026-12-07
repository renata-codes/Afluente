"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadTwinkleUpdater = loadTwinkleUpdater;
const TwinkleUpdater_js_1 = require("./TwinkleUpdater.js");
async function loadTwinkleUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("twinkle", container => {
            return Promise.resolve(new TwinkleUpdater_js_1.TwinkleUpdater(e.pluginManager, container));
        });
    });
}
