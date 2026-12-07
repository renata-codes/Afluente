"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadAbsorbersInteraction = loadAbsorbersInteraction;
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
const AbsorbersInteractor_js_1 = require("./AbsorbersInteractor.js");
const getAbsorbersInstancesManager_js_1 = require("./getAbsorbersInstancesManager.js");
async function loadAbsorbersInteraction(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const pluginManager = e.pluginManager, instancesManager = await (0, getAbsorbersInstancesManager_js_1.getAbsorbersInstancesManager)(e);
        (0, plugin_interactivity_1.ensureInteractivityPluginLoaded)(e);
        pluginManager.addInteractor?.("externalAbsorbers", container => {
            return Promise.resolve(new AbsorbersInteractor_js_1.AbsorbersInteractor(container, instancesManager));
        });
    });
}
__exportStar(require("./getAbsorbersInstancesManager.js"), exports);
__exportStar(require("./Options/Classes/Absorber.js"), exports);
__exportStar(require("./Options/Classes/AbsorberLife.js"), exports);
__exportStar(require("./Options/Classes/AbsorberSize.js"), exports);
__exportStar(require("./Options/Classes/AbsorberSizeLimit.js"), exports);
__exportStar(require("./Options/Classes/AbsorberSplit.js"), exports);
