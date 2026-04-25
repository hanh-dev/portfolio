import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Cloud } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <NavLink to="/" className="nav-logo" onClick={closeMenu}>
          <Cloud size={28} color="var(--accent-cyan)" />
          <span className="text-gradient">JohnCloud</span>
        </NavLink>

        {/* Desktop Menu */}
        <ul className="nav-links">
          <li><NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink></li>
          <li><NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>About</NavLink></li>
          <li><NavLink to="/skills" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Skills</NavLink></li>
          <li><NavLink to="/projects" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Projects</NavLink></li>
          <li><NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Contact</NavLink></li>
        </ul>

        {/* Mobile Toggle */}
        <button className="mobile-nav-toggle" onClick={toggleMenu} aria-label="Toggle menu">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu">
          <NavLink to="/" className="nav-link" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/about" className="nav-link" onClick={closeMenu}>About</NavLink>
          <NavLink to="/skills" className="nav-link" onClick={closeMenu}>Skills</NavLink>
          <NavLink to="/projects" className="nav-link" onClick={closeMenu}>Projects</NavLink>
          <NavLink to="/contact" className="nav-link" onClick={closeMenu}>Contact</NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
