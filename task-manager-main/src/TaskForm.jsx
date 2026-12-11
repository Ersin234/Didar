
import { useState } from "react";

export default function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title.trim());
    setTitle("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Жаңа тапсырма енгізіңіз..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit">+ Қосу</button>
    </form>
  );
}
