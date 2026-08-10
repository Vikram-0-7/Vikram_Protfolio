import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

const navLinks = [
  { label: "About",      id: "about" },
  { label: "Skills",     id: "skills" },
  { label: "Projects",   id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact",    id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const location                  = useLocation();
  const navigate                  = useNavigate();
  const isPhilosophyPage          = location.pathname === "/philosophy";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Smooth-scroll to section — works regardless of router */
  const scrollToSection = (id) => {
    setMenuOpen(false);
    if (isPhilosophyPage) {
      // Go home first, then scroll after the page renders
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="navbar-inner">
          <Link
            to="/"
            className="navbar-logo"
            onClick={(e) => {
              if (!isPhilosophyPage) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
              setMenuOpen(false);
            }}
          >
            Vikram Thatikonda
          </Link>

          <div className="navbar-links">
            {navLinks.map((link) => (
              <button
                key={link.id}
                className="navbar-scroll-btn"
                onClick={() => scrollToSection(link.id)}
              >
                {link.label}
              </button>
            ))}
            <Link
              to="/philosophy"
              className={`navbar-philosophy-link ${isPhilosophyPage ? "active" : ""}`}
            >
              Philosophy
            </Link>
          </div>

          <button
            className={`navbar-hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <div className={`navbar-mobile ${menuOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <button
            key={link.id}
            className="navbar-scroll-btn navbar-scroll-btn--mobile"
            onClick={() => scrollToSection(link.id)}
          >
            {link.label}
          </button>
        ))}
        <Link
          to="/philosophy"
          onClick={() => setMenuOpen(false)}
          className={`navbar-philosophy-link ${isPhilosophyPage ? "active" : ""}`}
        >
          Philosophy
        </Link>
      </div>
    </>
  );
}
