
import React, { useState } from "react";
import "./Reservation.css";

function Reservation() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your table reservation request has been submitted!");
  };

  return (
    <section className="reservation" id="reservation">
      <div className="reservation-heading">
        <p className="section-tag">BOOK YOUR EXPERIENCE</p>
        <h2>Reserve Your Table</h2>
        <p>Join us for a memorable dining experience.</p>
      </div>

      <form className="reservation-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          type="tel"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <input
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <select
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        >
          <option value="">Select Time</option>
          <option>12:00 PM</option>
          <option>2:00 PM</option>
          <option>6:00 PM</option>
          <option>8:00 PM</option>
          <option>9:00 PM</option>
        </select>

        <select
          name="guests"
          value={formData.guests}
          onChange={handleChange}
        >
          <option value="1">1 Guest</option>
          <option value="2">2 Guests</option>
          <option value="3">3 Guests</option>
          <option value="4">4 Guests</option>
          <option value="5">5 Guests</option>
          <option value="6">6+ Guests</option>
        </select>

        <textarea
          name="message"
          placeholder="Special Request (Optional)"
          value={formData.message}
          onChange={handleChange}
        />

        <button type="submit">Confirm Reservation</button>
      </form>
    </section>
  );
}

export default Reservation;
