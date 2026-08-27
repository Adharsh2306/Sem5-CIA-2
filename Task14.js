const EventEmitter = require('events');
const fs = require('fs').promises;
const path = require('path');

const filePath = path.join(__dirname, 'tasks.txt');

// 1. Create an EventEmitter named taskEmitter
const taskEmitter = new EventEmitter();

// 2. Add a listener that logs "New task added: <task>" whenever taskAdded fires
taskEmitter.on('taskAdded', (task) => {
  console.log(`New task added: ${task}`);
});

// Helper Promise-based save function
function saveTaskPromise(task) {
  return fs.appendFile(filePath, task + '\n');
}

// 3. Create saveTaskAsync that triggers taskEmitter.emit
async function saveTaskAsync(task) {
  try {
    await saveTaskPromise(task);
    // Trigger taskAdded from within saveTaskAsync
    taskEmitter.emit('taskAdded', task);
  } catch (err) {
    console.error("Error saving task:", err.message);
  }
}

// Run the demonstration
saveTaskAsync("Task 7: Practice Node.js EventEmitters");

/*
EXPECTED OUTPUT:
New task added: Task 7: Practice Node.js EventEmitters
*/
