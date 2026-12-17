// ==================================================
// Day 1 — JavaScript Fundamentals
// Author: <your name>
// ==================================================

// ---------- 1. VARIABLE DECLARATIONS (10) ----------

// 1. const string
const firstName = "Asha";

// 2. const number
const age = 25;

// 3. const boolean
const isLearning = true;

// 4. const array (const binding, mutable contents)
const skills = ["JavaScript", "React", "TypeScript"];

// 5. const object
const profile = {
  city: "Bengaluru",
  country: "India",
  goal: "React Native Developer",
};

// 6. const number — used in arithmetic
const weeklyHours = 12;

// 7. let — value will be reassigned
let currentLevel = "beginner";

// 8. let — reassigned in a calculation
let completedDays = 0;

// 9. const — computed from other variables
const monthsToFinish = Math.ceil(26 / 4); // 26 weeks ≈ 6.5 months

// 10. var — legacy declaration, shown only for comparison
var legacyCounter = 1;

// ---------- 2. REASSIGNMENT DEMO ----------

currentLevel = "beginner → intermediate";
completedDays = completedDays + 1;
legacyCounter = 2;

// ---------- 3. OPERATORS DEMO ----------

const nextYearAge = age + 1;
const isAdult = age >= 18;
const skillCount = skills.length;
const totalHours = weeklyHours * monthsToFinish * 4;

// Equality comparison — strict vs loose
const looseCheck = 5 == "5";   // true  (type coercion — avoid)
const strictCheck = 5 === "5"; // false (no coercion — use this)

// Nullish coalescing + optional chaining
const nickname = null;
const displayName = nickname ?? firstName;

const user = { profile: { city: "Bengaluru" } };
const userCity = user?.profile?.city;
const userZip = user?.address?.zip; // undefined, no crash

// Ternary
const levelLabel = isLearning ? "In progress" : "Not started";

// ---------- 4. TEMPLATE-LITERAL STRINGS (5) ----------

// 1. Basic interpolation
console.log(`Hello, my name is ${firstName} and I am ${age} years old.`);

// 2. Expression inside ${}
console.log(`Next year I will turn ${nextYearAge}. Am I an adult? ${isAdult}.`);

// 3. Multiple variables in one sentence
console.log(
  `I live in ${profile.city}, ${profile.country}, and my goal is to become a ${profile.goal}.`
);

// 4. Array + method call inside ${}
console.log(
  `I know ${skillCount} skills so far: ${skills.join(", ")}.`
);

// 5. Multi-line template literal
console.log(`--- My 6-Month Plan ---
Weekly study hours : ${weeklyHours}
Months to finish   : ${monthsToFinish}
Total study hours  : ${totalHours}
Current level      : ${currentLevel}
Display name       : ${displayName}
User city          : ${userCity}
User zip (safe)    : ${userZip}
Status             : ${levelLabel}
Loose 5 == "5"     : ${looseCheck}
Strict 5 === "5"   : ${strictCheck}
-----------------------`);