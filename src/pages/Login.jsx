import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const Login = () => {
  const [role, setRole] = useState("viewer");
  const navigate = useNavigate();
  const { setRole: setAppRole } = useApp();

  const handleLogin = () => {
    setAppRole(role);
    navigate("/");
  };

  return (
  <div className="login-container">
    <div className="login-card">
      <h2>Login</h2>

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      <button onClick={handleLogin}>Login</button>
    </div>
  </div>
);
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f9"
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    textAlign: "center"
  }
};

export default Login;