"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmittersCircleShape = void 0;
const plugin_emitters_1 = require("@tsparticles/plugin-emitters");
const engine_1 = require("@tsparticles/engine");
class EmittersCircleShape extends plugin_emitters_1.EmitterShapeBase {
    constructor(position, size, fill, options) {
        super(position, size, fill, options);
    }
    draw(context) {
        const position = this.position, size = this.size, rotation = 0, startAngle = 0, endAngle = engine_1.doublePI;
        context.ellipse(position.x, position.y, size.width * engine_1.half, size.height * engine_1.half, rotation, startAngle, endAngle);
    }
    async init() {
    }
    randomPosition() {
        const size = this.size, fill = this.fill, position = this.position, generateTheta = (x, y) => {
            const u = (0, engine_1.getRandom)() * engine_1.quarter, theta = Math.atan((y / x) * Math.tan(engine_1.doublePI * u)), v = (0, engine_1.getRandom)();
            if (v < engine_1.quarter) {
                return theta;
            }
            else if (v < engine_1.double * engine_1.quarter) {
                return Math.PI - theta;
            }
            else if (v < engine_1.double * engine_1.quarter + engine_1.quarter) {
                return Math.PI + theta;
            }
            else {
                return -theta;
            }
        }, radius = (x, y, theta) => (x * y) / Math.sqrt((y * Math.cos(theta)) ** engine_1.squareExp + (x * Math.sin(theta)) ** engine_1.squareExp), [a, b] = [size.width * engine_1.half, size.height * engine_1.half], randomTheta = generateTheta(a, b), maxRadius = radius(a, b, randomTheta), randomRadius = fill ? maxRadius * Math.sqrt((0, engine_1.getRandom)()) : maxRadius;
        return {
            position: {
                x: position.x + randomRadius * Math.cos(randomTheta),
                y: position.y + randomRadius * Math.sin(randomTheta),
            },
        };
    }
}
exports.EmittersCircleShape = EmittersCircleShape;
