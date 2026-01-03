import { useState } from "react"
import Input from "../ui/Input"
import Button from "../ui/Button"
import { toast } from "react-toastify"

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("")
  const [error, setError] = useState("")

  const submitHandler = (e) => {
    e.preventDefault();

    if (title.trim().length < 3) {
      setError("Task must be at least 3 characters");
      return;
    }

    onAdd(title);
    setTitle("");
    setError("");

    // react-toastify
    toast.success("Task added successfully!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  };

  return (
    <form className="bg-white p-4 rounded-xl shadow space-y-3" onSubmit={submitHandler}>
      <Input
        label="New Task"
        placeholder="Enter task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Error Handling */}
      {error && <p className="text-red-600 text-sm">{error}</p>}

      <Button type="submit">Add Task</Button>
    </form>
  );
}