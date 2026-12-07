"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEmittersInstancesManager = getEmittersInstancesManager;
const instancesManagers = new WeakMap();
function getEmittersInstancesManager(e) {
    const pluginManager = e.pluginManager;
    let manager = instancesManagers.get(pluginManager);
    if (!manager) {
        manager = import("./EmittersInstancesManager.js")
            .then(({ EmittersInstancesManager }) => new EmittersInstancesManager(pluginManager))
            .catch((error) => {
            instancesManagers.delete(pluginManager);
            throw error;
        });
        instancesManagers.set(pluginManager, manager);
    }
    return manager;
}
