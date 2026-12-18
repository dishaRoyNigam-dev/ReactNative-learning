// ==================================================
// helpers.js — reusable utilities (Day 6)
// ==================================================

// ---------- NAMED EXPORTS ----------

export const PI = 3.14159;

export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

export const wait = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

// Safe nested access helper — combines ?. and ??
export function safeGet(obj, path, fallback = null) {
  const value = path
    .split(".")
    .reduce((acc, key) => acc?.[key], obj);
  return value ?? fallback;
}

// Default-value helpers that respect 0, "", false
export function withDefault(value, fallback) {
  return value ?? fallback;
}

// ---------- RE-EXPORT EXAMPLE (bonus) ----------
export { log, VERSION } from "./logger.js";
