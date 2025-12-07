import React, { useState } from "react";
import "../../assets/userstyle/design.css";
import faqImage from "../../assets/images/faqsimgs.jpg";

const faqs = [
  {
    question: "SHIPPING & DELIVERY",
    answer:
      "We deliver within 3–5 business days. Tracking updates are sent via email.",
  },
  {
    question: "ITEM REPLACEMENT",
    answer:
      "Replacements are accepted within 7 days of delivery with valid proof of issue.",
  },
  {
    question: "PAYMENT METHODS",
    answer:
      "We accept GCash, debit, and credit cards for faster transactions.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        {/* Left Side */}
        <div className="faq-left">
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <p className="faq-subtitle">
            Find answers to common questions about shipping, returns, and more.
          </p>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`faq-card ${openIndex === index ? "active" : ""}`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="faq-question"
                >
                  <span>{faq.question}</span>
                  <span className="faq-toggle">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>
                <div
                  className={`faq-answer-wrapper ${
                    openIndex === index ? "open" : ""
                  }`}
                >
                  <p className="faq-answer">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side */}
        <div className="faq-right">
          <img src={faqImage} alt="FAQ illustration" className="faq-image" />
        </div>
      </div>
    </section>
  );
};

export default FAQ;
