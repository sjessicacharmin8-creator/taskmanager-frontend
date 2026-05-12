import { useEffect, useState } from "react";
import client from "../api/client";

export default function ProjectList() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    client.get("/projects")
      .then((response) => {
        setProjects(response.data);
      });
  }, []);

  return (
    <div>
      <h2>Projects</h2>

      {projects.map((project) => (
        <div key={project.id}>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </div>
  );
}