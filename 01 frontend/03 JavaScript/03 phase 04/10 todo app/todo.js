let todos = [];

let req = prompt("Please enter your request (list, add, delete, quit)");

while (true) {
  if (req === "quit") {
    console.log("Quitting App...");
    break;
  }

  if (req === "list") {
    console.log("-----------------");
    if (todos.length === 0) {
      console.log("No tasks yet.");
    } else {
      for (let i = 0; i < todos.length; i++) {
        console.log(i, todos[i]);
      }
    }
    console.log("-----------------");
  } else if (req === "add") {
    let task = prompt("Please enter the new task:");
    todos.push(task);
    console.log(`Task "${task}" added successfully.`);
  } else if (req === "delete") {
    let idx = prompt("Please enter the index of the task to delete:");
    // Ensure the index is a valid number
    if (idx >= 0 && idx < todos.length) {
      let deleted = todos.splice(idx, 1);
      console.log(`Task "${deleted}" deleted successfully.`);
    } else {
      console.log("Invalid index.");
    }
  } else {
    console.log("Invalid request. Please type list, add, delete, or quit.");
  }

  // Ask for the next request at the end of the loop
  req = prompt("Please enter your request (list, add, delete, quit)");
}
