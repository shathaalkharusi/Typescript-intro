// The instructions of this task are in types.ts. Do not change this file.

import { formatPrice } from "./shop.ts";
import type { Product } from "./types.ts";

const book: Product = { id: 1, name: "Book", price: 10 };
const pen: Product = { id: 2, name: "Pen", price: 2 };

console.log(formatPrice(book, "OMR"));
console.log(formatPrice(pen, "USD"));
