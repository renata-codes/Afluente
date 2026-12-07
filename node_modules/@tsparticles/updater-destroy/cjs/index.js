"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadDestroyUpdater = loadDestroyUpdater;
const DestroyUpdater_js_1 = require("./DestroyUpdater.js");
async function loadDestroyUpdater(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addParticleUpdater("destroy", container => {
            return Promise.resolve(new DestroyUpdater_js_1.DestroyUpdater(e.pluginManager, container));
        });
    });
}
