import { useState } from "react";
import { FiClock, FiMapPin } from "react-icons/fi";
import "./PackagesSection.css";

const PACKAGE_FILTERS = [
  "All",
  "Hills",
  "Heritage",
  "Beach",
  "Adventure",
  "Nature",
];

const PACKAGES = [
  {
    id: "kashmir-valley",
    title: "Kashmir Valley Tour",
    location: "Srinagar, Kashmir",
    category: "Hills",
    duration: "5 Days / 4 Nights",
    description:
      "Shikara rides on Dal Lake, Gulmarg snow views, and Pahalgam valleys.",
    image: "/images/package-kashmir.jpg",
  },
  {
    id: "kerala-backwaters",
    title: "Kerala Backwaters Escape",
    location: "Alleppey, Kerala",
    category: "Nature",
    duration: "4 Days / 3 Nights",
    description:
      "Traditional houseboat stay, palm-lined canals, and Munnar tea gardens.",
    image: "/images/package-kerala.jpg",
  },
  {
    id: "ladakh-road-trip",
    title: "Ladakh Road Trip",
    location: "Leh, Ladakh",
    category: "Adventure",
    duration: "6 Days / 5 Nights",
    description:
      "Pangong Lake sunrise, Nubra Valley dunes, and high mountain passes.",
    image: "/images/package-ladakh.jpg",
  },
  {
    id: "rishikesh-adventure",
    title: "Rishikesh Adventure Camp",
    location: "Rishikesh, Uttarakhand",
    category: "Adventure",
    duration: "3 Days / 2 Nights",
    description:
      "River rafting on the Ganga, riverside camping, and evening aarti.",
    image: "/images/package-rishikesh.jpg",
  },
  {
    id: "goa-beach-escape",
    title: "Goa Tropical Beach Escape",
    location: "North & South Goa",
    category: "Beach",
    duration: "4 Days / 3 Nights",
    description:
      "Golden coastline, water sports, sunset cruises, and vibrant beach cafes.",
    image: "/images/hotel-goa-1.jpg",
  },
  {
    id: "jaipur-heritage-tour",
    title: "Royal Jaipur Heritage Tour",
    location: "Jaipur, Rajasthan",
    category: "Heritage",
    duration: "3 Days / 2 Nights",
    description:
      "Amber Fort, Hawa Mahal, City Palace, and colourful Rajasthani bazaars.",
    image: "/images/hotel-jaipur-1.jpg",
  },
  {
    id: "manali-snow-escape",
    title: "Manali Snow & Pine Escape",
    location: "Manali, Himachal",
    category: "Hills",
    duration: "5 Days / 4 Nights",
    description:
      "Solang Valley adventure, Rohtang pass views, and cozy hillside stays.",
    image: "/images/hotel-manali-1.jpg",
  },
  {
    id: "udaipur-lakes-tour",
    title: "Udaipur City of Lakes Tour",
    location: "Udaipur, Rajasthan",
    category: "Heritage",
    duration: "3 Days / 2 Nights",
    description:
      "Lake Pichola boat rides, royal palaces, and sunset views over the ghats.",
    image: "/images/hotel-udaipur-1.jpg",
  },
  {
    id: "nainital-lake-retreat",
    title: "Nainital Lake & Hills Retreat",
    location: "Nainital, Uttarakhand",
    category: "Nature",
    duration: "3 Days / 2 Nights",
    description:
      "Boating on Naini Lake, Snow View Point, and peaceful Kumaon pine trails.",
    image: "/images/hotel-nainital-1.jpg",
  },
];

export default function PackagesSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPackages =
    selectedCategory === "All"
      ? PACKAGES
      : PACKAGES.filter((pkg) => pkg.category === selectedCategory);

  return (
    <section className="packages-section" id="packages">
      <div className="packages-container">
        <div className="packages-header">
          <h2 className="packages-heading">Travel Packages</h2>
          <p className="packages-subtext">
            Curated holiday packages across India&apos;s most scenic
            destinations.
          </p>
        </div>

        <div
          className="packages-filters"
          role="tablist"
          aria-label="Filter travel packages"
        >
          {PACKAGE_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={selectedCategory === filter}
              className={`packages-filter-btn ${
                selectedCategory === filter ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="packages-grid">
          {filteredPackages.map((pkg) => (
            <article key={pkg.id} className="package-card">
              <div className="package-image-wrap">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="package-image"
                  loading="lazy"
                />
                <span className="package-image-location">
                  <FiMapPin aria-hidden="true" />
                  {pkg.location}
                </span>
              </div>

              <div className="package-card-body">
                <h3 className="package-name">{pkg.title}</h3>
                <p className="package-duration">
                  <FiClock aria-hidden="true" />
                  {pkg.duration}
                </p>
                <p className="package-description">{pkg.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
