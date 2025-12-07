import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Hero from "../../components/usercomponents/Hero";
import FaQs from "../../components/usercomponents/FaQs";
import "../../assets/userstyle/landing.css";
import ProductsForLanding from "../../pages/userpages/ProductsForLanding";
import TrendingProducts from "../../pages/userpages/trendingProducts"
import CTAimg from "../../assets/images/pharmacyads.png";
import CTAimg2 from "../../assets/images/smallimg2.png";
import CTAimg1 from "../../assets/images/smallimg1.png";
import { DividerWave } from "../../components/usercomponents/DividerDesign" ;


const Landing = () => {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const slider = document.querySelector(".slider-container");
    const prevBtn = document.querySelector(".slider-btn.prev");
    const nextBtn = document.querySelector(".slider-btn.next");

    if (!slider || !prevBtn || !nextBtn) return;

    const card = slider.querySelector(".custom-card");
    const gap = 16;
    const cardWidth = card ? card.offsetWidth + gap : 300;

    const scrollSlider = (direction = "next") => {
      const scrollAmount = direction === "next" ? cardWidth : -cardWidth;
      slider.scrollBy({ left: scrollAmount, behavior: "smooth" });
    };

    nextBtn.addEventListener("click", () => scrollSlider("next"));
    prevBtn.addEventListener("click", () => scrollSlider("prev"));

    return () => {
      nextBtn.removeEventListener("click", () => scrollSlider("next"));
      prevBtn.removeEventListener("click", () => scrollSlider("prev"));
    };
  }, []);

      const handleCategoryClick = (category) => {
        navigate("/ProductCategory", { state: { category } });
      };


  return (
    <>
       <div className="hero-section">
       <Hero />
       <DividerWave />
        </div>
          {/* Categories Section */}
      <section className="p-categories">
        <h2 className="p-categories-heading">Categories</h2>
        <p>Find what you're looking for</p>

        <div className="categories-container">
          <div
            className="card-link"
            onClick={() => handleCategoryClick("Vitamins")}
          >
            <div className="custom-card">
              <div className="card-body">
                <i className="bx bx-pill"></i>
                <h5 className="card-title">Vitamins</h5>
                <p>Boost health and immunity naturally.</p>
              </div>
            </div>
          </div>

          <div
            className="card-link"
            onClick={() => handleCategoryClick("Supplements")}
          >
            <div className="custom-card">
              <div className="card-body">
                <i className="bx bx-capsule"></i>
                <h5 className="card-title">Supplements</h5>
                <p>Maintain energy and wellness every day.</p>
              </div>
            </div>
          </div>

          <div className="card-link" onClick={() => handleCategoryClick("Oils")}>
            <div className="custom-card">
              <div className="card-body">
                <i class='bxr  bx-water-drop'></i> 
                <h5 className="card-title">Oils</h5>
                <p>Soothing and nourishing natural oils.</p>
              </div>
            </div>
          </div>

          <div
            className="card-link"
            onClick={() => handleCategoryClick("Baby & Mother Care")}
          >
            <div className="custom-card">
              <div className="card-body">
                <i class='bxr  bx-milk-bottle' ></i> 
                <h5 className="card-title">Baby & Mother Care</h5>
                <p>Gentle essentials for moms and babies.</p>
              </div>
            </div>
          </div>

          <div className="card-link" onClick={() => handleCategoryClick("Herbs")}>
            <div className="custom-card">
              <div className="card-body">
                <i className="bx bx-leaf"></i>
                <h5 className="card-title">Herbs</h5>
                <p>Nature-inspired remedies for everyday wellness.</p>
              </div>
            </div>
          </div>

          <div
            className="card-link"
            onClick={() => handleCategoryClick("Medical Devices")}
          >
            <div className="custom-card">
              <div className="card-body">
                <i className="bx bx-thermometer"></i>
                <h5 className="card-title">Medical Devices</h5>
                <p>Trusted tools for monitoring and treatment.</p>
              </div>
            </div>
          </div>

          <div
            className="card-link"
            onClick={() => handleCategoryClick("Personal Care")}
          >
            <div className="custom-card">
              <div className="card-body">
                <i className="bx bx-bath"></i>
                <h5 className="card-title">Personal Care</h5>
                <p>Essentials for hygiene and daily wellness.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

        {/* CTA */}
      <section className="cta-poster-section container my-4">
        <div className="row align-items-center">
          <div className="col-md-8">
            <img src={CTAimg} alt="Health Poster" className="img-fluid rounded main-img" />
          </div>
          <div className="col-md-4 d-flex flex-column justify-content-between">
            <img src={CTAimg2} alt="Small Poster 1" className="img-fluid mb-3 rounded small-img" />
            <img src={CTAimg1} alt="Small Poster 2" className="img-fluid rounded small-img" />
          </div>
        </div>
      </section>


     {/* WHAT’S NEW! Section */}
     <ProductsForLanding title="WHAT’S NEW!" />

     {/* MARQUEE Section */}
         <div className="promo-bar">
      <div className="marquee">
        <div className="marquee-content">
          <span>FREE SHIPPING ON ORDERS OVER ₱50000</span>
          <span>• CENTRUM FOR KIDS <button>SHOP NOW</button></span>
          <span>• GOREWARDS EXCLUSIVE PROMOS <button>SHOP NOW</button></span>
          <span>• LIVITY ADULT POWDER DRINK  <button>SHOP NOW</button></span>
          <span>• GLOW WITH FERN-C BEAUTY  <button>SHOP NOW</button></span>
          <span>• IMMUNITY BOOST SALE  <button>SHOP NOW</button></span>
        </div>
      </div>
    </div>

      {/* TRENDING THIS WEEK Section */}
     <TrendingProducts/>



      {/* Tutorial Section */}
   <section className="order-prescription container my-5">
      <div className="order-card d-flex flex-column flex-md-row align-items-center justify-content-between p-4 p-md-5">
        
        {/* Left Section */}
        <div className="left-side text-center text-md-start d-flex flex-column align-items-center align-items-md-start w-100">
          <div className="d-flex align-items-center justify-content-between w-100 mb-3">
            <div>
              <h5 className="fw-bold mb-1 text-dark">Order with Prescription</h5>
              <p className="text-muted mb-0 small">
                Upload prescription and we will deliver your medicines
              </p>
            </div>
          </div>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdy83wZy3N7WPwfxTlObBNakKqOJSAXbWD2RMzpveXQzMaM1w/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
            className="btn upload-btn mt-2" >
            <i className="bi bi-paperclip me-2"></i> Upload
          </a>
        </div>

        {/* Right Section (Desktop View) */}
        <div className="right-side mt-4 mt-md-0 ms-md-5 d-none d-md-block">
          <h6 className="fw-semibold mb-3 text-dark">How does this work?</h6>

          <div className="row g-3">
            <div className="col-6 d-flex align-items-start">
              <span className="step-number">1</span>
              <p className="mb-0 small text-dark">
                Upload a photo of your prescription
              </p>
            </div>

            <div className="col-6 d-flex align-items-start">
              <span className="step-number">3</span>
              <p className="mb-0 small text-dark">
                We will call you to confirm the medicines
              </p>
            </div>

            <div className="col-6 d-flex align-items-start">
              <span className="step-number">2</span>
              <p className="mb-0 small text-dark">
                Add delivery address and place the order
              </p>
            </div>

            <div className="col-6 d-flex align-items-start">
              <span className="step-number">4</span>
              <p className="mb-0 small text-dark">
                Sit back! Your medicines will be delivered to your doorstep
              </p>
            </div>
          </div>
        </div>

        {/* Accordion (Mobile View) */}
        <div className="accordion w-100 d-md-none mt-3">
          <div className="accordion-item border-0">
            <h6
              className="accordion-header"
              onClick={() => setIsExpanded(!isExpanded)}
              style={{ cursor: "pointer" }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <span className="fw-semibold text-dark">
                  How does this work?
                </span>
                <i
                  className={`bi bi-chevron-${isExpanded ? "up" : "down"} fs-5`}
                ></i>
              </div>
            </h6>

            {isExpanded && (
              <div className="accordion-body mt-3">
                <ol className="text-start small text-dark ps-3 mb-0">
                  <li>Upload a photo of your prescription</li>
                  <li>Add delivery address and place the order</li>
                  <li>We will call you to confirm the medicines</li>
                  <li>
                    Sit back! Your medicines will get delivered at your doorstep
                  </li>
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>

 
      {/* FAQ's Section*/}
      <FaQs/>
 
    </>
  );
};

export default Landing;
