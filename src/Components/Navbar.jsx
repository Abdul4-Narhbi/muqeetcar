const NAV_LINKS = ["Services", "Fleet", "About", "Contact"];

export default function Navbar({ scrolled }) {
  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div>
        <a href="#" className="nav-logo">
          <span className="logo-icon">✳</span> Muqeet{" "}
          <span style={{ fontSize: 18 }}>⊙</span>
        </a>
        <div className="logo-underline" />
      </div>

      <ul className="nav-links">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <a href="#">{link}</a>
          </li>
        ))}
      </ul>

      <div className="nav-icons">
        <div className="nav-icon">➤</div>
        <div className="nav-icon">✉</div>
        <div className="nav-icon whatsapp">💬</div>
      </div>
    </nav>
  );
}
