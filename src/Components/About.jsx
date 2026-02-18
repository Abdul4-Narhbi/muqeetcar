const STATS = [
  { number: "500+", label: "Happy Clients" },
  { number: "50+",  label: "Vehicles" },
  { number: "5★",   label: "Average Rating" },
];

export default function About() {
  return (
    <section className="about">
      <div>
        <div className="about-label">Who We Are</div>
        <h2 className="about-title">
          Driven by a passion for exceptional service
        </h2>
        <p className="about-text">
          Muqeet was founded on a simple belief: every journey deserves
          comfort, reliability, and care. We connect travelers with
          professional drivers and premium vehicles across the region.
        </p>
        <p className="about-text">
          Whether you're heading to the airport, exploring the city, or need
          a corporate transfer — we've got you covered.
        </p>

        <div className="about-stats">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="stat-number">{s.number}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="about-image-wrap">
        <img
          src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=700&q=80"
          alt="Our team"
        />
        <div className="about-image-accent" />
      </div>
    </section>
  );
}
