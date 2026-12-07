import { isNull, isNumber, loadProperty } from "@tsparticles/engine";
const defaultQuantity = 4, minQuantity = 0, maxQuantity = 1000;
export class AbsorberSplit {
    enable = false;
    quantity = defaultQuantity;
    load(data) {
        if (isNull(data)) {
            return;
        }
        loadProperty(this, "enable", data.enable);
        const quantity = data.quantity;
        if (isNumber(quantity) && Number.isFinite(quantity)) {
            this.quantity = Math.min(Math.max(Math.trunc(quantity), minQuantity), maxQuantity);
        }
    }
}
