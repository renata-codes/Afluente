"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureEmittersPluginLoaded = ensureEmittersPluginLoaded;
const ErrorCodes_js_1 = require("./ErrorCodes.js");
const engine_1 = require("@tsparticles/engine");
function ensureEmittersPluginLoaded(e) {
    if (!e.pluginManager.addEmitterShapeGenerator) {
        throw new Error((0, engine_1.getErrorMessage)(ErrorCodes_js_1.ErrorCodes.emittersPluginNotLoaded));
    }
}
