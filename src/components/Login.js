import React, { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login clicked!\nEmail: " + email);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h2>Login to Jereview</h2>

      <form onSubmit={handleLogin}>
        <div>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: "8px", margin: "10px", width: "250px" }}
            required
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: "8px", margin: "10px", width: "250px" }}
            required
          />
        </div>

        <button style={{ padding: "10px 20px", marginTop: "10px" }}>
          Login
        </button>
      </form>

      <p>
        New user? <Link to="/signup">Create account</Link>
      </p>

      <p>
        <Link to="/">Back to Home</Link>
      </p>
    </div>
  );
}

export default Login;
