"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadWobbleUpdater = loadWobbleUpdater;
const WobbleUpdater_js_1 = require("./WobbleUpdater.js");
async function loadWobbleUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("wobble", container => {
            return Promise.resolve(new WobbleUpdater_js_1.WobbleUpdater(container));
        });
    });
}
