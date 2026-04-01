// Simple TDD test for adding tasks
function addTask(tasks, task) {
    return [...tasks, task];
  }
  
  // Test
  console.assert(addTask([], "Read book").length === 1, "Test failed!");
  console.log("TDD test passed!");