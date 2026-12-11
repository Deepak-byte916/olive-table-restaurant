
import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">

      {/* Left Image */}
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900"
          alt="Elegant restaurant dining experience"
        />
      </div>

      {/* Right Content */}
      <div className="about-content">

        <span className="about-tag">
          OUR STORY
        </span>

        <h2>
          A Place Where
          <br />
          Food Meets <span>Passion.</span>
        </h2>

        <p>
          Welcome to The Olive Table, where every meal
          tells a story. We believe that great food brings
          people together and creates beautiful memories.
        </p>

        <p>
          Our chefs use fresh ingredients and carefully
          selected flavours to create delicious dishes
          that make every visit special.
        </p>

        <div className="about-info">
          <div>
            <h3>10+</h3>
            <span>Years of Experience</span>
          </div>

          <div>
            <h3>100%</h3>
            <span>Fresh Ingredients</span>
          </div>
        </div>

        <a href="#menu" className="about-btn">
          Explore Our Menu →
        </a>

      </div>

    </section>
  );
}

export default About;
