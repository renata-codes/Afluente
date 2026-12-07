"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadAbsorbersPlugin = loadAbsorbersPlugin;
async function loadAbsorbersPlugin(engine) {
    const [{ loadAbsorbersInteraction }, { loadAbsorbersPluginSimple }] = await Promise.all([
        import("./interaction.lazy.js"),
        import("./plugin.lazy.js"),
    ]);
    await Promise.all([
        loadAbsorbersPluginSimple(engine),
        loadAbsorbersInteraction(engine),
    ]);
}
