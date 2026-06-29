import { useState, useEffect } from "react";
import { Link } from "react-router";
import { NAV_LINKS } from "../../landing.data";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Navbar.module.scss";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className={`${styles.nav}${scrolled ? ` ${styles.scrolled}` : ""}`} role="navigation" aria-label="Main navigation">
        <div className={styles.inner}>
          <a href="#" className={styles.brand}>
            <svg className={styles.logo} viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="14" fill="url(#nav-g)" />
              <defs>
                <linearGradient id="nav-g" x1="0" y1="0" x2="28" y2="28">
                  <stop stopColor="#62c4b0" />
                  <stop offset="1" stopColor="#24bbe5" />
                </linearGradient>
              </defs>
              <text x="14" y="19" textAnchor="middle" fill="#04121a" fontSize="16" fontWeight="900" fontFamily="Mulish,sans-serif">D</text>
            </svg>
            <span>DivCode</span>
          </a>

          <div className={styles.links}>
            {NAV_LINKS.map(({ label, href }) => (
              <a key={label} href={href}>{label}</a>
            ))}
          </div>

          <div className={styles.actions}>
            <ThemeToggle />
            <Link to="/login" className={styles.btnGhost}>Sign in</Link>
            <Link to="/registro" className={styles.btnPrimary}>Get started free</Link>
          </div>

          <button
            className={styles.burger}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`${styles.mobileMenu}${menuOpen ? ` ${styles.open}` : ""}`}>
        {NAV_LINKS.map(({ label, href }) => (
          <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <Link to="/login" className={styles.btnGhost} onClick={() => setMenuOpen(false)}>Sign in</Link>
        <Link to="/registro" className={styles.btnPrimary} onClick={() => setMenuOpen(false)}>
          Get started free
        </Link>
      </div>
    </>
  );
}
