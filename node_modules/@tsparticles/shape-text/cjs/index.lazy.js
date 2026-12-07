"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadTextShape = loadTextShape;
const Utils_js_1 = require("./Utils.js");
async function loadTextShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(Utils_js_1.validTypes, async () => {
            const { TextDrawer } = await import("./TextDrawer.js");
            return new TextDrawer();
        });
    });
}
