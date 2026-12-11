
import { useState } from "react";
import useTasks from "./useTasks";
import TaskForm from "./TaskForm";
import TaskFilters from "./TaskFilters";
import TaskList from "./TaskList";
import Toast from "./Toast";
import "./index.css";

function App() {
  const { tasks, addTask, deleteTask, toggleTask, editTask } = useTasks();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("new");
  const [message, setMessage] = useState("");

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2000);
  };

  const filteredTasks = tasks
    .filter((task) => task.title.toLowerCase().includes(search.toLowerCase()))
    .filter((task) => {
      if (filter === "active") return !task.done;
      if (filter === "done") return task.done;
      return true;
    })
    .sort((a, b) => {
      if (sort === "new") return b.id - a.id;
      if (sort === "old") return a.id - b.id;
      return a.title.localeCompare(b.title);
    });

  const completed = tasks.filter((task) => task.done).length;

  return (
    <div className="app">
      <header>
        <h1>📋 My Task Manager</h1>
        <p>Тапсырмаларыңды оңай басқар!</p>
      </header>

      <main>
        <div className="stats">
          <div>Барлығы: <b>{tasks.length}</b></div>
          <div>Орындалды: <b>{completed}</b></div>
          <div>Қалды: <b>{tasks.length - completed}</b></div>
        </div>

        <TaskForm addTask={(title) => {
          addTask(title);
          showMessage("Тапсырма қосылды!");
        }} />

        <TaskFilters
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
          sort={sort}
          setSort={setSort}
        />

        <TaskList
          tasks={filteredTasks}
          deleteTask={(id) => {
            deleteTask(id);
            showMessage("Тапсырма өшірілді!");
          }}
          toggleTask={toggleTask}
          editTask={editTask}
        />
      </main>

      <footer>© 2026 My Task Manager | React Project</footer>

      <Toast message={message} />
    </div>
  );
}

export default App;
