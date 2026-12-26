// Task 3: type-alias-record (Easy)
// A type alias gives a short name to a type. Record describes an object with text keys.
//
// - Write three types above the data: Id is a number, Point is an object with x and y (numbers), Labels is Record<string, string>.
// - Use the word type: type Id = number;
// - Do not change the code under the types.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 1: Draft
// 2: Published
// 5

// Write the types Id, Point and Labels here.
type Labels = Record<string, string>; //{string: string}
type Point = {x: number; y: number;}
type Id = number;

const labels: Labels = { draft: "Draft", published: "Published" };
const start: Point = { x: 1, y: 2 };
const end: Point = { x: 4, y: 6 };

function labelOf(id: Id, status: string): string {
  return id + ": " + labels[status];
}

function distance(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

console.log(labelOf(1, "draft"));
console.log(labelOf(2, "published"));
console.log(distance(start, end));
