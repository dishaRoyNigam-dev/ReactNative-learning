// ==================================================
// Day 5 — Promises, async/await, try/catch
// Author: <your name>
// ==================================================

// ---------- HELPERS: fake async operations ----------

function wait(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

function waitAndFail(ms, message) {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error(message)), ms);
  });
}

// A more realistic fake API call
function fakeFetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: `User ${id}`, email: `user${id}@example.com` });
      } else {
        reject(new Error(`Invalid user id: ${id}`));
      }
    }, 800);
  });
}

// ---------- 1. CORE TASK: async function that waits 1 second ----------

async function waitOneSecond(value) {
  console.log(`  [waitOneSecond] starting, will wait 1000ms for "${value}"...`);
  const result = await wait(1000, value);
  console.log(`  [waitOneSecond] done: "${result}"`);
  return result;
}

// ---------- 2. CALL IT WITH await INSIDE try/catch/finally ----------

async function coreTask() {
  console.log("=== CORE TASK: async function + await ===");
  try {
    const value = await waitOneSecond("Hello after 1 second");
    console.log(`  ✅ await returned: "${value}"`);
  } catch (error) {
    console.error(`  ❌ caught: ${error.message}`);
  } finally {
    console.log("  finally: coreTask cleanup ran");
  }
}

// ---------- 3. DEMO: rejection caught with try/catch ----------

async function errorDemo() {
  console.log("\n=== ERROR HANDLING: rejection caught ===");
  try {
    const user = await fakeFetchUser(0); // id 0 → rejects
    console.log("  never reached:", user);
  } catch (error) {
    console.log(`  ✅ caught error: ${error.message}`);
  } finally {
    console.log("  finally: errorDemo cleanup ran");
  }
}

// ---------- 4. DEMO: success path ----------

async function successDemo() {
  console.log("\n=== SUCCESS PATH: fakeFetchUser(1) ===");
  try {
    const user = await fakeFetchUser(1);
    console.log(`  ✅ got user: ${user.name} <${user.email}>`);
  } catch (error) {
    console.log(`  ❌ error: ${error.message}`);
  }
}

// ---------- 5. DEMO: .then / .catch / .finally (Promise style) ----------

function promiseStyleDemo() {
  console.log("\n=== PROMISE STYLE: .then / .catch / .finally ===");
  return wait(300, "promise value")
    .then((value) => {
      console.log(`  .then got: "${value}"`);
      return value.toUpperCase();
    })
    .then((upper) => {
      console.log(`  chained .then got: "${upper}"`);
    })
    .catch((error) => {
      console.log(`  .catch: ${error.message}`);
    })
    .finally(() => {
      console.log("  .finally ran");
    });
}

// ---------- 6. DEMO: Promise.all (parallel) ----------

async function parallelDemo() {
  console.log("\n=== Promise.all: 3 requests in parallel ===");
  const start = Date.now();

  const [a, b, c] = await Promise.all([
    wait(1000, "A"),
    wait(1000, "B"),
    wait(1000, "C"),
  ]);

  const elapsed = Date.now() - start;
  console.log(`  results: [${a}, ${b}, ${c}]`);
  console.log(`  elapsed: ~${elapsed}ms (should be ~1000ms, not ~3000ms)`);
}

// ---------- 7. DEMO: Promise.allSettled (partial results) ----------

async function allSettledDemo() {
  console.log("\n=== Promise.allSettled: mixed success/failure ===");
  const results = await Promise.allSettled([
    fakeFetchUser(1),
    fakeFetchUser(0),   // rejects
    fakeFetchUser(2),
  ]);

  results.forEach((r, i) => {
    if (r.status === "fulfilled") {
      console.log(`  [${i}] ✅ ${r.value.name}`);
    } else {
      console.log(`  [${i}] ❌ ${r.reason.message}`);
    }
  });
}

// ---------- 8. DEMO: Promise.race (timeout wrapper) ----------

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms)
    ),
  ]);
}

async function raceDemo() {
  console.log("\n=== Promise.race: timeout wrapper ===");

  // Fast enough → resolves
  try {
    const value = await withTimeout(wait(300, "fast data"), 1000);
    console.log(`  ✅ got: "${value}"`);
  } catch (error) {
    console.log(`  ❌ ${error.message}`);
  }

  // Too slow → times out
  try {
    const value = await withTimeout(wait(2000, "slow data"), 500);
    console.log(`  ✅ got: "${value}"`);
  } catch (error) {
    console.log(`  ❌ ${error.message}`);
  }
}

// ---------- 9. DEMO: sequential vs parallel timing ----------

async function sequentialVsParallel() {
  console.log("\n=== SEQUENTIAL vs PARALLEL TIMING ===");

  const s1 = Date.now();
  await wait(400, "A");
  await wait(400, "B");
  await wait(400, "C");
  console.log(`  sequential: ~${Date.now() - s1}ms (≈1200ms expected)`);

  const s2 = Date.now();
  await Promise.all([wait(400, "A"), wait(400, "B"), wait(400, "C")]);
  console.log(`  parallel  : ~${Date.now() - s2}ms (≈400ms expected)`);
}

// ---------- 10. RUN EVERYTHING IN ORDER ----------

async function main() {
  await coreTask();
  await errorDemo();
  await successDemo();
  await promiseStyleDemo();
  await parallelDemo();
  await allSettledDemo();
  await raceDemo();
  await sequentialVsParallel();

  console.log("\n=== ALL DEMOS COMPLETE ===");
}

main().catch((error) => {
  console.error("Unhandled error in main:", error);
});

console.log("(main() started — this line runs before any await completes)");