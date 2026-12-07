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
exports.loadEmittersPluginSimple = loadEmittersPluginSimple;
const EmittersPlugin_js_1 = require("./EmittersPlugin.js");
const ErrorMessages_js_1 = require("./ErrorMessages.js");
const addEmittersShapesManager_js_1 = require("./addEmittersShapesManager.js");
const engine_1 = require("@tsparticles/engine");
const getEmittersInstancesManager_js_1 = require("./getEmittersInstancesManager.js");
async function loadEmittersPluginSimple(engine) {
    engine.checkVersion("4.6.0");
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
        (0, engine_1.addErrorMessages)(ErrorMessages_js_1.ErrorMessages);
    }
    await engine.pluginManager.register(async (e) => {
        const instancesManager = await (0, getEmittersInstancesManager_js_1.getEmittersInstancesManager)(e);
        await (0, addEmittersShapesManager_js_1.addEmittersShapesManager)(e);
        e.pluginManager.addPlugin(new EmittersPlugin_js_1.EmittersPlugin(instancesManager));
    });
}
__exportStar(require("./EmitterShapeBase.js"), exports);
__exportStar(require("./Enums/EmitterClickMode.js"), exports);
