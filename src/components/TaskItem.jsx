export default function TaskItem({ task, toggleStatus }) {
  return (
    <li className="task-item">
      <div>
        <p className={task.completed ? "task-done" : ""}>
          {task.title}
        </p>
        <span
          className={`badge ${
            task.completed ? "completed" : "pending"
          }`}
        >
          {task.completed ? "Completed" : "Pending"}
        </span>
      </div>

      <button
        className="status-btn"
        onClick={() => toggleStatus(task.id)}
      >
        {task.completed ? "Undo" : "Mark Done"}
      </button>
    </li>
  );
}
