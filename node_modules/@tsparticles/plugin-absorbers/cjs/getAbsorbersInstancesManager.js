"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAbsorbersInstancesManager = getAbsorbersInstancesManager;
const instancesManagers = new WeakMap();
function getAbsorbersInstancesManager(e) {
    const pluginManager = e.pluginManager;
    let manager = instancesManagers.get(pluginManager);
    if (!manager) {
        manager = import("./AbsorbersInstancesManager.js")
            .then(({ AbsorbersInstancesManager }) => new AbsorbersInstancesManager(pluginManager))
            .catch((error) => {
            instancesManagers.delete(pluginManager);
            throw error;
        });
        instancesManagers.set(pluginManager, manager);
    }
    return manager;
}
