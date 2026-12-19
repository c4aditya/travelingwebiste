import { useState } from "react";
import {
  FiArrowRight,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiHeadphones,
  FiShield,
  FiTag,
} from "react-icons/fi";
import "./Offers.css";

// Only these 5 category buttons are displayed, as requested.
const OFFER_CATEGORIES = [
  { id: "hotel", label: "Hotel" },
  { id: "holidays", label: "Holidays" },
  { id: "bus", label: "Bus" },
  { id: "cab", label: "Cab" },
  { id: "flights", label: "Flights" },
];

// Add future offer banners here — the slider arrows and category filters
// update automatically when more banners are appended.
const OFFERS = [
  {
    id: "hotel-exclusive-1",
    category: "hotel",
    image: "/images/offer-hotel.jpg",
    imageAlt: "Luxury heritage hotel pool overlooking green hills",
    headlineStart: "Flat 20% Off",
    headlineAccent: "Hotel Stays",
    headlineEnd: "Across Top Places!",
    features: [
      { id: "price", icon: "tag", line1: "Best Price", line2: "Guaranteed" },
      { id: "verified", icon: "shield", line1: "Verified", line2: "Top Hotels" },
      { id: "fee", icon: "check", line1: "Instant", line2: "Booking Deal" },
      { id: "support", icon: "support", line1: "24/7", line2: "Travel Support" },
    ],
    ctaLabel: "Book Now",
    validity: "Valid till : 31st Dec 2026",
    targetSection: "#hotels",
  },
];

function FeatureIcon({ type }) {
  switch (type) {
    case "tag":
      return <FiTag aria-hidden="true" />;
    case "shield":
      return <FiShield aria-hidden="true" />;
    case "check":
      return <FiCheckCircle aria-hidden="true" />;
    case "support":
      return <FiHeadphones aria-hidden="true" />;
    default:
      return <FiCheckCircle aria-hidden="true" />;
  }
}

export default function Offers() {
  const [activeCategory, setActiveCategory] = useState("hotel");
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredOffers = OFFERS.filter(
    (offer) => offer.category === activeCategory
  );

  const canSlide = filteredOffers.length > 1;
  const currentOffer = filteredOffers[activeIndex] || filteredOffers[0] || null;

  const activeCategoryLabel =
    OFFER_CATEGORIES.find((cat) => cat.id === activeCategory)?.label || "Hotel";

  function handleCategoryChange(categoryId) {
    setActiveCategory(categoryId);
    setActiveIndex(0);
  }

  function handlePrev() {
    if (!canSlide) return;
    setActiveIndex((prev) =>
      prev === 0 ? filteredOffers.length - 1 : prev - 1
    );
  }

  function handleNext() {
    if (!canSlide) return;
    setActiveIndex((prev) =>
      prev === filteredOffers.length - 1 ? 0 : prev + 1
    );
  }

  function handleOfferAction(offer) {
    if (offer.targetSection) {
      const target = document.querySelector(offer.targetSection);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  return (
    <section className="offers-section" id="offers">
      <div className="offers-container">
        <h2 className="offers-heading">Exclusive Offers</h2>

        <div
          className="offers-tabs"
          role="tablist"
          aria-label="Offer categories"
        >
          {OFFER_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              className={`offers-tab-btn ${
                activeCategory === category.id ? "active" : ""
              }`}
              onClick={() => handleCategoryChange(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="offers-carousel">
          <button
            type="button"
            className="offers-nav-btn offers-nav-prev"
            onClick={handlePrev}
            disabled={!canSlide}
            aria-label="Previous offer banner"
          >
            <FiChevronLeft aria-hidden="true" />
          </button>

          {currentOffer ? (
            <article className="offer-banner">
              <div className="offer-banner-media">
                <img
                  src={currentOffer.image}
                  alt={currentOffer.imageAlt}
                  className="offer-banner-image"
                />
                <div className="offer-banner-fade" aria-hidden="true" />
              </div>

              <div className="offer-banner-content">
                <div className="offer-banner-text">
                  <h3 className="offer-banner-title">
                    <span className="offer-title-white">
                      {currentOffer.headlineStart}
                    </span>
                    <span className="offer-title-row">
                      <span className="offer-title-accent">
                        {currentOffer.headlineAccent}
                      </span>{" "}
                      <span className="offer-title-white">
                        {currentOffer.headlineEnd}
                      </span>
                    </span>
                  </h3>
                </div>

                <div className="offer-banner-features">
                  {currentOffer.features.map((feature) => (
                    <div key={feature.id} className="offer-feature-item">
                      <span className="offer-feature-icon">
                        <FeatureIcon type={feature.icon} />
                      </span>
                      <span className="offer-feature-label">
                        <span>{feature.line1}</span>
                        <span>{feature.line2}</span>
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="offer-banner-cta"
                  onClick={() => handleOfferAction(currentOffer)}
                  title={currentOffer.validity}
                >
                  <span>{currentOffer.ctaLabel}</span>
                  <FiArrowRight aria-hidden="true" />
                </button>
              </div>
            </article>
          ) : (
            <div className="offers-empty-state">
              <p>
                New {activeCategoryLabel} offers are coming soon. Please check
                back shortly.
              </p>
            </div>
          )}

          <button
            type="button"
            className="offers-nav-btn offers-nav-next"
            onClick={handleNext}
            disabled={!canSlide}
            aria-label="Next offer banner"
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
