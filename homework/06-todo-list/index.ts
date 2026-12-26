// Task 6: todo-list (Hard)
// Write three functions that change a list without changing the old list.
//
// - The types Priority and Todo are ready. Write the functions with types.
// - addTodo(todos, title, priority) returns a NEW array with one more todo at the end. The id is the old length plus 1. done is false.
// - toggleTodo(todos, id) returns a NEW array where the todo with this id has done changed to the opposite value. Use map and the spread syntax.
// - filterByPriority(todos, priority) returns the todos with this priority.
// - Do not change the code at the bottom. Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 1:true,2:false
// 1
// Learn TypeScript

type Priority = "low" | "medium" | "high";

interface Todo {
  id: number;
  title: string;
  done: boolean;
  priority: Priority;
}

// your code
function addTodo(
  todos: Todo[],
  title: string,
  priority: Priority
): Todo[] {
  const newTodo: Todo = {
    id: todos.length + 1,
    title: title,
    done: false,
    priority: priority,
  };

  return [...todos, newTodo];
}

function toggleTodo(todos: Todo[], id: number): Todo[] {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
}

function filterByPriority(
  todos: Todo[],
  priority: Priority
): Todo[] {
  return todos.filter((todo) => todo.priority === priority);
}

let todos: Todo[] = [];
todos = addTodo(todos, "Learn TypeScript", "high");
todos = addTodo(todos, "Buy milk", "low");
todos = toggleTodo(todos, 1);

console.log(todos.map((todo) => todo.id + ":" + todo.done).join(","));
console.log(filterByPriority(todos, "high").length);
console.log(todos[0].title);
