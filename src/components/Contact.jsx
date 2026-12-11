
import React, { useState } from "react";
import "./Contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <section className="contact-section" id="contact">

      <div className="contact-heading">
        <span>GET IN TOUCH</span>
        <h2>We'd Love to <em>Hear From You</em></h2>
        <p>
          Have a question or want to reserve a table?
          Send us a message.
        </p>
      </div>

      <div className="contact-container">

        {/* Contact Information */}
        <div className="contact-info">

          <h3>Contact Information</h3>

          <div className="contact-item">
            <h4>Address</h4>
            <p>123 Food Street, New Delhi, India</p>
          </div>

          <div className="contact-item">
            <h4>Phone</h4>
            <p>+91 98765 43210</p>
          </div>

          <div className="contact-item">
            <h4>Email</h4>
            <p>hello@olivetable.com</p>
          </div>

          <div className="contact-item">
            <h4>Opening Hours</h4>
            <p>Monday - Sunday</p>
            <p>11:00 AM - 10:30 PM</p>
          </div>

        </div>

        {/* Contact Form */}
        <div className="contact-form">

          <h3>Send Us a Message</h3>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Send Message
            </button>

          </form>

          {submitted && (
            <p className="success-message">
              Thank you! Your message has been submitted.
            </p>
          )}

        </div>

      </div>

    </section>
  );
}

export default Contact;
