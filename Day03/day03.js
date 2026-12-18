// ==================================================
// Day 3 — Spread & Rest, map, filter
// Author: <your name>
// ==================================================

// ---------- 1. THE CORE TASK ----------

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// map: double every number
const doubled = numbers.map((n) => n * 2);

// filter: keep only even numbers (from the original)
const evens = numbers.filter((n) => n % 2 === 0);

// Chained: double, then keep evens (same as evens.map(n => n * 2))
const doubledEvens = numbers.map((n) => n * 2).filter((n) => n % 2 === 0);

// Chained the other way: keep evens, then double
const evensThenDoubled = numbers.filter((n) => n % 2 === 0).map((n) => n * 2);

// ---------- 2. SPREAD EXAMPLES (3) ----------

// Spread 1 — merge two arrays
const arrA = [1, 2, 3];
const arrB = [4, 5, 6];
const mergedArrays = [...arrA, ...arrB];

// Spread 2 — copy an array (and prove the original is untouched)
const originalArr = [10, 20, 30];
const copiedArr = [...originalArr];
copiedArr.push(40);

// Spread 3 — merge objects + override a property
const user = { name: "Asha", age: 25, city: "Bengaluru" };
const role = { title: "Developer", level: "Junior" };
const mergedUser = { ...user, ...role, age: 26 }; // age overridden to 26

// ---------- 3. REST EXAMPLES (2) ----------

// Rest 1 — collect extra function arguments
function sumAll(...nums) {
  return nums.reduce((total, n) => total + n, 0);
}

// Rest 2 — collect remaining object properties
const { name, ...otherDetails } = user;

// Bonus rest 3 — array destructuring rest
const [firstNum, ...remainingNums] = numbers;

// ---------- 4. ARRAY OF OBJECTS (real-world practice) ----------

const products = [
  { id: 1, name: "Laptop", price: 50000, inStock: true },
  { id: 2, name: "Phone", price: 20000, inStock: false },
  { id: 3, name: "Headphones", price: 2000, inStock: true },
  { id: 4, name: "Keyboard", price: 1500, inStock: true },
  { id: 5, name: "Monitor", price: 12000, inStock: false },
];

// map: extract names
const productNames = products.map((p) => p.name);

// filter: in-stock items
const inStock = products.filter((p) => p.inStock);

// map: apply 10% discount to all prices (immutable update)
const discounted = products.map((p) => ({ ...p, price: p.price * 0.9 }));

// filter + map: names of affordable in-stock items
const affordableInStock = products
  .filter((p) => p.inStock && p.price < 10000)
  .map((p) => p.name);

// ---------- 5. OUTPUT ----------

console.log("=== CORE TASK: 10 NUMBERS ===");
console.log("Original       :", numbers);
console.log("Doubled (map)  :", doubled);
console.log("Evens (filter) :", evens);
console.log("Doubled evens  :", doubledEvens);
console.log("Evens → doubled:", evensThenDoubled);

console.log("\n=== SPREAD ===");
console.log("Merged arrays  :", mergedArrays);
console.log("Copied array   :", copiedArr, "| original:", originalArr);
console.log("Merged objects :", mergedUser);

console.log("\n=== REST ===");
console.log("sumAll(1,2,3,4):", sumAll(1, 2, 3, 4));
console.log("sumAll()       :", sumAll());
console.log("name           :", name);
console.log("otherDetails   :", otherDetails);
console.log("firstNum       :", firstNum);
console.log("remainingNums  :", remainingNums);

console.log("\n=== PRODUCTS ===");
console.log("Names          :", productNames);
console.log("In stock       :", inStock.map((p) => p.name));
console.log("10% off        :", discounted.map((p) => `${p.name}: ₹${p.price}`));
console.log("Affordable     :", affordableInStock);

console.log("\n=== IMMUTABILITY CHECK ===");
console.log("numbers unchanged?      ", numbers.length === 10 && numbers[0] === 1);
console.log("originalArr unchanged?  ", originalArr.length === 3);
console.log("user.age unchanged?     ", user.age === 25);
console.log("products[0].price intact?", products[0].price === 50000);