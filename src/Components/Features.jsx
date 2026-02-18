const FEATURES = [
  {
    icon: "🚗",
    title: "Premium Fleet",
    desc: "A curated selection of well-maintained vehicles for every journey — from city commutes to long-distance travel.",
  },
  {
    icon: "🛡️",
    title: "Safe & Reliable",
    desc: "Every vehicle is rigorously inspected and insured. Your safety is our highest priority, always.",
  },
  {
    icon: "📍",
    title: "On-Time, Every Time",
    desc: "Punctuality is our promise. We track your schedule so you never miss a moment.",
  },
];

export default function Features() {
  return (
    <section className="features">
      {FEATURES.map((f) => (
        <div className="feature-card" key={f.title}>
          <div className="feature-icon">{f.icon}</div>
          <div className="feature-title">{f.title}</div>
          <p className="feature-desc">{f.desc}</p>
        </div>
      ))}
    </section>
  );
}