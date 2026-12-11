
import { useState } from "react";

export default function TaskItem({ task, deleteTask, toggleTask, editTask }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  const saveEdit = () => {
    if (title.trim()) {
      editTask(task.id, title.trim());
      setEditing(false);
    }
  };

  return (
    <div className={`task-item ${task.done ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => toggleTask(task.id)}
      />

      {editing ? (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <button onClick={saveEdit}>Сақтау</button>
        </>
      ) : (
        <>
          <span>{task.title}</span>
          <button onClick={() => setEditing(true)}>Өзгерту</button>
        </>
      )}

      <button className="delete-btn" onClick={() => deleteTask(task.id)}>
        Өшіру
      </button>
    </div>
  );
}
