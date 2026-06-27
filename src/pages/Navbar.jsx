import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#66cfc5" }}>
      <NavLink to="/" style={{ margin: "10px", color: "white" }}>
        Home
      </NavLink>

      <NavLink to="/about" style={{ margin: "10px", color: "white" }}>
        About
      </NavLink>

      <NavLink to="/about" style={{ margin: "10px", color: "white" }}>
        Course
      </NavLink>

      <NavLink to="/contact" style={{ margin: "10px", color: "white" }}>
        Contact
      </NavLink>
    </nav>
  );
}

export default Navbar;