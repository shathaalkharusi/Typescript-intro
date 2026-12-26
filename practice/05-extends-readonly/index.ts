// Task 5: extends-readonly (Medium)
// An interface can extend another one. A readonly field cannot be changed.
//
// - Write the interface Admin. It extends User and adds the field permissions: string[]. Use: interface Admin extends User { ... }
// - The function rename shows a red line: the field id is readonly. Remove the line that changes the id.
// - Do not change the calls at the bottom.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Anna 1 delete+edit

interface User {
  readonly id: number;
  name: string;
}

// Write the interface Admin here.


interface Admin extends User {
  permissions: string[];
}

function rename(user: User, name: string): void {
  user.name = name;
}

function describe(admin: Admin): string {
  return admin.name + " " + admin.id + " " + admin.permissions.join("+");
}

const admin: Admin = { 
  id: 1,
  name: "Ana",
  permissions: ["delete", "edit"] 
};

rename(admin, "Anna");
console.log(describe(admin));
