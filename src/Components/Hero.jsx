export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="hero-badge">⊙</div>
        <h1 className="hero-title">
          <em>Welcome</em> to
          <br />
          <strong>Muqeet</strong>
        </h1>
        <div className="hero-divider" />
        <p className="hero-tagline">
          <strong>Your</strong> Journey, <strong>Our</strong> Commitment
        </p>
        <div className="hero-cta">
          <button className="btn-primary">Book a Ride</button>
          <button className="btn-outline">Our Fleet</button>
        </div>
      </div>

      <div className="hero-right">
        <img
          src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900&q=80"
          alt="Car rental"
        />
        <div className="hero-right-overlay" />
      </div>
    </section>
  );
}