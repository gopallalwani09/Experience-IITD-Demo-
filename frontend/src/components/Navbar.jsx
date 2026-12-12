import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { TbMoon, TbSun } from 'react-icons/tb';
import logo from '../assets/logo.png';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  {
    to: '/life-at-iitd',
    label: (
      <>
        <strong>
          Life@<span>IITD</span>
        </strong>
      </>
    ),
  },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/branch-simulator', label: 'Branch Simulator' },
  { to: '/our-team', label: 'Our Team', isTeam: true },
];

export default function Navbar({ isScrolled, theme = 'dark', onToggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const desktopBreakpoint = window.matchMedia('(min-width: 769px)');
    const closeMobileMenuOnDesktop = (event) => {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    };

    closeMobileMenuOnDesktop(desktopBreakpoint);
    desktopBreakpoint.addEventListener('change', closeMobileMenuOnDesktop);

    return () => {
      desktopBreakpoint.removeEventListener('change', closeMobileMenuOnDesktop);
    };
  }, []);

  const renderNavLinks = () => (
    <>
      {NAV_ITEMS.map((item) => (
        <li key={item.to}>
          <NavLink
            to={item.to}
            end={item.end}
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              item.isTeam
                ? `nav-team-link${isActive ? ' nav-team-link--active active' : ''}`
                : isActive
                  ? 'active'
                  : undefined
            }
          >
            {item.label}
          </NavLink>
        </li>
      ))}
      <li>
        <a
          href="https://home.iitd.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-cta"
          onClick={() => setMobileMenuOpen(false)}
        >
          Join Now
        </a>
      </li>
    </>
  );

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-content">
        <a
          href="https://academicoutreach.iitd.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-logo"
        >
          <img className="nav-logo" src={logo} alt="" />
          <div className="nav-divider"></div>
          <div className="logo-text">
            <span>Experience IITD</span>
            <span className="logo-tagline">Discover Your Future</span>
          </div>
        </a>
        <ul className="navbar-links">{renderNavLinks()}</ul>
        <div className="navbar-actions">
          {onToggleTheme && (
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              title={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
            >
              {theme === 'dark' ? <TbSun size={18} /> : <TbMoon size={18} />}
            </button>
          )}
          <button
            className="navbar-menu-toggle"
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            &#9776;
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <div className="navbar-mobile open">
          <ul className="navbar-links">{renderNavLinks()}</ul>
        </div>
      )}
    </nav>
  );
}
