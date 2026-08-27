
// Timestamped logging function
const getTimestamp = () => new Date().toISOString();

const logTask = (msg) => {
  console.log(`[${getTimestamp()}] Task Logged: ${msg}`);
};

// Demonstrate usage
logTask("Completed Task 4 Setup");
logTask("Testing REPL commands");

/*
EXPECTED OUTPUT:
[2026-08-26T12:35:40.500Z] Task Logged: Completed Task 4 Setup
[2026-08-26T12:35:40.502Z] Task Logged: Testing REPL commands
*/


