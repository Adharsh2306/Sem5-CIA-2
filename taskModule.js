const fs = require('fs');
const path = require('path');

// Resolve path to tasks.txt in the same directory as this module
const filePath = path.join(__dirname, 'tasks.txt');

/**
 * Saves a task to the local tasks.txt file.
 * Returns a Promise that resolves when complete.
 * @param {string} task 
 */
function saveTask(task) {
    return fs.promises.appendFile(filePath, task + '\n')
        .then(() => {
            return `Success: Task "${task}" saved successfully via taskModule!`;
        });
}

/**
 * Reads all tasks from the local tasks.txt file.
 * Returns a Promise resolving to an array of task strings.
 */
function readTasks() {
    return fs.promises.readFile(filePath, 'utf8')
        .then((data) => {
            return data.trim().split('\n').filter(line => line.trim() !== '');
        })
        .catch((err) => {
            if (err.code === 'ENOENT') {
                return []; // Return empty array if file does not exist yet
            }
            throw err;
        });
}

module.exports = {
    saveTask,
    readTasks
};
