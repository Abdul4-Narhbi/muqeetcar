import { useState } from "react";

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    pickup: "",
    destination: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    alert(`Booking submitted! We'll contact you shortly, ${form.name}.`);
  };

  return (
    <section className="booking">
      <div className="booking-inner">
        <div className="section-label">Book a Ride</div>
        <h2 className="section-title">Your journey starts here</h2>
        <p className="section-sub">Fill in the details below and we'll confirm your booking promptly.</p>

        <div className="booking-grid">
          <div className="form-group">
            <label>Full Name</label>
            <input name="name" placeholder="John Doe" value={form.name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input name="phone" placeholder="+233 000 000 000" value={form.phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Pickup Location</label>
            <input name="pickup" placeholder="Enter pickup address" value={form.pickup} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Destination</label>
            <input name="destination" placeholder="Enter destination" value={form.destination} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input type="date" name="date" value={form.date} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Time</label>
            <input type="time" name="time" value={form.time} onChange={handleChange} />
          </div>
        </div>

        <button className="booking-btn" onClick={handleSubmit}>
          Confirm Booking →
        </button>
      </div>
    </section>
  );
}
