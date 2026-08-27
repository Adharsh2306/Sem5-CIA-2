const args = process.argv.slice(2);

if (args.length === 0) {
  console.log("Please provide a task description as a command-line argument.");
  process.exit(1);
}

const taskDescription = args.join(" ");

console.log(`Task Received: "${taskDescription}"`);
process.stdout.write("Save this task? (y/n): ");

process.stdin.on('data', (data) => {
  const input = data.toString().trim().toLowerCase();
  if (input === 'y' || input === 'yes') {
    console.log(`Success: Task "${taskDescription}" has been saved!`);
    process.exit(0);
  } else if (input === 'n' || input === 'no') {
    console.log("Action: Task was not saved.");
    process.exit(0);
  } else {
    process.stdout.write("Invalid input. Please enter 'y' or 'n': ");
  }
});

/*
EXPECTED OUTPUT:
Task Received: "Complete Node.js assignment"
Save this task? (y/n): y
Success: Task "Complete Node.js assignment" has been saved!
*/
