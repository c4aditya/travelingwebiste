import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import "./HotelsSection.css";

const HOTEL_LOCATIONS = [
  "All",
  "Nainital",
  "Jaipur",
  "Manali",
  "Goa",
  "Udaipur",
  "Shimla",
  "Rishikesh",
];

const HOTELS = [
  {
    id: "nainital-lake-view",
    name: "The Lakeview Retreat",
    location: "Nainital",
    rating: 4.7,
    reviews: 318,
    image: "/images/hotel-nainital-1.jpg",
  },
  {
    id: "nainital-pine-hills",
    name: "Pine Hills Boutique Resort",
    location: "Nainital",
    rating: 4.5,
    reviews: 204,
    image: "/images/hotel-nainital-2.jpg",
  },
  {
    id: "jaipur-rajputana-palace",
    name: "Rajputana Heritage Palace",
    location: "Jaipur",
    rating: 4.8,
    reviews: 492,
    image: "/images/hotel-jaipur-1.jpg",
  },
  {
    id: "jaipur-pink-haveli",
    name: "Pink City Royal Haveli",
    location: "Jaipur",
    rating: 4.6,
    reviews: 276,
    image: "/images/hotel-jaipur-2.jpg",
  },
  {
    id: "manali-snow-cedar",
    name: "Snow Cedar Mountain Lodge",
    location: "Manali",
    rating: 4.7,
    reviews: 341,
    image: "/images/hotel-manali-1.jpg",
  },
  {
    id: "goa-azure-coast",
    name: "Azure Coast Beach Resort",
    location: "Goa",
    rating: 4.8,
    reviews: 528,
    image: "/images/hotel-goa-1.jpg",
  },
  {
    id: "udaipur-pichola-grand",
    name: "Lake Pichola Grand Hotel",
    location: "Udaipur",
    rating: 4.9,
    reviews: 410,
    image: "/images/hotel-udaipur-1.jpg",
  },
  {
    id: "shimla-colonial-heights",
    name: "Colonial Heights Manor",
    location: "Shimla",
    rating: 4.6,
    reviews: 259,
    image: "/images/hotel-shimla-1.jpg",
  },
  {
    id: "rishikesh-ganga-breeze",
    name: "Ganga Breeze Riverside Resort",
    location: "Rishikesh",
    rating: 4.7,
    reviews: 312,
    image: "/images/package-rishikesh.jpg",
  },
];

function RatingStars({ rating }) {
  const fullStars = Math.round(rating);
  return (
    <div className="hotel-rating" aria-label={`Rated ${rating} out of 5`}>
      <span className="hotel-stars" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <FaStar
            key={star}
            className={star <= fullStars ? "star-filled" : "star-empty"}
          />
        ))}
      </span>
      <span className="hotel-rating-score">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function HotelsSection() {
  const [selectedLocation, setSelectedLocation] = useState("All");

  const filteredHotels =
    selectedLocation === "All"
      ? HOTELS
      : HOTELS.filter((hotel) => hotel.location === selectedLocation);

  return (
    <section className="hotels-section" id="hotels">
      <div className="hotels-container">
        <div className="hotels-header">
          <h2 className="hotels-heading">Find an Hotel near you</h2>
          <p className="hotels-subtext">
            Explore top-rated stays across India&apos;s favorite tourist
            destinations and request the best price directly.
          </p>
        </div>

        <div
          className="hotels-filters"
          role="tablist"
          aria-label="Filter hotels by tourist place"
        >
          {HOTEL_LOCATIONS.map((location) => (
            <button
              key={location}
              type="button"
              role="tab"
              aria-selected={selectedLocation === location}
              className={`hotels-filter-btn ${
                selectedLocation === location ? "active" : ""
              }`}
              onClick={() => setSelectedLocation(location)}
            >
              {location}
            </button>
          ))}
        </div>

        <div className="hotels-grid">
          {filteredHotels.map((hotel) => (
            <article key={hotel.id} className="hotel-card">
              <div className="hotel-image-wrap">
                <img
                  src={hotel.image}
                  alt={`${hotel.name} in ${hotel.location}`}
                  className="hotel-image"
                  loading="lazy"
                />
                <span className="hotel-image-location">
                  <FiMapPin aria-hidden="true" />
                  {hotel.location}
                </span>
              </div>

              <div className="hotel-card-body">
                <h3 className="hotel-name">{hotel.name}</h3>

                <div className="hotel-meta-row">
                  <RatingStars rating={hotel.rating} />
                </div>

                <p className="hotel-reviews-text">
                  {hotel.reviews} verified guest reviews
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
