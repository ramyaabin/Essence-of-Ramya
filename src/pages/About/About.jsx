import React from "react";
import "./About.css";
import { Award, Heart, Leaf, Users } from "lucide-react";
import Ramya from "./Ramya.jpg";

const About = () => {
  // Core values data
  const values = [
    {
      icon: <Heart className="value-icon" />,
      title: "Customer First",
      description: "Your satisfaction and happiness are our top priorities",
    },
    {
      icon: <Leaf className="value-icon" />,
      title: "Natural Ingredients",
      description: "We use only the finest natural and organic ingredients",
    },
    {
      icon: <Award className="value-icon" />,
      title: "Quality Assured",
      description: "Every product meets our highest quality standards",
    },
    {
      icon: <Users className="value-icon" />,
      title: "Community Driven",
      description: "Built by women, for women, with love and care",
    },
  ];

  return (
    <div className="about-page">
      {/* About Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1 className="about-hero-title">About Essence of Ramya</h1>
          <p className="about-hero-subtitle">
            Empowering women through premium beauty products
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-content-grid">
            <div className="about-text">
              <h2 className="section-title">Our Story</h2>
              <p className="section-paragraph">
                Essence of Ramya was founded in 2020 with a simple mission: to
                provide women with access to premium, natural beauty products
                that enhance their natural beauty without compromise.
              </p>
              <p className="section-paragraph">
                What started as a small passion project has grown into a
                thriving community of beauty enthusiasts who believe that
                self-care is not a luxury, but a necessity. We carefully curate
                each product to ensure it meets our strict standards for
                quality, effectiveness, and sustainability.
              </p>
              <p className="section-paragraph">
                Today, we're proud to serve thousands of customers worldwide,
                helping them discover products that make them feel confident,
                beautiful, and empowered.
              </p>
            </div>
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&h=600&fit=crop"
                alt="Beauty products"
                className="about-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="values-section">
        <div className="about-container">
          <h2 className="section-title text-center">Our Values</h2>
          <p className="values-subtitle">
            These principles guide everything we do
          </p>

          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon-wrapper">{value.icon}</div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="about-container">
          <div className="mission-content">
            <h2 className="section-title text-center">Our Mission</h2>
            <p className="mission-text">
              To empower women to embrace their natural beauty through carefully
              curated, high-quality beauty products that are both effective and
              sustainable. We believe that every woman deserves to feel
              confident and beautiful in her own skin.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="about-container">
          <h2 className="section-title text-center">Meet Our Team</h2>
          <div className="team-grid">
            {/* Founder & CEO */}
            <div className="team-member">
              <img
                src={Ramya}
                alt="Ramya Mercy Rajan - Founder & CEO"
                className="team-image"
              />
              <h4 className="team-name">Ramya Mercy Rajan</h4>
              <p className="team-role">Founder & CEO</p>
            </div>

            {/* Head of Product */}
            <div className="team-member">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop"
                alt="Team member"
                className="team-image"
              />
              <h4 className="team-name">Emily Chen</h4>
              <p className="team-role">Head of Product</p>
            </div>

            {/* Creative Director */}
            <div className="team-member">
              <img
                src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=300&h=300&fit=crop"
                alt="Team member"
                className="team-image"
              />
              <h4 className="team-name">Lisa Martinez</h4>
              <p className="team-role">Creative Director</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
