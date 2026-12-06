
import { useState, useEffect } from "react";

function TodoTask() {
  // Store input value
  const [taskName, setTaskName] = useState("");

  // Store all tasks
  const [tasks, setTasks] = useState([]);

  // Store update index
  const [updateindex, setUpdateindex] = useState(false);

  // Fetch API data when component loads
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then((response) => response.json())
      .then((data) => {
        setTasks(data);
      })
      .catch((error) => {
        console.log("Error fetching tasks:", error);
      });
  }, []);

  // Add and update task
  function taskDetail(e) {
    e.preventDefault();

    if (taskName.trim() === "") {
      return;
    }

    // Update existing task
    if (updateindex !== false) {
      const updatedTask = tasks.map((value, index) => {
        if (updateindex === index) {
          return { ...value, title: taskName };
        }
        return value;
      });

      setTasks(updatedTask);
      setUpdateindex(false);
      setTaskName("");
    } 
    
    // Add new task
    else {
      const newTask = {
        userId: 1,
        id: Date.now(),
        title: taskName,
        completed: false
      };

      setTasks([...tasks, newTask]);
      setTaskName("");
    }
  }

  // Delete task
  function handleDeleteTask(index) {
    const updatedTask = tasks.filter((value, ind) => {
      return index !== ind;
    });

    setTasks(updatedTask);
  }

  // Update task
  function handleUpdateTask(index) {
    setTaskName(tasks[index].title);
    setUpdateindex(index);
  }

  return (
    <div className="todoTask">
      <h2>My Todo App</h2>

      <form onSubmit={taskDetail}>
        <input
          type="text"
          value={taskName}
          placeholder="Enter your task"
          onChange={(e) => setTaskName(e.target.value)}
        />

        <button type="submit">
          {updateindex !== false ? "Update Task" : "Add Task"}
        </button>
      </form>

      {/* Display all tasks */}
      <ul>
        {tasks.map((task, index) => {
          return (
            <li key={task.id}>
              {task.title}

              <button onClick={() => handleDeleteTask(index)}>
                Delete
              </button>

              <button onClick={() => handleUpdateTask(index)}>
                Update
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default TodoTask;
