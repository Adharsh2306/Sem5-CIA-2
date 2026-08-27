const fs = require('fs');
const path = require('path');

// Resolve path to tasks.txt
let filePath = path.join(__dirname, 'tasks.txt');

// Promise-based function from Task 10, using the dynamic filePath variable
function saveTaskPromise(task) {
  return fs.promises.appendFile(filePath, task + '\n')
    .then(() => {
      return "Success: Task successfully appended to tasks.txt!";
    });
}

// 1. Write an async function saveTaskAsync(task) that awaits saveTaskPromise(task) inside a try/catch block
async function saveTaskAsync(task) {
  try {
    const result = await saveTaskPromise(task);
    console.log(result);
  } catch (err) {
    console.error("Caught expected error:", err.message);
  }
}

// Run the demonstrations
async function run() {
  // Demonstration A: Normal successful write
  console.log("[Async/Await Demo] Starting normal save...");
  await saveTaskAsync("Task 6: Practice async/await error handling");

  // Demonstration B: Firing the catch block by temporarily pointing the file path to a non-existent folder
  console.log("[Async/Await Demo] Starting invalid path error demonstration...");
  filePath = path.join(__dirname, 'nonexistent-folder', 'tasks.txt');
  await saveTaskAsync("This should fail");
}

run();

/*
EXPECTED OUTPUT:
[Async/Await Demo] Starting normal save...
Success: Task successfully appended to tasks.txt!
[Async/Await Demo] Starting invalid path error demonstration...
Caught expected error: ENOENT: no such file or directory, open 'c:\Users\joelj\OneDrive\Desktop\LT_Backend\MSE\nonexistent-folder\tasks.txt'
*/
