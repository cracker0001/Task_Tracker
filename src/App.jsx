import { useState } from "react";
import TaskItem from "./components/TaskItem";
import "./App.css";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), title: task, completed: false },
    ]);
    setTask("");
  };

  const toggleStatus = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <div className="app-wrapper">
      <div className="card">
        <h1>Task Tracker</h1>

        <div className="input-group">
          <input
            type="text"
            placeholder="Add a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={addTask}>Add Task</button>
        </div>

        <ul className="task-list">
          {tasks.length === 0 && (
            <p className="empty">No tasks added yet</p>
          )}
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              toggleStatus={toggleStatus}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
