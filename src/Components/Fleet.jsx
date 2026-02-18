const FLEET = [
  {
    name: "Economy Sedan",
    desc: "Comfortable and fuel-efficient. Perfect for city rides.",
    seats: 4,
    price: "From $20/trip",
    img: "/images/economy.jpg",
  },
  {
    name: "Business Class",
    desc: "Premium comfort for corporate transfers and airport runs.",
    seats: 4,
    price: "From $45/trip",
    img: "/images/gold.jpg",
  },
  {
    name: "SUV / Family",
    desc: "Spacious and reliable for family trips and group travel.",
    seats: 7,
    price: "From $60/trip",
    img: "/images/suv.jpg",
  },
  {
    name: "Luxury Van",
    desc: "Top-tier van for events, tours, and large group transfers.",
    seats: 12,
    price: "From $90/trip",
    img: "/images/van.jpg",
  },
];

export default function Fleet() {
  return (
    <section className="fleet">
      <div className="fleet-header">
        <div className="section-label">Our Fleet</div>
        <h2 className="section-title">Choose your ride</h2>
        <p className="section-sub">
          A vehicle for every occasion — clean, insured, and professionally driven.
        </p>
      </div>

      <div className="fleet-grid">
        {FLEET.map((car) => (
          <div className="fleet-card" key={car.name}>
            <div className="fleet-img-wrap">
              <img src={car.img} alt={car.name} />
            </div>
            <div className="fleet-info">
              <h3 className="fleet-name">{car.name}</h3>
              <p className="fleet-desc">{car.desc}</p>
              <div className="fleet-meta">
                <span>👤 {car.seats} seats</span>
                <span className="fleet-price">{car.price}</span>
              </div>
              <button className="fleet-btn">Book This Car</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
