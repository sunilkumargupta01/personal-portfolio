import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
      <div className="navbar">
        <h3>SK.dev</h3>
        <nav>
          <ul>
            <a href="#home"><li>Home</li></a>
            <a href="#about"><li>About</li></a>
            <a href="#skills"><li>Skills</li></a>
            <a href="#projects"><li>Projects</li></a>
            <a href="#contact"><li>Contact</li></a>
          </ul>
        </nav>
      </div>
  );
};

export default Navbar;
