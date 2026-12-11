
import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Left Content */}
      <div className="hero-content">

        <span className="hero-tag">
          WELCOME TO THE OLIVE TABLE
        </span>

        <h1>
          Good Food.
          <br />
          Good Mood.
          <br />
          <span>Great Moments.</span>
        </h1>

        <p>
          Experience the perfect blend of fresh ingredients,
          delicious flavours and warm hospitality.
          Every meal is made with love.
        </p>

        <div className="hero-buttons">
          <a href="#menu" className="primary-btn">
            Explore Menu
          </a>

          <a href="#reservation" className="secondary-btn">
            Book a Table
          </a>
        </div>

      </div>

      {/* Right Image */}
      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900"
          alt="Beautiful restaurant dining table"
        />
      </div>

    </section>
  );
}

export default Hero;
