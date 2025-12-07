import React from "react";
import "../../assets/userstyle/landing.css";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  const handleShopBtn = () => {
    navigate("/ProductCategory");
    
  }
  return (
    <section className="hero">
      <div className="hero-content">
        <h3>Feeling Unwell or in Pain?</h3>
        <h1>
          Get the <span>Care You Deserve!</span>
        </h1>
        <p>
          At <strong>La Louresa Farmacia</strong>, we’re here to help you heal
          faster with trusted medicines, expert advice, and compassionate
          service — because your health is our top priority.
        </p>
        <button className="shop-btn" onClick={handleShopBtn}>SHOP NOW</button>
      </div>
    </section>
  );
}

export default Hero;
