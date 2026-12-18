// ==================================================
// Day 4 — reduce, find, some, every, sort
// Author: <your name>
// ==================================================

// ---------- 1. CORE TASK A: reduce → SUM ----------

const numbers = [5, 10, 15, 20, 25, 30];

const total = numbers.reduce((acc, n) => acc + n, 0);

// Bonus: product, max, and average via reduce
const product = numbers.reduce((acc, n) => acc * n, 1);
const max = numbers.reduce((acc, n) => (n > acc ? n : acc), numbers[0]);
const average = numbers.reduce((acc, n) => acc + n, 0) / numbers.length;

// ---------- 2. CORE TASK B: reduce → GROUP BY PROPERTY ----------

const employees = [
  { id: 1, name: "Asha", department: "Engineering", salary: 90000, active: true },
  { id: 2, name: "Ravi", department: "Design", salary: 70000, active: true },
  { id: 3, name: "Meera", department: "Engineering", salary: 95000, active: false },
  { id: 4, name: "Karan", department: "Design", salary: 72000, active: true },
  { id: 5, name: "Priya", department: "Marketing", salary: 60000, active: false },
  { id: 6, name: "Vikram", department: "Engineering", salary: 85000, active: true },
];

// Group employees by department (bucket = array of employees)
const groupedByDept = employees.reduce((acc, emp) => {
  const key = emp.department;
  if (!acc[key]) {
    acc[key] = [];
  }
  acc[key].push(emp);
  return acc;
}, {});

// Bonus grouping 1: total salary per department
const salaryByDept = employees.reduce((acc, emp) => {
  acc[emp.department] = (acc[emp.department] || 0) + emp.salary;
  return acc;
}, {});

// Bonus grouping 2: count per department
const countByDept = employees.reduce((acc, emp) => {
  acc[emp.department] = (acc[emp.department] || 0) + 1;
  return acc;
}, {});

// Bonus: reusable groupBy helper
function groupBy(array, keyFn) {
  return array.reduce((acc, item) => {
    const key = keyFn(item);
    (acc[key] ??= []).push(item);
    return acc;
  }, {});
}
const groupedByActive = groupBy(employees, (e) => (e.active ? "active" : "inactive"));

// ---------- 3. find / findIndex ----------

const findById = employees.find((e) => e.id === 3);
const findMissing = employees.find((e) => e.id === 99);        // undefined
const findIndexById = employees.findIndex((e) => e.id === 3);  // 2
const findIndexMissing = employees.findIndex((e) => e.id === 99); // -1
const firstHighEarner = employees.find((e) => e.salary > 90000);

// ---------- 4. some / every ----------

const hasInactive = employees.some((e) => !e.active);           // true
const allActive = employees.every((e) => e.active);             // false
const allEarnAbove50k = employees.every((e) => e.salary > 50000); // true
const anyInMarketing = employees.some((e) => e.department === "Marketing"); // true

// ---------- 5. sort ----------

// Sort numbers ascending / descending (using spread to avoid mutation)
const numbersCopy = [...numbers];
const ascending = [...numbers].sort((a, b) => a - b);
const descending = [...numbers].sort((a, b) => b - a);

// Sort employees by salary descending (copy first!)
const bySalaryDesc = [...employees].sort((a, b) => b.salary - a.salary);

// Sort by name alphabetically
const byName = [...employees].sort((a, b) => a.name.localeCompare(b.name));

// Multi-key: department, then salary descending
const byDeptThenSalary = [...employees].sort((a, b) => {
  if (a.department !== b.department) {
    return a.department.localeCompare(b.department);
  }
  return b.salary - a.salary;
});

// Mutation demo
const mutateDemo = [3, 1, 2];
const mutated = mutateDemo.sort((a, b) => a - b);
const mutationHappened = mutateDemo === mutated; // true

// ---------- 6. OUTPUT ----------

console.log("=== CORE TASK A: reduce → sum ===");
console.log("numbers        :", numbers);
console.log("sum            :", total);
console.log("product        :", product);
console.log("max            :", max);
console.log("average        :", average);

console.log("\n=== CORE TASK B: reduce → group by ===");
console.log("Grouped by department:");
for (const [dept, list] of Object.entries(groupedByDept)) {
  console.log(`  ${dept}: ${list.map((e) => e.name).join(", ")}`);
}
console.log("Salary per dept :", salaryByDept);
console.log("Count per dept  :", countByDept);
console.log("Grouped by active:", Object.keys(groupedByActive), "| active:", groupedByActive.active.map((e) => e.name));

console.log("\n=== find / findIndex ===");
console.log("find id=3       :", findById?.name);
console.log("find id=99      :", findMissing);
console.log("findIndex id=3  :", findIndexById);
console.log("findIndex id=99 :", findIndexMissing);
console.log("first > 90000   :", firstHighEarner?.name);

console.log("\n=== some / every ===");
console.log("hasInactive     :", hasInactive);
console.log("allActive       :", allActive);
console.log("allEarnAbove50k :", allEarnAbove50k);
console.log("anyInMarketing  :", anyInMarketing);

console.log("\n=== sort ===");
console.log("ascending       :", ascending);
console.log("descending      :", descending);
console.log("numbers unchanged?", JSON.stringify(numbers) === JSON.stringify([5, 10, 15, 20, 25, 30]));
console.log("bySalaryDesc    :", bySalaryDesc.map((e) => `${e.name}:${e.salary}`));
console.log("byName          :", byName.map((e) => e.name));
console.log("byDeptThenSalary:", byDeptThenSalary.map((e) => `${e.department}/${e.name}:${e.salary}`));
console.log("sort mutated?   :", mutationHappened);