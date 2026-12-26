// Task 6: union-literal (Medium)
// Use a union of texts to allow only some values.
//
// - Write the type SortOrder. It allows only two texts: "newest" and "oldest". Use the sign | between them.
// - After you add the type, the last call shows a red line: it has a typo. Fix the typo.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 2,1,3
// 3,1,2
// 2,1,3

interface Item {
  id: number;
  created: number;
}

const items: Item[] = [
  { id: 1, created: 5 },
  { id: 2, created: 9 },
  { id: 3, created: 1 },
];

// Write the type SortOrder here.
type SortOrder = "newest" | "oldest"; 

function sortItems(list: Item[], order: SortOrder): Item[] {
  const sorted = [...list].sort((a, b) => a.created - b.created);
  return order === "newest" ? sorted.reverse() : sorted;
}

function ids(list: Item[]): string {
  return list.map((item) => item.id).join(",");
}

console.log(ids(sortItems(items, "newest")));
console.log(ids(sortItems(items, "oldest")));
console.log(ids(sortItems(items, "newest")));
