// Task 9: dom-types (Medium)
// The page elements can be null and they have different types. Fix the red lines.
//
// - This code is for a page, so you only check the types here. Check: npx tsc --noEmit (no output means no errors).
// - getElementById and querySelector can return null. Check for null with an if before you use the element.
// - nameInput is an input: tell TypeScript with as HTMLInputElement (or querySelector<HTMLInputElement>). saveButton is a button.
// - Do not use any. Do not use the sign ! to silence the error.
//
// Expected result:
// npx tsc --noEmit prints nothing

const nameInput = document.getElementById("name") as HTMLInputElement;
const saveButton = document.querySelector<HTMLButtonElement>("#save");
const list = document.getElementById("list");

function save(): void {
  if (!nameInput || !list) {
    return;
  }
  const name = nameInput.value.trim();
  const item = document.createElement("li");

  item.textContent = name;
  list.append(item);

 if(saveButton){
  saveButton.disabled = true;
 }
}


saveButton?.addEventListener("click", save) ;
