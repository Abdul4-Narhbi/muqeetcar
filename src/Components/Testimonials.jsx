const TESTIMONIALS = [
  {
    name: "Amara Mensah",
    role: "Business Executive",
    text: "Muqeet has completely changed how I travel for work. The drivers are professional, always on time, and the cars are spotless. I won't use anyone else.",
    rating: 5,
    avatar: "AM",
  },
  {
    name: "Kwame Asante",
    role: "Frequent Traveler",
    text: "Booked an airport transfer at 4am and the driver was there before me! Incredible service and very fair pricing. Highly recommend.",
    rating: 5,
    avatar: "KA",
  },
  {
    name: "Sarah Osei",
    role: "Event Planner",
    text: "I used Muqeet for a corporate event with 30 guests. Flawless coordination, beautiful vehicles, and the team was so accommodating.",
    rating: 5,
    avatar: "SO",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="section-label" style={{ textAlign: "center" }}>Testimonials</div>
      <h2 className="section-title" style={{ textAlign: "center" }}>What our clients say</h2>
      <p className="section-sub" style={{ textAlign: "center", maxWidth: 520, margin: "0 auto 56px" }}>
        Real experiences from real customers who trust Muqeet for every journey.
      </p>

      <div className="testimonials-grid">
        {TESTIMONIALS.map((t) => (
          <div className="testimonial-card" key={t.name}>
            <div className="stars">{"★".repeat(t.rating)}</div>
            <p className="testimonial-text">"{t.text}"</p>
            <div className="testimonial-author">
              <div className="avatar">{t.avatar}</div>
              <div>
                <div className="author-name">{t.name}</div>
                <div className="author-role">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
