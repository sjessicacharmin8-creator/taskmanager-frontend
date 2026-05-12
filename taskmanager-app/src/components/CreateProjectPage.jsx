import { useState } from "react";
import client from "../api/client";

export default function CreateProjectPage() {
  const [name, setName] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    await client.post("/projects", {
      name,
    });

    alert("Project Created");
  };

  return (
    <form onSubmit={submit}>
      <h2>Create Project</h2>

      <input
        placeholder="Project Name"
        onChange={(e) => setName(e.target.value)}
      />

      <button>Create</button>
    </form>
  );
}