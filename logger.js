/*
=========================================================
Node.js Architecture & Debugging (Task 7)
=========================================================
- Intentional Bug Introduced:
  A typo in the file path variable: `filepath` instead of `filePath` inside `fs.readFile()`.
  
- How the Bug was Located:
  Run the file using `node --inspect logger.js` (or VS Code Debugger).
  The debugger captured a `ReferenceError: filepath is not defined` on the file-read line.
  
- Resolution:
  Corrected the variable reference from `filepath` to `filePath`.
=========================================================
*/

const fs = require('fs');
const path = require('path');

const getTimestamp = () => new Date().toISOString();

const logTask = (msg) => {
  console.log(`[${getTimestamp()}] Task Logged: ${msg}`);
};

const filePath = path.join(__dirname, 'tasks.txt');

logTask("Task Logger Started");
logTask("Starting file read...");

// FIXED BUG: Corrected 'filepath' typo to 'filePath' after identifying it with node --inspect
fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
        console.error("Error reading file:", err);
        return;
    }
    logTask("File contents:\n" + data.trim());
});

logTask("This message appears before the file contents.");

/*
EXPECTED OUTPUT:
[2026-08-26T12:55:17.364Z] Task Logged: Task Logger Started
[2026-08-26T12:55:17.375Z] Task Logged: Starting file read...
[2026-08-26T12:55:17.378Z] Task Logged: This message appears before the file contents.
[2026-08-26T12:55:17.380Z] Task Logged: File contents:
Task 1: Complete Node.js Setup
Task 2: Study Node.js Architecture
Task 3: Learn Event Loop and Libuv
Task 4: Practice asynchronous patterns
Task 5: Explore JS Promises and microtasks
Task 6: Practice async/await error handling
Task 7: Practice Node.js EventEmitters
Task 8: Finalize CIA-2 Exam Tasks
*/
