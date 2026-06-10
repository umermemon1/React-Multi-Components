import { useState, useEffect } from "react";
import { socialLinks } from "../data/socialLinks";

const Navbar = ({ totalTodos }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`navbar ${isSticky ? "navbar--sticky" : ""}`}>
      <div className="navbar__container">
        <a href="/" className="navbar__logo" aria-label="Flow's - Home">
          Flow&apos;s
        </a>

        <nav
          className={`navbar__nav ${isMenuOpen ? "navbar__nav--open" : ""}`}
          aria-label="Main navigation"
        >
          <ul className="navbar__nav-list">
            <li>
              <a href="/tasks" className="navbar__link" onClick={closeMenu}>
                Tasks
              </a>
            </li>
            <li>
              <a href="/about" className="navbar__link" onClick={closeMenu}>
                About
              </a>
            </li>
            <li>
              <a href="/contact" className="navbar__link" onClick={closeMenu}>
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div className="navbar__actions">    
          <button
            className={`navbar__menu-btn ${isMenuOpen ? "navbar__menu-btn--active" : ""}`}
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className="navbar__menu-icon" />
            <span className="navbar__menu-icon" />
            <span className="navbar__menu-icon" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
