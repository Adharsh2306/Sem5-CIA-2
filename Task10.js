const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'tasks.txt');

// 1. Rewrite callback-based saving as a Promise-based function
function saveTaskPromise(task) {
  return fs.promises.appendFile(filePath, task + '\n')
    .then(() => {
      return "Success: Task successfully appended to tasks.txt!";
    });
}

// 2. Consume the promise using .then() and .catch()
saveTaskPromise("Task 5: Explore JS Promises and microtasks")
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.error("Failure: Failed to save task via Promise:", err.message);
  });

/*
EXPECTED OUTPUT:
Success: Task successfully appended to tasks.txt!
*/

