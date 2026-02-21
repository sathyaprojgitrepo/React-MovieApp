import { Link } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/movieApp-logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <h1 className="logo">
        <Link to="/">
          <img src={logo} alt="Movie App logo" className="logo-img" />
        </Link>
      </h1>

      {/* Hamburger Menu */}
      <button
        className="hamburger"
        onClick={() => setOpen(!open)}
        aria-label="menu"
      >
        ☰
      </button>

      {/* nav */}
      <nav className={`nav ${open ? "open" : ""}`}>
        <Link to="/">Home</Link>
        <Link to="/favourites">My Favourites</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}