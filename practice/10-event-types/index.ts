// Task 10: event-types (Medium)
// Event handlers get an event object. TypeScript needs to know which one.
//
// - This code is for a page, so you only check the types here. Check: npx tsc --noEmit (no output means no errors).
// - The form is an HTMLFormElement, the title field is an HTMLInputElement. Use querySelector<HTMLFormElement>("#post-form") and the same idea for the input.
// - handleSubmit gets a SubmitEvent. Give the parameter this type.
// - In the input handler, event.target is not an input for TypeScript. Say it with as HTMLInputElement.
// - The elements can be null. Check them with if, or use ?. Do not use any. Do not use the sign !.
//
// Expected result:
// npx tsc --noEmit prints nothing

const form = document.querySelector<HTMLFormElement>("#post-form");
const titleInput = document.querySelector<HTMLInputElement>("#title");
const message = document.querySelector("#message");

function handleSubmit(event: SubmitEvent) {
  event.preventDefault();

 if(message){
   message.textContent = "Saved: " + titleInput?.value;
 }
  titleInput && (titleInput.value = "");
}

form?.addEventListener("submit", handleSubmit);

titleInput?.addEventListener("input", (event) => {
  console.log((event.target as HTMLInputElement).value);
});
