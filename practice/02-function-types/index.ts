// Task 2: function-types (Easy)
// Add types to the parameters and the result of functions.
//
// - Every parameter needs a type: a and b are numbers, name is a string, age is a number.
// - Add the type of the result after the brackets, for example: function add(a: number, b: number): number
// - One call at the bottom is a bug: it sends a text where a number is needed. Fix the call so that it prints 15.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 5
// Hello, Ana
// true
// 15

function add(a: number, b: number): number {
  return a + b;
}

function greet(name: string): string {
  return "Hello, " + name;
}

function isAdult(age: number): boolean {
  return age >= 18;
}

console.log(add(2, 3));
console.log(greet("Ana"));
console.log(isAdult(20));
console.log(add(10, 5));
