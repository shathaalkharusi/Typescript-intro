// Task 5: types-file (Medium)
// Put types in a separate file and import them. This is how real projects look.
//
// - index.ts and shop.ts are ready. They import Product and Currency from ./types.ts. Do not change them.
// - Write types.ts. Export the interface Product (id number, name text, price number) and the type Currency ("OMR" or "USD").
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Book: 10 OMR
// Pen: 2 USD

// Write and export the types here.
export interface Product {
  id: number;
  name: string;
  price: number;
}

export type Currency = "OMR" | "USD";