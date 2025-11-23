import React, { useState } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">MyWebsite</div>

      <ul className={open ? "nav-links active" : "nav-links"}>
        <li><Link to="/">Home</Link></li>
       <li><Link to="/addProduct">AddProduct</Link></li>
      
      </ul>

      <div className="menu-icon" onClick={() => setOpen(!open)}>
        <div className={open ? "bar open" : "bar"}></div>
        <div className={open ? "bar open" : "bar"}></div>
        <div className={open ? "bar open" : "bar"}></div>
      </div>
    </nav>
  );
}
