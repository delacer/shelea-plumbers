
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  ChevronDown,
} from "lucide-react";
import "./Header.css";

const phoneNumber = "27729336594";

const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
  "Hello Shelea Plumbers, I would like to make a plumbing enquiry."
)}`;

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setAreasOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="header-logo" onClick={closeMenu}>
  <img
    src="/shelea-logo.png"
    alt="Shelea Plumbers"
    className="header-logo-image"
  />
</Link>

        <button
          className="mobile-menu-toggle"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setAreasOpen(false);
          }}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav className={`header-nav ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/services" onClick={closeMenu}>
            Services
          </NavLink>

          <div className={`nav-dropdown ${areasOpen ? "open" : ""}`}>
            <button
              type="button"
              className="nav-dropdown-toggle"
              onClick={() => setAreasOpen(!areasOpen)}
              aria-expanded={areasOpen}
            >
              Service Areas
              <ChevronDown size={16} />
            </button>

            <div className="nav-dropdown-menu">
              <NavLink
                to="/areas/northern-suburbs"
                onClick={closeMenu}
              >
                Northern Suburbs
              </NavLink>

              <NavLink
                to="/areas/southern-suburbs"
                onClick={closeMenu}
              >
                Southern Suburbs
              </NavLink>
            </div>
          </div>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          <a
            href="tel:+27729336594"
            className="mobile-phone-link"
            onClick={closeMenu}
          >
            <Phone size={17} /> +27 72 933 6594
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="header-cta mobile-cta"
            onClick={closeMenu}
          >
            <MessageCircle size={17} />
            Get a Quote
          </a>
        </nav>

        <div className="header-actions">
          <a href="tel:+27729336594" className="header-phone">
            <Phone size={17} />
            <span>+27 72 933 6594</span>
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="header-cta"
          >
            <MessageCircle size={17} />
            Get a Quote
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
