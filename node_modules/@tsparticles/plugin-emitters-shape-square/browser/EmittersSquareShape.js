import { EmitterShapeBase } from "@tsparticles/plugin-emitters";
import { double, getRandom, half, toEnumValue } from "@tsparticles/engine";
const sides = 4;
var Sides;
(function (Sides) {
    Sides[Sides["TopLeft"] = 0] = "TopLeft";
    Sides[Sides["TopRight"] = 1] = "TopRight";
    Sides[Sides["BottomRight"] = 2] = "BottomRight";
    Sides[Sides["BottomLeft"] = 3] = "BottomLeft";
})(Sides || (Sides = {}));
function randomSquareCoordinate(position, offset) {
    return position + offset * (getRandom() - half);
}
function getRandomSize(sides) {
    return toEnumValue(Sides, Math.floor(getRandom() * sides), Sides.BottomLeft);
}
export class EmittersSquareShape extends EmitterShapeBase {
    constructor(position, size, fill, options) {
        super(position, size, fill, options);
    }
    draw(context) {
        const position = this.position, size = this.size, halfW = size.width * half, halfH = size.height * half;
        context.rect(position.x - halfW, position.y - halfH, size.width, size.height);
    }
    async init() {
    }
    randomPosition() {
        const fill = this.fill, position = this.position, size = this.size;
        if (fill) {
            return {
                position: {
                    x: randomSquareCoordinate(position.x, size.width),
                    y: randomSquareCoordinate(position.y, size.height),
                },
            };
        }
        else {
            const halfW = size.width * half, halfH = size.height * half, side = getRandomSize(sides), v = (getRandom() - half) * double;
            switch (side) {
                case Sides.TopLeft:
                    return {
                        position: {
                            x: position.x + v * halfW,
                            y: position.y - halfH,
                        },
                    };
                case Sides.TopRight:
                    return {
                        position: {
                            x: position.x - halfW,
                            y: position.y + v * halfH,
                        },
                    };
                case Sides.BottomRight:
                    return {
                        position: {
                            x: position.x + v * halfW,
                            y: position.y + halfH,
                        },
                    };
                case Sides.BottomLeft:
                default:
                    return {
                        position: {
                            x: position.x + halfW,
                            y: position.y + v * halfH,
                        },
                    };
            }
        }
    }
}
