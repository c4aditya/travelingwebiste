import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./ReviewsSection.css";

const REVIEWS = [
  {
    id: "rev-1",
    name: "Rahul Sharma",
    rating: 5,
    message:
      "Smooth booking experience for our Nainital trip. The lakeview hotel was spotless and the service exceeded our expectations.",
  },
  {
    id: "rev-2",
    name: "Priya Verma",
    rating: 5,
    message:
      "Our Jaipur heritage package was well organized from start to finish. Every sight and stay was comfortable and memorable.",
  },
  {
    id: "rev-3",
    name: "Ankit Patel",
    rating: 4,
    message:
      "Booked a Goa getaway through this site and got great hotel options with clear details. Would definitely book again.",
  },
  {
    id: "rev-4",
    name: "Neha Kapoor",
    rating: 5,
    message:
      "The Manali snow trip was magical! Transfers, hillside lodge, and itinerary timing were handled effortlessly.",
  },
  {
    id: "rev-5",
    name: "Vikram Singh",
    rating: 5,
    message:
      "Loved the Udaipur lakeside stay and boat ride. Clean interface, fast support, and reliable hotel recommendations.",
  },
  {
    id: "rev-6",
    name: "Sneha Joshi",
    rating: 4,
    message:
      "Our Rishikesh adventure weekend was super fun and hassle-free. Great rafting arrangements and peaceful riverside camp.",
  },
];

const VISIBLE_COUNT = 3;

function ReviewStars({ rating }) {
  return (
    <div className="review-rating" aria-label={`Rated ${rating} out of 5`}>
      <span className="review-stars" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <FaStar
            key={star}
            className={star <= rating ? "review-star-filled" : "review-star-empty"}
          />
        ))}
      </span>
      <span className="review-rating-value">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function ReviewsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const maxStartIndex = Math.max(0, REVIEWS.length - VISIBLE_COUNT);

  const visibleReviews = REVIEWS.slice(startIndex, startIndex + VISIBLE_COUNT);

  function handlePrev() {
    setStartIndex((prev) => (prev === 0 ? maxStartIndex : prev - 1));
  }

  function handleNext() {
    setStartIndex((prev) => (prev >= maxStartIndex ? 0 : prev + 1));
  }

  return (
    <section className="reviews-section" id="reviews">
      <div className="reviews-container">
        <div className="reviews-header">
          <div>
            <h2 className="reviews-heading">Reviews &amp; Ratings</h2>
            <p className="reviews-subtext">
              See what travellers say about their hotels and holiday packages.
            </p>
          </div>

          <div className="reviews-controls">
            <button
              type="button"
              className="reviews-nav-btn"
              onClick={handlePrev}
              aria-label="Previous reviews"
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className="reviews-nav-btn"
              onClick={handleNext}
              aria-label="Next reviews"
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="reviews-grid">
          {visibleReviews.map((review) => (
            <article key={review.id} className="review-card">
              <h3 className="review-user-name">{review.name}</h3>
              <ReviewStars rating={review.rating} />
              <p className="review-message">{review.message}</p>
            </article>
          ))}
        </div>

        <div className="reviews-dots" aria-label="Review slider position">
          {Array.from({ length: maxStartIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`reviews-dot ${idx === startIndex ? "active" : ""}`}
              onClick={() => setStartIndex(idx)}
              aria-label={`Show reviews starting at ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
