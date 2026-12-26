// Task 1: basic-types (Easy)
// TypeScript shows a red line when a value does not fit its type. Fix every red line.
//
// - Open index.ts. Some lines are red: the value does not match the type after the colon.
// - Do not change the types. Change the values: age is 25, isAdmin is false, scores are 10, 20, 30 and city is "Berlin".
// - Check: npx tsc --noEmit (no output means no errors). Run: npx tsx index.ts
//
// Expected result:
// Ana 25 false 3 Berlin

let username: string = "Ana";
let age: number = 25;
let isAdmin: boolean = false;
let scores: number[] = [10, 20, 30];
let city: string = "Berlin";

console.log(username, age, isAdmin, scores.length, city);
