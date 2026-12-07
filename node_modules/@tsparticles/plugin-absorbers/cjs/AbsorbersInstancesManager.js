"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbsorbersInstancesManager = void 0;
const engine_1 = require("@tsparticles/engine");
const defaultIndex = 0, splitMassRatio = 0.9;
class AbsorbersInstancesManager {
    #containerArrays;
    #pluginManager;
    constructor(pluginManager) {
        this.#pluginManager = pluginManager;
        this.#containerArrays = new Map();
    }
    async addAbsorber(container, options, position) {
        return this.addAbsorbers(container, [{ options, position }]).then(res => res[defaultIndex]);
    }
    async addAbsorbers(container, absorbers) {
        const { AbsorberInstance } = await import("./AbsorberInstance.js"), res = [];
        for (const { options, position } of absorbers) {
            const absorber = new AbsorberInstance(this.#pluginManager, container, options, position), array = this.getArray(container);
            array.push(absorber);
            res.push(absorber);
        }
        return res;
    }
    clear(container) {
        this.initContainer(container);
        this.#containerArrays.set(container, []);
    }
    getArray(container) {
        this.initContainer(container);
        let array = this.#containerArrays.get(container);
        if (!array) {
            array = [];
            this.#containerArrays.set(container, array);
        }
        return array;
    }
    initContainer(container) {
        if (this.#containerArrays.has(container)) {
            return;
        }
        this.#containerArrays.set(container, []);
        container.getAbsorber ??= (idxOrName) => {
            const array = this.getArray(container);
            return idxOrName === undefined || (0, engine_1.isNumber)(idxOrName)
                ? array[idxOrName ?? defaultIndex]
                : array.find(t => t.name === idxOrName);
        };
        container.addAbsorber ??= (options, position) => {
            return this.addAbsorber(container, options, position);
        };
        container.addAbsorbers ??= (absorbers) => {
            return this.addAbsorbers(container, absorbers);
        };
    }
    removeAbsorber(container, absorber) {
        const index = this.getArray(container).indexOf(absorber), deleteCount = 1;
        if (index >= defaultIndex) {
            this.getArray(container).splice(index, deleteCount);
        }
    }
    splitAbsorber(container, absorber) {
        if (!absorber.options.split.enable) {
            return;
        }
        const { size } = absorber, quantity = absorber.options.split.quantity, position = {
            x: absorber.position.x,
            y: absorber.position.y,
        };
        this.removeAbsorber(container, absorber);
        if (quantity <= defaultIndex) {
            return;
        }
        const particleSize = (size * splitMassRatio) / quantity / container.retina.pixelRatio;
        for (let i = defaultIndex; i < quantity; i++) {
            const angle = (0, engine_1.getRandom)() * engine_1.doublePI;
            container.particles.addParticle({
                x: position.x + Math.cos(angle) * size,
                y: position.y + Math.sin(angle) * size,
            }, { size: { value: particleSize } });
        }
    }
}
exports.AbsorbersInstancesManager = AbsorbersInstancesManager;
