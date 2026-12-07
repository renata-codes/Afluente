import { ExternalInteractorBase, } from "@tsparticles/plugin-interactivity";
import { executeOnSingleOrMultiple, getRandom, half, isArray, isInArray, itemFromArray, minIndex, } from "@tsparticles/engine";
import { Emitter } from "./Options/Classes/Emitter.js";
import { EmitterClickMode } from "./Enums/EmitterClickMode.js";
import { EmittersPluginInstance } from "./EmittersPluginInstance.js";
import { defaultRandomOptions } from "./constants.js";
const emittersMode = EmitterClickMode.emitter;
export class EmittersInteractor extends ExternalInteractorBase {
    handleClickMode;
    maxDistance;
    #dragging = false;
    #draggingEmitter;
    #instancesManager;
    constructor(instancesManager, container) {
        super(container);
        this.#instancesManager = instancesManager;
        this.maxDistance = 0;
        this.handleClickMode = (mode, interactivityData) => {
            const container = this.container, options = container.actualOptions, modeEmitters = options.interactivity.modes.emitters;
            if (!modeEmitters || mode !== emittersMode) {
                return;
            }
            let emittersModeOptions;
            if (isArray(modeEmitters.value)) {
                const minLength = 0, modeEmittersCount = modeEmitters.value.length;
                if (modeEmittersCount > minLength && modeEmitters.random.enable) {
                    emittersModeOptions = [];
                    const usedIndexes = new Set();
                    for (let i = 0; i < modeEmitters.random.count; i++) {
                        const idx = Math.floor(getRandom() * modeEmitters.value.length);
                        if (usedIndexes.has(idx) && usedIndexes.size < modeEmittersCount) {
                            i--;
                            continue;
                        }
                        usedIndexes.add(idx);
                        const selectedOptions = itemFromArray(modeEmitters.value, idx);
                        if (!selectedOptions) {
                            continue;
                        }
                        emittersModeOptions.push(selectedOptions);
                    }
                }
                else {
                    emittersModeOptions = modeEmitters.value;
                }
            }
            else {
                emittersModeOptions = modeEmitters.value;
            }
            const emittersOptions = emittersModeOptions, ePosition = interactivityData.mouse.clickPosition;
            void executeOnSingleOrMultiple(emittersOptions, async (emitter) => {
                await this.#instancesManager.addEmitter(this.container, emitter, ePosition);
            });
        };
    }
    clear() {
    }
    init() {
    }
    interact(interactivityData, delta) {
        const container = this.container, emitters = this.#instancesManager.getArray(container), updateEmitters = !container.plugins.some(plugin => plugin instanceof EmittersPluginInstance);
        if (!interactivityData.mouse.clicking) {
            this.#dragging = false;
            this.#draggingEmitter = undefined;
        }
        for (const emitter of emitters) {
            if (emitter.options.draggable && !emitter.options.domId) {
                const mouse = interactivityData.mouse;
                if (mouse.clicking && mouse.downPosition) {
                    if (!this.#dragging) {
                        const inside = Math.abs(mouse.downPosition.x - emitter.position.x) <= emitter.size.width * half &&
                            Math.abs(mouse.downPosition.y - emitter.position.y) <= emitter.size.height * half;
                        if (inside) {
                            this.#dragging = true;
                            this.#draggingEmitter = emitter;
                        }
                    }
                }
                if (this.#dragging && this.#draggingEmitter === emitter && mouse.position) {
                    emitter.setPosition(mouse.position);
                }
            }
            if (updateEmitters) {
                emitter.update(delta);
            }
        }
    }
    isEnabled(interactivityData, particle) {
        const container = this.container, options = container.actualOptions, mouse = interactivityData.mouse, events = (particle?.interactivity ?? options.interactivity).events;
        if (!mouse.clicking && this.#dragging) {
            this.#dragging = false;
            this.#draggingEmitter = undefined;
        }
        if (this.#dragging) {
            return true;
        }
        if (mouse.clicking &&
            this.#instancesManager.getArray(container).some(emitter => emitter.options.draggable && !emitter.options.domId)) {
            return true;
        }
        if (!mouse.clickPosition || !events.onClick.enable) {
            return false;
        }
        return isInArray(emittersMode, events.onClick.mode);
    }
    loadModeOptions(options, ...sources) {
        options.emitters = {
            random: defaultRandomOptions,
            value: [],
        };
        for (const source of sources) {
            if (!source?.emitters) {
                continue;
            }
            if (isArray(source.emitters)) {
                for (const emitter of source.emitters) {
                    const tmp = new Emitter();
                    tmp.load(emitter);
                    options.emitters.value.push(tmp);
                }
            }
            else if ("value" in source.emitters) {
                const emitterModeOptions = source.emitters;
                options.emitters.random.enable = emitterModeOptions.random?.enable ?? options.emitters.random.enable;
                options.emitters.random.count = emitterModeOptions.random?.count ?? options.emitters.random.count;
                if (isArray(emitterModeOptions.value)) {
                    for (const emitter of emitterModeOptions.value) {
                        const tmp = new Emitter();
                        tmp.load(emitter);
                        options.emitters.value.push(tmp);
                    }
                }
                else {
                    const tmp = new Emitter();
                    tmp.load(emitterModeOptions.value);
                    options.emitters.value.push(tmp);
                }
            }
            else {
                const tmp = new Emitter();
                tmp.load(source.emitters);
                options.emitters.value.push(tmp);
            }
        }
    }
    removeEmitter(emitter) {
        const index = this.#instancesManager.getArray(this.container).indexOf(emitter), deleteCount = 1;
        if (index >= minIndex) {
            this.#instancesManager.getArray(this.container).splice(index, deleteCount);
        }
    }
    reset() {
    }
}
