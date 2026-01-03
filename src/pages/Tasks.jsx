// import { useState } from "react"; // Initial implementation using useState
import TaskForm from "../components/tasks/TaskForm"
import TaskList from "../components/tasks/TaskList"
import initialTasks from "../data/initialTasks"
import useLocalStorage from "../hooks/useLocalStorage"

export default function Tasks() {
//   //Version 1 (Initial – per assessment requirement)
//   const [tasks, setTasks] = useState(initialTasks);

  // Version 2 (Refactored – persistent state using custom hook)
  const [tasks, setTasks] = useLocalStorage("tasks", initialTasks);

  const addTask = (title) => {
    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        title,
        completed: false,
      },
    ]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="mx-auto max-w-xl space-y-6">
        <h1 className="text-2xl font-bold text-center">Task Manager</h1>

        <TaskForm onAdd={addTask} />
        <TaskList tasks={tasks} onToggle={toggleTask} />
      </div>
    </div>
  );
}