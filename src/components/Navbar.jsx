import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <h2 className="logo">HabitTracker</h2>
      <button className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </button>
      <div className={`nav-links ${open ? "open" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/dashboard" onClick={() => setOpen(false)}>My Habits</Link>
        <Link to="/insights" onClick={() => setOpen(false)}>Insights</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
      </div>
    </nav>
  );
}

export default Navbar;