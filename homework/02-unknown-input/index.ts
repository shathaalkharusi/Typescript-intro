// Task 2: unknown-input (Medium)
// Data from outside is unknown. Check it before you use it.
//
// - Write the body of readAge(value: unknown): number.
// - If value is a number, return it. If value is a text with only digits, return it as a number (use Number(value)). In all other cases return -1.
// - Use typeof to check the type. Do not use any. Do not change the calls at the bottom.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 25
// 30
// -1
// -1
// -1

function readAge(value: unknown): number {
  // your code
   if (typeof value === "number") {
    return value;
  }

  if (typeof value === "string" && /^\d+$/.test(value)) {
    return Number(value);
  }

  return -1;
}


console.log(readAge(25));
console.log(readAge("30"));
console.log(readAge("abc"));
console.log(readAge(null));
console.log(readAge({}));
