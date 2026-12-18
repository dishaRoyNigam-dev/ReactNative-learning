// ==================================================
// Day 6 — Modules, optional chaining, nullish coalescing
// Author: <your name>
// ==================================================

// ---------- 1. IMPORT FORMS ----------

// Named imports (must match export names)
import { PI, add, multiply, wait, safeGet, withDefault } from "./helpers.js";

// Renamed import
import { add as sum } from "./helpers.js";

// Default import (name is my choice)
import myLog from "./logger.js";

// Named import from the same file that has a default export
import { VERSION as loggerVersion } from "./logger.js";

// Re-exported from helpers (via `export { log } from "./logger.js"`)
import { log as reexportedLog } from "./helpers.js";

// Namespace import (everything under one object)
import * as helpers from "./helpers.js";

// ---------- 2. MODULE DEMO ----------

console.log("=== MODULES ===");
console.log(`PI                    : ${PI}`);
console.log(`add(2, 3)             : ${add(2, 3)}`);
console.log(`multiply(4, 5)        : ${multiply(4, 5)}`);
console.log(`sum(10, 20) [renamed] : ${sum(10, 20)}`);
console.log(`helpers.add(1, 1)     : ${helpers.add(1, 1)} [namespace]`);
console.log(`logger VERSION        : ${loggerVersion}`);
myLog("default export works");
reexportedLog("re-export works");

// ---------- 3. OPTIONAL CHAINING ?. (5 examples) ----------

console.log("\n=== OPTIONAL CHAINING ?. ===");

// Example 1 — property access on possibly-null object
const user1 = { name: "Asha", address: null };
console.log(`1. user1.address?.city         : ${user1.address?.city}`); // undefined

// Example 2 — deep chained access
const user2 = { profile: { social: { twitter: "@asha" } } };
console.log(`2. user2.profile?.social?.twitter : ${user2.profile?.social?.twitter}`); // "@asha"
console.log(`   user2.profile?.website?.url   : ${user2.profile?.website?.url}`);     // undefined

// Example 3 — bracket access with dynamic key
const data3 = { items: { first: "apple" } };
const key = "first";
console.log(`3. data3?.items?.["first"]     : ${data3?.items?.["first"]}`);   // "apple"
console.log(`   data3?.items?.[key]         : ${data3?.items?.[key]}`);       // "apple"
console.log(`   data3?.items?.["second"]    : ${data3?.items?.["second"]}`);  // undefined

// Example 4 — optional function call (safe callback)
const obj4 = { greet: (n) => `Hello, ${n}` };
console.log(`4. obj4.greet?.("Asha")        : ${obj4.greet?.("Asha")}`);  // "Hello, Asha"
console.log(`   obj4.sayBye?.("Asha")       : ${obj4.sayBye?.("Asha")}`); // undefined

// Example 5 — optional chaining on arrays
const list5 = [{ name: "A" }, { name: "B" }];
console.log(`5. list5?.[0]?.name            : ${list5?.[0]?.name}`);  // "A"
console.log(`   list5?.[5]?.name            : ${list5?.[5]?.name}`);  // undefined (no crash)

// ---------- 4. NULLISH COALESCING ?? (5 examples) ----------

console.log("\n=== NULLISH COALESCING ?? ===");

// Example 1 — null fallback
const username1 = null;
console.log(`1. username1 ?? "Guest"        : ${username1 ?? "Guest"}`); // "Guest"

// Example 2 — undefined fallback
const city2 = undefined;
console.log(`2. city2 ?? "Unknown"          : ${city2 ?? "Unknown"}`); // "Unknown"

// Example 3 — 0 is kept (|| would wrongly fall back)
const count3 = 0;
console.log(`3. count3 ?? 10  (??)          : ${count3 ?? 10}`);  // 0   ✅
console.log(`   count3 || 10  (||)          : ${count3 || 10}`);  // 10  ❌

// Example 4 — "" and false are kept
const text4 = "";
const flag4 = false;
console.log(`4. text4 ?? "default"          : "${text4 ?? "default"}"`); // ""
console.log(`   flag4 ?? true               : ${flag4 ?? true}`);        // false

// Example 5 — ?. + ?? together (the React Native pattern)
const apiData5 = {
  user: { name: "Asha", preferences: null },
};
console.log(`5. theme                       : ${apiData5?.user?.preferences?.theme ?? "light"}`);   // "light"
console.log(`   fontSize                    : ${apiData5?.user?.preferences?.fontSize ?? 14}`);     // 14
console.log(`   userName                    : ${apiData5?.user?.name ?? "Guest"}`);                // "Asha"
console.log(`   missing deep value          : ${apiData5?.settings?.notifications?.enabled ?? false}`); // false

// ---------- 5. HELPERS FROM helpers.js ----------

console.log("\n=== HELPERS ===");
console.log(`safeGet(apiData5, "user.name")          : ${safeGet(apiData5, "user.name", "N/A")}`);            // "Asha"
console.log(`safeGet(apiData5, "user.preferences.theme", "light") : ${safeGet(apiData5, "user.preferences.theme", "light")}`); // "light"
console.log(`withDefault(0, 10)                      : ${withDefault(0, 10)}`);     // 0
console.log(`withDefault(null, 10)                   : ${withDefault(null, 10)}`);  // 10
console.log(`withDefault("", "fallback")             : "${withDefault("", "fallback")}"`); // ""

// ---------- 6. ASYNC IMPORT DEMO ----------

console.log("\n=== ASYNC HELPER ===");
const waited = await wait(300, "done waiting");
console.log(`wait(300) result: "${waited}"`);