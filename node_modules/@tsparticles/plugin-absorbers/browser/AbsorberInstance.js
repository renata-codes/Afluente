import { Vector, calcPositionOrRandomFromSizeRanged, doublePI, getDistanceSq, getRangeValue, getStyleFromRgb, isPointInside, millisecondsToSeconds, minRadius, originPoint, rangeColorToRgb, } from "@tsparticles/engine";
import { Absorber } from "./Options/Classes/Absorber.js";
const absorbFactor = 0.033, minOrbitLength = 0, minMass = 0, minAngle = 0, maxAngle = doublePI, defaultLifeDelay = 0, minLifeCount = 0, defaultSpawnDelay = 0, defaultLifeCount = -1, maxAttractForce = 100;
export class AbsorberInstance {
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
        this.#initialPosition = position ? Vector.create(position.x, position.y) : undefined;
        if (options instanceof Absorber) {
            this.options = options;
        }
        else {
            this.options = new Absorber();
            this.options.load(options);
        }
        this.name = this.options.name;
        this.opacity = this.options.opacity;
        this.orbits = this.options.orbits;
        this.size = getRangeValue(this.options.size.value) * container.retina.pixelRatio;
        this.mass = this.size * this.options.size.density * container.retina.reduceFactor;
        this.#initialSize = this.size;
        this.#initialMass = this.mass;
        const limit = this.options.size.limit;
        this.limit = {
            radius: limit.radius * container.retina.pixelRatio * container.retina.reduceFactor,
            mass: limit.mass,
        };
        this.color = rangeColorToRgb(this.#pluginManager, this.options.color) ?? {
            b: 0,
            g: 0,
            r: 0,
        };
        this.position = this.#initialPosition?.copy() ?? this.#calcPosition();
        this.#firstSpawn = !this.options.life.wait;
        this.#lifeCount = this.options.life.count ?? defaultLifeCount;
        this.#immortal = this.#lifeCount <= minLifeCount;
        this.#spawnDelay = container.retina.reduceFactor
            ? (getRangeValue(this.options.life.delay ?? defaultLifeDelay) * millisecondsToSeconds) /
                container.retina.reduceFactor
            : Infinity;
    }
    attract(particle, delta) {
        const container = this.#container, options = this.options, pos = particle.getPosition(), particleRadius = particle.getRadius(), distanceSq = getDistanceSq(this.position, pos), contactRadius = this.size + particleRadius;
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
            if (this.limit.radius <= minRadius || this.size < this.limit.radius) {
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
        context.arc(originPoint.x, originPoint.y, this.size, minAngle, maxAngle, false);
        context.closePath();
        context.fillStyle = getStyleFromRgb(this.color, this.#container.hdr, this.opacity, this.#container.peakNits, this.#container.hdrMode);
        context.fill();
    }
    getAttraction(point) {
        const effectiveDistanceSq = Math.max(getDistanceSq(this.position, point), this.size * this.size, minRadius * minRadius);
        return Math.min((this.mass / effectiveDistanceSq) * this.#container.retina.reduceFactor, maxAttractForce);
    }
    getForce(point) {
        const force = Vector.create(this.position.x - point.x, this.position.y - point.y);
        force.length = this.getAttraction(point);
        return force;
    }
    resize() {
        const initialPosition = this.#initialPosition;
        this.position =
            initialPosition && isPointInside(initialPosition, this.#container.canvas.size, Vector.origin)
                ? initialPosition
                : this.#calcPosition();
    }
    shouldSplit() {
        if (!this.options.split.enable) {
            return false;
        }
        const grown = this.size > this.#initialSize || this.mass > this.#initialMass, radiusLimitReached = this.limit.radius > minRadius && this.size >= this.limit.radius, massLimitReached = this.limit.mass > minMass && this.mass >= this.limit.mass;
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
                        ? (getRangeValue(this.options.life.delay ?? defaultLifeDelay) * millisecondsToSeconds) /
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
        const exactPosition = calcPositionOrRandomFromSizeRanged({
            size: this.#container.canvas.size,
            position: this.options.position,
        });
        return Vector.create(exactPosition.x, exactPosition.y);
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
        const duration = this.options.life.duration !== undefined ? getRangeValue(this.options.life.duration) : undefined, minDuration = 0;
        if ((this.#lifeCount > minLifeCount || this.#immortal) && duration !== undefined && duration > minDuration) {
            this.#duration = duration * millisecondsToSeconds;
        }
    }
}
