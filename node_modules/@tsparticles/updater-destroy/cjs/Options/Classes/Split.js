"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Split = void 0;
const engine_1 = require("@tsparticles/engine");
const SplitFactor_js_1 = require("./SplitFactor.js");
const SplitRate_js_1 = require("./SplitRate.js");
class Split {
    count = 1;
    factor = new SplitFactor_js_1.SplitFactor();
    fillColor;
    fillColorOffset;
    particles;
    rate = new SplitRate_js_1.SplitRate();
    sizeOffset = true;
    strokeColor;
    strokeColorOffset;
    load(data) {
        if ((0, engine_1.isNull)(data)) {
            return;
        }
        if (data.fillColor !== undefined) {
            this.fillColor = engine_1.OptionsColor.create(this.fillColor, data.fillColor);
        }
        if (data.strokeColor !== undefined) {
            this.strokeColor = engine_1.OptionsColor.create(this.strokeColor, data.strokeColor);
        }
        (0, engine_1.loadProperty)(this, "count", data.count);
        this.factor.load(data.factor);
        this.rate.load(data.rate);
        this.particles = (0, engine_1.executeOnSingleOrMultiple)(data.particles, particles => {
            return (0, engine_1.deepExtend)({}, particles);
        });
        (0, engine_1.loadProperty)(this, "sizeOffset", data.sizeOffset);
        if (data.fillColorOffset) {
            this.fillColorOffset = this.fillColorOffset ?? {};
            if (data.fillColorOffset.h !== undefined) {
                this.fillColorOffset.h = data.fillColorOffset.h;
            }
            if (data.fillColorOffset.s !== undefined) {
                this.fillColorOffset.s = data.fillColorOffset.s;
            }
            if (data.fillColorOffset.l !== undefined) {
                this.fillColorOffset.l = data.fillColorOffset.l;
            }
        }
        if (data.strokeColorOffset) {
            this.strokeColorOffset = this.strokeColorOffset ?? {};
            if (data.strokeColorOffset.h !== undefined) {
                this.strokeColorOffset.h = data.strokeColorOffset.h;
            }
            if (data.strokeColorOffset.s !== undefined) {
                this.strokeColorOffset.s = data.strokeColorOffset.s;
            }
            if (data.strokeColorOffset.l !== undefined) {
                this.strokeColorOffset.l = data.strokeColorOffset.l;
            }
        }
    }
}
exports.Split = Split;
