// Task 4: interface-post (Medium)
// Describe the shape of an object with an interface.
//
// - Write the interface Post above the data. A post has: id (number), author (text), title (text), text (text), createdAt (text), updatedAt (text).
// - The second post has the field likes. The first one does not have it. Make likes optional with a question mark.
// - Do not change the code under the interface.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Hello by Ana
// News by Max
// 3

// Write the interface Post here.
interface Post {
    
      id: number;
      author: string;
      title: string;
      text: string;
      createdAt: string;
      updatedAt: string;
      likes?: number;
    }
const posts: Post[] = [
  { id: 1, author: "Ana", title: "Hello", text: "First post", createdAt: "2026-12-20", updatedAt: "2026-12-20" },
  { id: 2, author: "Max", title: "News", text: "Second post", createdAt: "2026-12-21", updatedAt: "2026-12-22", likes: 3 },
];

function describe(post: Post): string {
  return post.title + " by " + post.author;
}

function countLikes(list: Post[]): number {
  return list.reduce((sum, post) => sum + (post.likes ?? 0), 0);
}

posts.forEach((post) => console.log(describe(post)));
console.log(countLikes(posts));
