import React, { useState } from "react";
import "./App.css";

function App() {
  // ===== STATE =====
  // tasks is our list of tasks — starts empty
  // setTasks is the function we use to update the list
  const [tasks, setTasks] = useState([]);

  // input is whatever the user is typing in the input box
  const [input, setInput] = useState("");

  // ===== ADD A TASK =====
  function addTask() {
    // Don't add empty tasks
    if (input.trim() === "") return;

    // Create a new task object
    const newTask = {
      id: Date.now(), // unique id using timestamp
      text: input.trim(), // the task text
      completed: false, // not completed yet
    };

    // Add the new task to the existing list
    setTasks([...tasks, newTask]);

    // Clear the input box
    setInput("");
  }

  // ===== TOGGLE COMPLETE =====
  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed } // flip completed true/false
          : task,
      ),
    );
  }

  // ===== DELETE A TASK =====
  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  // ===== COUNT REMAINING TASKS =====
  const remaining = tasks.filter((task) => !task.completed).length;

  // ===== RENDER =====
  return (
    <div className="app">
      <div className="card">
        <h1 className="title">Task Manager</h1>
        <p className="subtitle">
          {tasks.length === 0
            ? "No tasks yet — add one below!"
            : `${remaining} task${remaining !== 1 ? "s" : ""} remaining`}
        </p>

        {/* Input box and Add button */}
        <div className="input-row">
          <input
            type="text"
            className="task-input"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button className="add-btn" onClick={addTask}>
            Add
          </button>
        </div>

        {/* Task list */}
        <ul className="task-list">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`task-item ${task.completed ? "completed" : ""}`}
            >
              <span className="task-text" onClick={() => toggleTask(task.id)}>
                {task.text}
              </span>
              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {/* Clear all completed button — only shows if there are completed tasks */}
        {tasks.some((task) => task.completed) && (
          <button
            className="clear-btn"
            onClick={() => setTasks(tasks.filter((task) => !task.completed))}
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
