"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadTextShape = loadTextShape;
const TextDrawer_js_1 = require("./TextDrawer.js");
const Utils_js_1 = require("./Utils.js");
async function loadTextShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(Utils_js_1.validTypes, () => Promise.resolve(new TextDrawer_js_1.TextDrawer()));
    });
}
