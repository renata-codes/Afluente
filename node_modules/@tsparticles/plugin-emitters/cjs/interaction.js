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
exports.loadEmittersInteraction = loadEmittersInteraction;
const EmittersInteractor_js_1 = require("./EmittersInteractor.js");
const addEmittersShapesManager_js_1 = require("./addEmittersShapesManager.js");
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
const getEmittersInstancesManager_js_1 = require("./getEmittersInstancesManager.js");
async function loadEmittersInteraction(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const instancesManager = await (0, getEmittersInstancesManager_js_1.getEmittersInstancesManager)(e);
        (0, plugin_interactivity_1.ensureInteractivityPluginLoaded)(e);
        await (0, addEmittersShapesManager_js_1.addEmittersShapesManager)(e);
        e.pluginManager.addInteractor?.("externalEmitters", container => {
            return Promise.resolve(new EmittersInteractor_js_1.EmittersInteractor(instancesManager, container));
        });
    });
}
__exportStar(require("./EmitterShapeBase.js"), exports);
__exportStar(require("./Enums/EmitterClickMode.js"), exports);
