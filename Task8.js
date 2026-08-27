const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'tasks.txt');

// 1. Function implementing error-first callback
function saveTaskCallback(task, callback) {
  fs.appendFile(filePath, task + '\n', (err) => {
    if (err) {
      return callback(err);
    }
    callback(null, "Success: Task successfully appended to tasks.txt!");
  });
}

// 2. Call saveTaskCallback and log success or failure inside the callback
saveTaskCallback("Task 4: Practice asynchronous patterns", (err, result) => {
  if (err) {
    console.error("Failure: Failed to save task:", err.message);
    return;
  }
  console.log(result);
});

/*
EXPECTED OUTPUT:
Success: Task successfully appended to tasks.txt!
*/

