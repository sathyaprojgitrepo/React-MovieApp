import { Link } from "react-router-dom";
import logo from "../assets/movieApp-logo.png";

export default function Header() {
  return (
    <header className="header">
      <h1 className="logo">
        <Link to="/">
          <img src={logo} alt="Movie App logo" className="logo-img" />
        </Link>
      </h1>

      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/favourites">My Favourites</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}