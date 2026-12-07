"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Drag = void 0;
exports.loadExternalDragInteraction = loadExternalDragInteraction;
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
var Drag_js_1 = require("./Options/Classes/Drag.js");
Object.defineProperty(exports, "Drag", { enumerable: true, get: function () { return Drag_js_1.Drag; } });
const Dragger_js_1 = require("./Dragger.js");
async function loadExternalDragInteraction(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_interactivity_1.ensureInteractivityPluginLoaded)(e);
        e.pluginManager.addInteractor?.("externalDrag", container => {
            return Promise.resolve(new Dragger_js_1.Dragger(container));
        });
    });
}
