// motion.js — 18초 무음 기본 사이클 타임라인
import { DEG, easeInOutCubic, lerp } from './math.js';

export const NEUTRAL_AZ = 45 * DEG;
export const NEUTRAL_EL = 20 * DEG;
export const CYCLE_DURATION = 18.0;

export function evaluateCycle(tSec) {
  const t = ((tSec % CYCLE_DURATION) + CYCLE_DURATION) % CYCLE_DURATION;
  let az = NEUTRAL_AZ;
  let el = NEUTRAL_EL;
  let ringAccent = 0;
  let cubeAccent = 0;
  let verifyAccent = 0;
  let glassSweep = -2.2;
  let isNeutralRest = false;

  if (t < 2) {
    isNeutralRest = true;
    glassSweep = lerp(-1.5, 1.5, easeInOutCubic(t / 2));
  } else if (t < 4) {
    const k = easeInOutCubic((t - 2) / 2);
    az = lerp(NEUTRAL_AZ, 0, k);
    el = lerp(NEUTRAL_EL, 0, k);
    ringAccent = k;
  } else if (t < 6) {
    az = 0;
    el = 0;
    ringAccent = 1;
  } else if (t < 8) {
    const k = easeInOutCubic((t - 6) / 2);
    az = lerp(0, NEUTRAL_AZ, k);
    el = lerp(0, NEUTRAL_EL, k);
    ringAccent = 1 - k;
  } else if (t < 10) {
    isNeutralRest = true;
  } else if (t < 12) {
    const k = easeInOutCubic((t - 10) / 2);
    az = lerp(NEUTRAL_AZ, Math.PI * 0.5, k);
    el = lerp(NEUTRAL_EL, 0, k);
    cubeAccent = k;
  } else if (t < 14) {
    az = Math.PI * 0.5;
    el = 0;
    cubeAccent = 1;
    verifyAccent = easeInOutCubic((t - 12.6) / 0.8);
  } else if (t < 16) {
    const k = easeInOutCubic((t - 14) / 2);
    az = lerp(Math.PI * 0.5, NEUTRAL_AZ, k);
    el = lerp(0, NEUTRAL_EL, k);
    cubeAccent = 1 - k;
    verifyAccent = Math.max(0, 1 - k * 1.4);
  } else {
    isNeutralRest = true;
  }

  return { az, el, ringAccent, cubeAccent, verifyAccent, glassSweep, isNeutralRest };
}
