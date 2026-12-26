// Task 4: optional-fields (Medium)
// A field that may be missing needs a check. Use ?. and ??.
//
// - The user Max has no address. TypeScript shows a red line where the code reads address.city.
// - Fix it with optional chaining and a default value: u.address?.city ?? "unknown".
// - Do not change the interface or the data.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Ana: Muscat
// Max: unknown

interface User {
  name: string;
  address?: { city: string };
}

const users: User[] = [{ name: "Ana", address: { city: "Muscat" } }, { name: "Max" }];

users.forEach((u) => {
  console.log(u.name + ": " + (u.address?.city ?? "unknown"));
});
