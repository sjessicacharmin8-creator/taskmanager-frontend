import { useState } from "react";
import client from "../api/client";

export default function CreateTaskPage() {
  const [title, setTitle] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    await client.post("/tasks", {
      title,
    });

    alert("Task Created");
  };

  return (
    <form onSubmit={submit}>
      <h2>Create Task</h2>

      <input
        placeholder="Task Title" 
        onChange={(e) => setTitle(e.target.value)}
      />

      <button>Create</button>
    </form>
  );
}