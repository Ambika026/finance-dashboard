import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const Navbar = () => {
  const { role, setRole } = useApp();
  const navigate = useNavigate();

  const logout = () => {
    setRole(null);
    navigate("/login");
  };

  return (
    <div className="navbar">
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/transactions">Transactions</Link>
        <Link to="/insights">Insights</Link>
      </div>

      <div>
        <span style={{ marginRight: "10px" }}>{role}</span>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default Navbar;