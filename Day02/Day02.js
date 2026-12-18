// ==================================================
// Day 2 — Arrow Functions, Default Parameters, Destructuring
// Author: <your name>
// ==================================================

// ---------- 1. ARROW FUNCTIONS (5) ----------

// 1. Explicit body with `return`
const multiply = (a, b) => {
  return a * b;
};

// 2. Implicit return (concise body)
const square = (n) => n * n;

// 3. Default parameters
const greet = (name = "Guest", greeting = "Hello") => `${greeting}, ${name}!`;

// 4. Returning an object literal (parentheses required)
const makeUser = (name, age) => ({ name, age });

// 5. Destructured parameters + defaults (React Native style)
const formatProfile = ({ name = "Anonymous", city = "Unknown", age = 0 } = {}) =>
  `${name} (${age}) from ${city}`;

// ---------- 2. DEFAULT PARAMETERS DEMO ----------

const makeRange = (start = 0, end = start + 10) => ({ start, end });

// ---------- 3. OBJECT DESTRUCTURING (3 WAYS) ----------

const user = {
  name: "Asha",
  age: 25,
  city: "Bengaluru",
  address: {
    pincode: "560001",
    geo: { lat: 12.97, lng: 77.59 },
  },
};

// Way 1 — basic destructuring
const { name, age, city } = user;

// Way 2 — renaming + default values
const { name: userName, age: userAge, country = "India" } = user;

// Way 3 — nested destructuring
const {
  address: {
    pincode,
    geo: { lat, lng },
  },
} = user;

// Way 4 (bonus) — destructuring in function parameters
const describeUser = ({ name = "Unknown", city = "Unknown" } = {}) =>
  `${name} lives in ${city}`;

// ---------- 4. ARRAY DESTRUCTURING (3 WAYS) ----------

const colors = ["red", "green", "blue", "yellow"];

// Way 1 — basic positional destructuring
const [firstColor, secondColor, thirdColor] = colors;

// Way 2 — skipping elements + defaults
const [primary, , tertiary, quaternary = "purple", fifth = "black"] = colors;

// Way 3 — rest pattern
const [head, ...tail] = colors;

// Way 4 (bonus) — swapping variables
let x = 1;
let y = 2;
[x, y] = [y, x];

// ---------- 5. OUTPUT ----------

console.log("=== ARROW FUNCTIONS ===");
console.log(`multiply(3, 4)            = ${multiply(3, 4)}`);
console.log(`square(5)                 = ${square(5)}`);
console.log(`greet()                   = ${greet()}`);
console.log(`greet("Asha")             = ${greet("Asha")}`);
console.log(`greet("Asha", "Hi")       = ${greet("Asha", "Hi")}`);
console.log(`makeUser("Asha", 25)      =`, makeUser("Asha", 25));
console.log(`formatProfile()           = ${formatProfile()}`);
console.log(`formatProfile({name:"Ravi", age:30, city:"Mumbai"}) = ${formatProfile({ name: "Ravi", age: 30, city: "Mumbai" })}`);

console.log("\n=== DEFAULT PARAMETERS ===");
console.log(`makeRange()               =`, makeRange());
console.log(`makeRange(5)              =`, makeRange(5));
console.log(`makeRange(5, 20)          =`, makeRange(5, 20));

console.log("\n=== OBJECT DESTRUCTURING ===");
console.log(`Way 1 (basic)             = ${name}, ${age}, ${city}`);
console.log(`Way 2 (rename + default)  = ${userName}, ${userAge}, ${country}`);
console.log(`Way 3 (nested)            = pincode ${pincode}, lat ${lat}, lng ${lng}`);
console.log(`Way 4 (function param)    = ${describeUser(user)}`);
console.log(`Way 4 (empty call)        = ${describeUser()}`);

console.log("\n=== ARRAY DESTRUCTURING ===");
console.log(`Way 1 (basic)             = ${firstColor}, ${secondColor}, ${thirdColor}`);
console.log(`Way 2 (skip + defaults)   = primary=${primary}, tertiary=${tertiary}, quaternary=${quaternary}, fifth=${fifth}`);
console.log(`Way 3 (rest)              = head=${head}, tail=[${tail.join(", ")}]`);
console.log(`Way 4 (swap)              = x=${x}, y=${y}`);

console.log("\n=== TYPES ===");
console.log(typeof multiply, typeof greet, typeof makeUser);