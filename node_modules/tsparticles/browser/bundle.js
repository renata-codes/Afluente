import { loadFull } from "./index.js";
import { tsParticles } from "@tsparticles/engine";
const globalObject = globalThis;
globalObject.loadFull = loadFull;
globalObject.tsParticles = tsParticles;
export { loadFull } from "./index.js";
export * from "@tsparticles/engine";
