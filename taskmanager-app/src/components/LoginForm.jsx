import { useState } from "react";

import client from "../api/client";


export default function LoginForm() {

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");


  const login = async (e) => {

    e.preventDefault();

    try {

      const formData = new URLSearchParams();

      formData.append("username", username);

      formData.append("password", password);

      const response = await client.post(
        "/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      alert("Login Successful");

      window.location.href = "/projects";

    } catch (error) {

      alert("Invalid username or password");
    }
  };


  return (

    <form onSubmit={login}>

      <h2>Login</h2>

      <input
        placeholder="Username"
        onChange={(e) =>
          setUsername(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <button>
        Login
      </button>

    </form>
  );
}  








