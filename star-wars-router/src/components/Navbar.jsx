import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "16px", marginBottom: "20px" }}>
      <NavLink
        to="/"
        end
        style={({ isActive }) => ({ color: isActive ? "red" : "black" })}
      >
        Home
      </NavLink>

      <NavLink
        to="/about"
        style={({ isActive }) => ({ color: isActive ? "red" : "black" })}
      >
        About
      </NavLink>

      <NavLink
        to="/characters"
        style={({ isActive }) => ({ color: isActive ? "red" : "black" })}
      >
        Characters
      </NavLink>
    </nav>
  );
}
