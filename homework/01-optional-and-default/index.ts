// Task 1: optional-and-default (Easy)
// Some parameters can be skipped. Show this in the types.
//
// - greet may be called with one or two arguments. Make title optional with a question mark: title?: string.
// - repeat should work with one argument too. Give times the default value 2.
// - Do not change the calls at the bottom.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Ana
// Dr. Ana
// haha
// hahaha

function greet(name: string, title?: string): string {
  return title ? title + " " + name : name;
}

function repeat(text: string, times: number = 2): string {
  return text.repeat(times);
}

console.log(greet("Ana"));
console.log(greet("Ana", "Dr."));
console.log(repeat("ha"));
console.log(repeat("ha", 3));
