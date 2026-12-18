// ==================================================
// Day 8 — TypeScript basics
// Author: <your name>
// ==================================================

// ---------- 1. PRIMITIVES ----------

// 1. string
const firstName: string = "Asha";

// 2. number
const age: number = 25;

// 3. boolean
const isLearning: boolean = true;

// ---------- 2. ARRAYS ----------

// 4. string[] — array of strings
const skills: string[] = ["JavaScript", "TypeScript", "React"];

// 5. number[] — array of numbers
const scores: number[] = [90, 85, 88];

// 6. Array<boolean> — alternative generic syntax
const flags: Array<boolean> = [true, false, true];

// ---------- 3. TUPLES ----------

// 7. [string, number] — a name and an age
const userTuple: [string, number] = ["Asha", 25];

// 8. [number, number] — latitude and longitude
const coordinates: [number, number] = [12.97, 77.59];

// 9. [number, number, number] — an RGB color
const rgb: [number, number, number] = [255, 0, 127];

// ---------- 4. LET + REASSIGNMENT ----------

// 10. let — value changes over time
let currentLevel: string = "beginner";
currentLevel = "beginner → intermediate";

// ---------- 5. TYPE INFERENCE (no annotation needed) ----------

const inferredCity = "Bengaluru"; // inferred as string
const inferredYear = 2026;        // inferred as number
const inferredReady = false;      // inferred as boolean

// ---------- 6. OUTPUT ----------

console.log("=== PRIMITIVES ===");
console.log(`firstName      : ${firstName}`);
console.log(`age            : ${age}`);
console.log(`isLearning     : ${isLearning}`);

console.log("\n=== ARRAYS ===");
console.log(`skills         : ${skills.join(", ")}`);
console.log(`scores         : ${scores.join(", ")}`);
console.log(`flags          : ${flags.join(", ")}`);

console.log("\n=== TUPLES ===");
console.log(`userTuple      : ${userTuple[0]} is ${userTuple[1]}`);
console.log(`coordinates    : lat ${coordinates[0]}, lng ${coordinates[1]}`);
console.log(`rgb            : rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`);

console.log("\n=== LET + REASSIGNMENT ===");
console.log(`currentLevel   : ${currentLevel}`);

console.log("\n=== INFERRED TYPES ===");
console.log(`inferredCity   : ${inferredCity}`);
console.log(`inferredYear   : ${inferredYear}`);
console.log(`inferredReady  : ${inferredReady}`);

console.log("\n=== TYPE CHECKS AT COMPILE TIME ===");
console.log("If this file compiled, all 10 variables have the correct types.");