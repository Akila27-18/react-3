import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <NavLink to="/" style={{ margin: "1rem" }}>
        Home
      </NavLink>
    </nav>
  );
}

export default Navbar;
