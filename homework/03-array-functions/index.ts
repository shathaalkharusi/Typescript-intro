// Task 3: array-functions (Medium)
// Write functions that get and return arrays of posts.
//
// - The interface Post is ready. Write three functions with types for the parameters and the result.
// - getTitles(posts) returns an array of the titles.
// - findByAuthor(posts, author) returns only the posts of this author.
// - newest(posts) returns the post with the biggest createdAt (the dates are texts like "2026-12-21": a bigger text is a later date). If the array is empty, it returns undefined.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Hello, News, Update
// 2
// Update
// none

interface Post {
  id: number;
  author: string;
  title: string;
  createdAt: string;
}

const posts: Post[] = [
  { id: 1, author: "Ana", title: "Hello", createdAt: "2026-12-20" },
  { id: 2, author: "Max", title: "News", createdAt: "2026-12-21" },
  { id: 3, author: "Ana", title: "Update", createdAt: "2026-12-22" },
];

// your code

console.log(getTitles(posts).join(", "));
console.log(findByAuthor(posts, "Ana").length);
console.log(newest(posts)?.title);
console.log(newest([])?.title ?? "none");
