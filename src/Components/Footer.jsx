const NAV_LINKS = ["Services", "Fleet", "About", "Contact"];

export default function Footer() {
  return (
    <footer>
      <div>
        <div className="footer-logo">✳ Muqeet</div>
        <div className="footer-tagline">Your Journey, Our Commitment</div>
      </div>

      <div className="footer-links">
        {NAV_LINKS.map((link) => (
          <a href="#" key={link}>
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
}
