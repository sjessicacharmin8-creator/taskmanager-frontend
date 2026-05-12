import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import ProjectList from "./components/ProjectList";
import CreateProjectPage from "./components/CreateProjectPage";
import TaskList from "./components/TaskList";
import CreateTaskPage from "./components/CreateTaskPage";

function Home() {
  return (
    <div className="container">
      <h1>Task Manager</h1>
      <p>Welcome to Task Manager App</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<LoginForm />} />

        <Route path="/register" element={<RegisterForm />} />

        <Route path="/projects" element={<ProjectList />} />

        <Route path="/projects/new" element={<CreateProjectPage />} />

        <Route path="/tasks" element={<TaskList />} />

        <Route path="/tasks/new" element={<CreateTaskPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;