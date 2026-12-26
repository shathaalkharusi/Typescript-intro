// Task 8: find-undefined (Medium)
// The method find returns the item or undefined. TypeScript makes you handle both.
//
// - titleOf(id) must return the title of the post. If there is no post with this id, return "Not found".
// - likesOf(id) must return the likes of the post. If there is no post, or the post has no likes, return 0.
// - Use ?. and ??. Do not use any. Do not use the sign ! to silence the error.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Hello
// Not found
// 3
// 0
// 0

interface Post {
  id: number;
  title: string;
  likes?: number;
}

const posts: Post[] = [
  { id: 1, title: "Hello", likes: 3 },
  { id: 2, title: "News" },
];

function titleOf(id: number): string {
  const post = posts.find((item) => item.id === id);

  return post?.title || "Not found";
}

function likesOf(id: number): number {
  const post = posts.find((item) => item.id === id);

  return post?.likes?? 0;
}

console.log(titleOf(1));
console.log(titleOf(9));
console.log(likesOf(1));
console.log(likesOf(2));
console.log(likesOf(9));
