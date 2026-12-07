import { ExternalInteractorBase, } from "@tsparticles/plugin-interactivity";
import { getDistanceSq, isArray, isInArray, itemFromArray, } from "@tsparticles/engine";
import { Absorber } from "./Options/Classes/Absorber.js";
const absorbersMode = "absorbers", absorberSplitMode = "absorber-split";
export class AbsorbersInteractor extends ExternalInteractorBase {
    handleClickMode;
    maxDistance;
    #dragging = false;
    #draggingAbsorber;
    #instancesManager;
    constructor(container, instancesManager) {
        super(container);
        this.maxDistance = 0;
        this.#instancesManager = instancesManager;
        this.#instancesManager.initContainer(container);
        this.handleClickMode = (mode, interactivityData) => {
            const container = this.container, options = container.actualOptions, absorbers = options.interactivity.modes.absorbers, { clickPosition } = interactivityData.mouse;
            if (mode === absorberSplitMode) {
                if (!clickPosition) {
                    return;
                }
                let target, nearestDistanceSq = Infinity;
                for (const absorber of instancesManager.getArray(container)) {
                    const distanceSq = getDistanceSq(absorber.position, clickPosition);
                    if (absorber.size > 0 && distanceSq < absorber.size * absorber.size && distanceSq < nearestDistanceSq) {
                        target = absorber;
                        nearestDistanceSq = distanceSq;
                    }
                }
                if (target?.options.split.enable) {
                    this.#instancesManager.splitAbsorber(container, target);
                }
                return;
            }
            if (mode !== absorbersMode || !absorbers) {
                return;
            }
            if (clickPosition) {
                const existingAbsorber = instancesManager
                    .getArray(container)
                    .some(t => t.size > 0 && getDistanceSq(t.position, clickPosition) < t.size * t.size);
                if (existingAbsorber) {
                    return;
                }
            }
            const absorbersModeOptions = itemFromArray(absorbers) ?? new Absorber();
            void this.#instancesManager.addAbsorber(container, absorbersModeOptions, clickPosition);
        };
    }
    clear() {
    }
    init() {
    }
    interact(interactivityData, _delta) {
        const absorbers = this.#instancesManager.getArray(this.container), mouse = interactivityData.mouse;
        for (const absorber of absorbers) {
            if (!absorber.options.draggable) {
                continue;
            }
            if (mouse.clicking && mouse.downPosition) {
                if (!this.#dragging) {
                    if (absorber.size >= 0 &&
                        getDistanceSq(absorber.position, mouse.downPosition) <= absorber.size * absorber.size) {
                        this.#dragging = true;
                        this.#draggingAbsorber = absorber;
                    }
                }
            }
            else {
                this.#dragging = false;
                this.#draggingAbsorber = undefined;
            }
            if (this.#dragging && this.#draggingAbsorber === absorber && mouse.position) {
                absorber.position.x = mouse.position.x;
                absorber.position.y = mouse.position.y;
            }
        }
    }
    isEnabled(interactivityData, particle) {
        const container = this.container, options = container.actualOptions, mouse = interactivityData.mouse, events = (particle?.interactivity ?? options.interactivity).events;
        if (!mouse.clicking && this.#dragging) {
            this.#dragging = false;
            this.#draggingAbsorber = undefined;
        }
        if (!particle &&
            mouse.clicking &&
            this.#instancesManager.getArray(container).some(absorber => absorber.options.draggable)) {
            return true;
        }
        if (!mouse.clickPosition || !events.onClick.enable) {
            return false;
        }
        return isInArray(absorbersMode, events.onClick.mode) || isInArray(absorberSplitMode, events.onClick.mode);
    }
    loadModeOptions(options, ...sources) {
        options.absorbers ??= [];
        for (const source of sources) {
            if (!source) {
                continue;
            }
            if (isArray(source.absorbers)) {
                for (const absorber of source.absorbers) {
                    const tmp = new Absorber();
                    tmp.load(absorber);
                    options.absorbers.push(tmp);
                }
            }
            else {
                const tmp = new Absorber();
                tmp.load(source.absorbers);
                options.absorbers.push(tmp);
            }
        }
    }
    reset() {
    }
}
