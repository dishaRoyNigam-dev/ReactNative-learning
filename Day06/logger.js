
// logger.js

// Default export
export default function log(message) {
  console.log(`[LOG] ${message}`);
}

// Named export
export const VERSION = "1.0.0";

// Named re-export of the default function
export { log };
