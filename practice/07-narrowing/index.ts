// Task 7: narrowing (Medium)
// TypeScript does not let you use a value before you check its type.
//
// - describeId gets a text or a number. A text has toUpperCase(), a number has toFixed(0). Use typeof to check which one it is.
// - findTitle can return undefined. In printTitle, check the result before you call toUpperCase(). If there is no title, print "No title".
// - Do not use any. Do not use the sign ! to silence the error.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// ID:A7
// ID:7
// NEWS
// No title

function describeId(id: string | number): string {
 if (typeof id === "string") {
    return "ID:" + id.toUpperCase();
  }  
    return "ID:" + id.toFixed(0);
  }


function findTitle(titles: string[], index: number): string | undefined {
  return titles[index];
}

function printTitle(titles: string[], index: number): void {
  const title = findTitle(titles, index);
  
  if (title !== undefined) {
    console.log(title.toUpperCase());
  } else {
    console.log("No title");
  }
}

console.log(describeId("a7"));
console.log(describeId(7));
printTitle(["Hello", "News"], 1);
printTitle([], 0);
