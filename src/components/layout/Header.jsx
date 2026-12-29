import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "@/assets/images/logo.png";
import menuIcon from "@/assets/images/menu.svg";
import closeIcon from "@/assets/images/close.svg";
import { courses, getFeaturedCourses } from "@/data/courses";
import { programmeCategories } from "@/data/site";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/why-choose-us", label: "Why Choose Us" },
  { to: "/contact", label: "Contact" },
];

const FEATURED = getFeaturedCourses();
const CYBER = courses.find((c) => c.dedicatedPage);

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const location = useLocation();
  const dropRef = useRef(null);

  // Close menus on navigation.
  useEffect(() => {
    setIsOpen(false);
    setDropOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setDropOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const programmesActive = location.pathname.startsWith("/programmes");

  return (
    <header className="site-header">
      <nav className="nav-pill" aria-label="Main navigation">
        <div className="nav-inner">
          <Link to="/" className="nav-logo" aria-label="GCTechies home">
            <img src={logo} alt="GCT logo" />
          </Link>

          <div className="nav-links">
            {NAV_LINKS.slice(0, 2).map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `nav-link${isActive ? " nav-link--active" : ""}`
                }
              >
                {label}
              </NavLink>
            ))}

            {/* Programmes dropdown */}
            <div className="nav-dropdown" ref={dropRef}>
              <button
                type="button"
                className={`nav-link nav-dropdown__toggle${programmesActive ? " nav-link--active" : ""}`}
                aria-expanded={dropOpen}
                aria-haspopup="true"
                onClick={() => setDropOpen((v) => !v)}
              >
                Programmes <span aria-hidden>▾</span>
              </button>
              {dropOpen && (
                <div className="nav-dropdown__menu">
                  <div className="nav-dropdown__col">
                    <span className="nav-dropdown__heading">Featured</span>
                    {FEATURED.map((c) => (
                      <Link
                        key={c.slug}
                        to={`/programmes/${c.slug}`}
                        className="nav-dropdown__item"
                      >
                        {c.name}
                      </Link>
                    ))}
                    {CYBER && (
                      <Link
                        to={`/programmes/${CYBER.slug}`}
                        className="nav-dropdown__item nav-dropdown__item--accent"
                      >
                        Cybersecurity Professional Training
                        <span className="pill pill--sm pill--new">Hot</span>
                      </Link>
                    )}
                    <Link
                      to="/programmes"
                      className="nav-dropdown__item nav-dropdown__item--all"
                    >
                      Browse all programmes →
                    </Link>
                  </div>
                  <div className="nav-dropdown__col">
                    <span className="nav-dropdown__heading">
                      Browse by category
                    </span>
                    {programmeCategories.map((cat) => (
                      <Link
                        key={cat}
                        to={`/programmes?category=${encodeURIComponent(cat.toLowerCase())}`}
                        className="nav-dropdown__item"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.slice(2).map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `nav-link${isActive ? " nav-link--active" : ""}`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          <Link to="/contact" className="nav-cta">
            Start learning
          </Link>

          <button
            type="button"
            className="nav-toggle"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            <img src={isOpen ? closeIcon : menuIcon} alt="" aria-hidden />
          </button>
        </div>

        {isOpen && (
          <div className="mobile-menu">
            <div className="mobile-menu__list">
              {NAV_LINKS.slice(0, 2).map(({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `mobile-link${isActive ? " mobile-link--active" : ""}`
                  }
                >
                  {label}
                </NavLink>
              ))}

              <NavLink
                to="/programmes"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `mobile-link${isActive ? " mobile-link--active" : ""}`
                }
              >
                Programmes
              </NavLink>
              <div className="mobile-submenu">
                {FEATURED.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/programmes/${c.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="mobile-submenu__link"
                  >
                    {c.name}
                  </Link>
                ))}
                {CYBER && (
                  <Link
                    to={`/programmes/${CYBER.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="mobile-submenu__link mobile-submenu__link--accent"
                  >
                    Cybersecurity Professional Training
                  </Link>
                )}
                {programmeCategories.slice(0, 4).map((cat) => (
                  <Link
                    key={cat}
                    to={`/programmes?category=${encodeURIComponent(cat.toLowerCase())}`}
                    onClick={() => setIsOpen(false)}
                    className="mobile-submenu__link"
                  >
                    {cat}
                  </Link>
                ))}
              </div>

              {NAV_LINKS.slice(2).map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `mobile-link${isActive ? " mobile-link--active" : ""}`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="mobile-cta"
              >
                Start learning
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
