"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Drag = void 0;
exports.loadExternalDragInteraction = loadExternalDragInteraction;
var Drag_js_1 = require("./Options/Classes/Drag.js");
Object.defineProperty(exports, "Drag", { enumerable: true, get: function () { return Drag_js_1.Drag; } });
async function loadExternalDragInteraction(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureInteractivityPluginLoaded } = await import("@tsparticles/plugin-interactivity/lazy");
        ensureInteractivityPluginLoaded(e);
        e.pluginManager.addInteractor?.("externalDrag", async (container) => {
            const { Dragger } = await import("./Dragger.js");
            return new Dragger(container);
        });
    });
}
