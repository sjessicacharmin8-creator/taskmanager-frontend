import { useEffect, useState } from "react";
import client from "../api/client";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    client.get("/tasks")
      .then((response) => {
        setTasks(response.data);
      });
  }, []);

  return (
    <div>
      <h2>Tasks</h2>

      {tasks.map((task) => (
        <div key={task.id}>
          <h3>{task.title}</h3>
          <p>{task.status}</p>
        </div>
      ))}
    </div>
  );
}