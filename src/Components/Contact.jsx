import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    alert(`Thanks ${form.name}! We'll get back to you soon.`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact">
      <div className="contact-inner">

        {/* Left - Info */}
        <div className="contact-info">
          <div className="section-label">Contact Us</div>
          <h2 className="section-title" style={{ color: "white" }}>Get in touch with us</h2>
          <p className="section-sub" style={{ color: "rgba(255,255,255,0.7)" }}>
            Have a question or need a custom quote? Reach out and our team will respond within the hour.
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <div>
                <div className="contact-item-title">Our Location</div>
                <div className="contact-item-text">Accra, Greater Accra, Ghana</div>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <div>
                <div className="contact-item-title">Phone / WhatsApp</div>
                <div className="contact-item-text">+233 000 000 000</div>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉️</span>
              <div>
                <div className="contact-item-title">Email</div>
                <div className="contact-item-text">hello@muqeet.com</div>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">🕐</span>
              <div>
                <div className="contact-item-title">Working Hours</div>
                <div className="contact-item-text">24 / 7 — Always available</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Form */}
        <div className="contact-form">
          <div className="form-group">
            <label>Your Name</label>
            <input name="name" placeholder="John Doe" value={form.name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input name="email" type="email" placeholder="john@example.com" value={form.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Tell us how we can help..."
              rows={5}
              value={form.message}
              onChange={handleChange}
            />
          </div>
          <button className="booking-btn" onClick={handleSubmit}>
            Send Message →
          </button>
        </div>

      </div>
    </section>
  );
}
