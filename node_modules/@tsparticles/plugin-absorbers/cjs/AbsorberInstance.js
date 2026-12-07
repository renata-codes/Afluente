"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbsorberInstance = void 0;
const engine_1 = require("@tsparticles/engine");
const Absorber_js_1 = require("./Options/Classes/Absorber.js");
const absorbFactor = 0.033, minOrbitLength = 0, minMass = 0, minAngle = 0, maxAngle = engine_1.doublePI, defaultLifeDelay = 0, minLifeCount = 0, defaultSpawnDelay = 0, defaultLifeCount = -1, maxAttractForce = 100;
class AbsorberInstance {
    color;
    limit;
    mass;
    name;
    opacity;
    options;
    orbits;
    position;
    size;
    #container;
    #currentDuration;
    #currentSpawnDelay;
    #duration;
    #firstSpawn;
    #immortal;
    #initialMass;
    #initialPosition;
    #initialSize;
    #lifeCount;
    #pluginManager;
    #spawnDelay;
    constructor(pluginManager, container, options, position) {
        this.#container = container;
        this.#pluginManager = pluginManager;
        this.#currentDuration = 0;
        this.#currentSpawnDelay = 0;
        this.#initialPosition = position ? engine_1.Vector.create(position.x, position.y) : undefined;
        if (options instanceof Absorber_js_1.Absorber) {
            this.options = options;
        }
        else {
            this.options = new Absorber_js_1.Absorber();
            this.options.load(options);
        }
        this.name = this.options.name;
        this.opacity = this.options.opacity;
        this.orbits = this.options.orbits;
        this.size = (0, engine_1.getRangeValue)(this.options.size.value) * container.retina.pixelRatio;
        this.mass = this.size * this.options.size.density * container.retina.reduceFactor;
        this.#initialSize = this.size;
        this.#initialMass = this.mass;
        const limit = this.options.size.limit;
        this.limit = {
            radius: limit.radius * container.retina.pixelRatio * container.retina.reduceFactor,
            mass: limit.mass,
        };
        this.color = (0, engine_1.rangeColorToRgb)(this.#pluginManager, this.options.color) ?? {
            b: 0,
            g: 0,
            r: 0,
        };
        this.position = this.#initialPosition?.copy() ?? this.#calcPosition();
        this.#firstSpawn = !this.options.life.wait;
        this.#lifeCount = this.options.life.count ?? defaultLifeCount;
        this.#immortal = this.#lifeCount <= minLifeCount;
        this.#spawnDelay = container.retina.reduceFactor
            ? ((0, engine_1.getRangeValue)(this.options.life.delay ?? defaultLifeDelay) * engine_1.millisecondsToSeconds) /
                container.retina.reduceFactor
            : Infinity;
    }
    attract(particle, delta) {
        const container = this.#container, options = this.options, pos = particle.getPosition(), particleRadius = particle.getRadius(), distanceSq = (0, engine_1.getDistanceSq)(this.position, pos), contactRadius = this.size + particleRadius;
        if (contactRadius > 0 && distanceSq < contactRadius * contactRadius) {
            const sizeFactor = particleRadius * absorbFactor * container.retina.pixelRatio * delta.factor, innerRadius = this.size - particleRadius;
            if ((innerRadius > 0 && distanceSq < innerRadius * innerRadius) ||
                (particle.absorberOrbit !== undefined && particle.absorberOrbit.length < minOrbitLength)) {
                if (options.destroy) {
                    particle.destroy();
                }
                else {
                    particle.needsNewPosition = true;
                }
            }
            else if (options.destroy) {
                particle.size.value -= sizeFactor;
            }
            if (this.limit.radius <= engine_1.minRadius || this.size < this.limit.radius) {
                this.size += sizeFactor;
            }
            if (this.limit.mass <= minMass || this.mass < this.limit.mass) {
                this.mass += sizeFactor * this.options.size.density * container.retina.reduceFactor;
            }
        }
    }
    draw(context) {
        context.translate(this.position.x, this.position.y);
        context.beginPath();
        context.arc(engine_1.originPoint.x, engine_1.originPoint.y, this.size, minAngle, maxAngle, false);
        context.closePath();
        context.fillStyle = (0, engine_1.getStyleFromRgb)(this.color, this.#container.hdr, this.opacity, this.#container.peakNits, this.#container.hdrMode);
        context.fill();
    }
    getAttraction(point) {
        const effectiveDistanceSq = Math.max((0, engine_1.getDistanceSq)(this.position, point), this.size * this.size, engine_1.minRadius * engine_1.minRadius);
        return Math.min((this.mass / effectiveDistanceSq) * this.#container.retina.reduceFactor, maxAttractForce);
    }
    getForce(point) {
        const force = engine_1.Vector.create(this.position.x - point.x, this.position.y - point.y);
        force.length = this.getAttraction(point);
        return force;
    }
    resize() {
        const initialPosition = this.#initialPosition;
        this.position =
            initialPosition && (0, engine_1.isPointInside)(initialPosition, this.#container.canvas.size, engine_1.Vector.origin)
                ? initialPosition
                : this.#calcPosition();
    }
    shouldSplit() {
        if (!this.options.split.enable) {
            return false;
        }
        const grown = this.size > this.#initialSize || this.mass > this.#initialMass, radiusLimitReached = this.limit.radius > engine_1.minRadius && this.size >= this.limit.radius, massLimitReached = this.limit.mass > minMass && this.mass >= this.limit.mass;
        return grown && (radiusLimitReached || massLimitReached);
    }
    update(delta) {
        if (this.#firstSpawn) {
            this.#firstSpawn = false;
            this.#currentSpawnDelay = this.#spawnDelay ?? defaultSpawnDelay;
        }
        if (this.#duration !== undefined) {
            this.#currentDuration += delta.value;
            if (this.#currentDuration >= this.#duration) {
                if (!this.#immortal) {
                    this.#lifeCount--;
                }
                if (this.#lifeCount > minLifeCount || this.#immortal) {
                    this.position = this.#calcPosition();
                    this.#spawnDelay = this.#container.retina.reduceFactor
                        ? ((0, engine_1.getRangeValue)(this.options.life.delay ?? defaultLifeDelay) * engine_1.millisecondsToSeconds) /
                            this.#container.retina.reduceFactor
                        : Infinity;
                }
                this.#currentDuration -= this.#duration;
                this.#duration = undefined;
            }
        }
        if (this.#spawnDelay !== undefined) {
            this.#currentSpawnDelay += delta.value;
            if (this.#currentSpawnDelay >= this.#spawnDelay) {
                this.#play();
                this.#currentSpawnDelay -= this.#spawnDelay;
                this.#spawnDelay = undefined;
            }
        }
    }
    #calcPosition() {
        const exactPosition = (0, engine_1.calcPositionOrRandomFromSizeRanged)({
            size: this.#container.canvas.size,
            position: this.options.position,
        });
        return engine_1.Vector.create(exactPosition.x, exactPosition.y);
    }
    #play() {
        if (!((this.#lifeCount > minLifeCount || this.#immortal || !this.options.life.count) &&
            (this.#firstSpawn || this.#currentSpawnDelay >= (this.#spawnDelay ?? defaultSpawnDelay)))) {
            return;
        }
        if (this.#lifeCount > minLifeCount || this.#immortal) {
            this.#prepareToDie();
        }
    }
    #prepareToDie() {
        const duration = this.options.life.duration !== undefined ? (0, engine_1.getRangeValue)(this.options.life.duration) : undefined, minDuration = 0;
        if ((this.#lifeCount > minLifeCount || this.#immortal) && duration !== undefined && duration > minDuration) {
            this.#duration = duration * engine_1.millisecondsToSeconds;
        }
    }
}
exports.AbsorberInstance = AbsorberInstance;
