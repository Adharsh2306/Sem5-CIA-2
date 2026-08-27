// Reference Doc Page: https://nodejs.org/api/fs.html#fsreadfilepath-options-callback
// Method name used from 'fs' module: fs.readFile

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'tasks.txt');

// Adapted example from Node.js official docs to read tasks.txt asynchronously
fs.readFile(filePath, 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data.trim());
});

/*
EXPECTED OUTPUT:
Task 1: Complete Node.js Setup
Task 2: Study Node.js Architecture
Task 3: Learn Event Loop and Libuv
Task 4: Practice asynchronous patterns
Task 5: Explore JS Promises and microtasks
Task 6: Practice async/await error handling
Task 7: Practice Node.js EventEmitters
Task 8: Finalize CIA-2 Exam Tasks
*/
