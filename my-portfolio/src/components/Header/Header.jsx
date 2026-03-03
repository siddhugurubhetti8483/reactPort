import { useState } from "react";
import "./Header.css";

const navItems = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "certifications",
  "contact",
];

const Header = ({ darkMode, onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header>
      <div className="container">
        <nav className="navbar">
          <div className="logo">SG</div>

          <ul className={`nav-links${menuOpen ? " open" : ""}`}>
            {navItems.map((item) => (
              <li key={item}>
                <a href={`#${item}`} onClick={handleNavClick}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label="Toggle Theme"
          >
            <i className={`fas ${darkMode ? "fa-sun" : "fa-moon"}`}></i>
          </button>

          <button
            className="hamburger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
          >
            <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`}></i>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
