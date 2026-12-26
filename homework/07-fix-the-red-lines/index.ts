// Task 7: fix-the-red-lines (Medium)
// A shop file full of mistakes. Find every red line and fix it.
//
// - Run npx tsc --noEmit. Read every error. There are about nine.
// - The mistakes are: wrong values, a wrong field name, a function that can return undefined, a field that can be missing, a variable with the wrong type, a typo in a method name and a value that is not allowed.
// - Do not change the interface Product or the type Currency. Do not use any, the sign ! or as.
// - Do not delete products or calls. The currency EUR is not allowed: use "OMR".
// - When there is no product or no tags, print the default value that you see in the expected result.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 12 OMR
// 0
// 2
// 44
// PEN
// not found

interface Product {
  id: number;
  name: string;
  price: number;
  tags?: string[];
}

type Currency = "OMR" | "USD";

const products: Product[] = [
  { id: 1, name: "Book", price: 12 },
  { id: 2, name: "Pen", price: 2, tags: ["office", "school"] },
  { id: 3, name: "Bag", price: 30 },
];

function priceText(product: Product, currency: Currency): string {
  return product.price + " " + currency;
}

function findProduct(id: number): Product | undefined {
  return products.find((product) => product.id === id);
}

function tagCount(product: Product): number {
  return product.tags?.length ?? 0;
}

function total(items: Product[]): number {
  let sum = 0;

  for (const item of items) {
    sum += item.price;
  }

  return sum;
}

const book = findProduct(1);

console.log(book ? priceText(book, "OMR") : "not found");
console.log(tagCount(products[0]));
console.log(tagCount(products[1]));
console.log(total(products));
console.log(findProduct(2)?.name.toUpperCase() ?? "not found");
console.log(findProduct(7)?.name ?? "not found");
