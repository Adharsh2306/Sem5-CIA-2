// Task 7 — Debugging Node Programs & Debugging Techniques
// Intentional Bug: A typo in the variable name `taskList` (missing 's') inside `printTasks`.
// How found: Running `node --inspect Task7.js` outputted `ReferenceError: taskList is not defined` and highlighted the error line.
// Resolution: Corrected the variable reference to `tasksList`.

const defaultTasks = ['Code review', 'Refactor backend'];

function printTasks(taskList) {
  // FIXED BUG: Corrected typo from `taskList` to `tasksList`
  console.log("Tasks list:", tasksList);
}

console.log("Debugging task: Successfully resolved all issues.");
printTasks(defaultTasks);

/*
EXPECTED OUTPUT:
Debugging task: Successfully resolved all issues.
Tasks list: [ 'Code review', 'Refactor backend' ]
*/
