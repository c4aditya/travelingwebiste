import { useEffect, useMemo, useState } from "react";
import { FiArrowLeft, FiChevronDown, FiChevronUp, FiClock } from "react-icons/fi";
import { IoAirplaneOutline } from "react-icons/io5";
import { MdSwapHoriz } from "react-icons/md";
import {
  TRAVEL_CLASSES,
  extractTimeOnly,
  formatDuration,
  searchFlights,
} from "../../utils/flightApi.js";
import "./FlightsPage.css";

function getDepartureHour(flightItem) {
  const timeStr = flightItem.flights?.[0]?.departure_airport?.time;
  const hhmm = extractTimeOnly(timeStr);
  const hour = Number.parseInt(hhmm.split(":")[0], 10);
  return Number.isNaN(hour) ? null : hour;
}

function getAirlineName(flightItem) {
  return flightItem.flights?.[0]?.airline || "Unknown Airline";
}

function formatINR(price) {
  if (price === undefined || price === null) return "N/A";
  return `₹${Number(price).toLocaleString("en-IN")}`;
}

export default function FlightsPage({ initialQuery, onSearch, onBackHome }) {
  const [formState, setFormState] = useState(initialQuery);
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [sortBy, setSortBy] = useState("best");
  const [stopFilters, setStopFilters] = useState([]);
  const [timeFilters, setTimeFilters] = useState([]);
  const [airlineFilters, setAirlineFilters] = useState([]);
  const [expandedCards, setExpandedCards] = useState({});
  const [selectedFlightId, setSelectedFlightId] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    async function loadFlights() {
      try {
        const results = await searchFlights(initialQuery);
        if (!isCancelled) {
          setFlights(results);
        }
      } catch (err) {
        if (!isCancelled) {
          setFlights([]);
          setError(err.message || "Failed to fetch flights.");
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    loadFlights();
    return () => {
      isCancelled = true;
    };
  }, [initialQuery]);

  const availableAirlines = useMemo(() => {
    const counts = new Map();
    flights.forEach((item) => {
      const name = getAirlineName(item);
      counts.set(name, (counts.get(name) || 0) + 1);
    });
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [flights]);

  const sortStats = useMemo(() => {
    if (flights.length === 0) {
      return { best: null, cheapest: null, fastest: null };
    }
    const bestItem = flights[0];
    const cheapestItem = [...flights].sort(
      (a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER)
    )[0];
    const fastestItem = [...flights].sort(
      (a, b) =>
        (a.total_duration ?? Number.MAX_SAFE_INTEGER) -
        (b.total_duration ?? Number.MAX_SAFE_INTEGER)
    )[0];

    return {
      best: bestItem,
      cheapest: cheapestItem,
      fastest: fastestItem,
    };
  }, [flights]);

  const filteredAndSortedFlights = useMemo(() => {
    const filtered = flights.filter((item) => {
      const segments = item.flights || [];
      const stops = Math.max(0, segments.length - 1);

      if (stopFilters.length > 0) {
        const matchesStop =
          (stopFilters.includes("nonstop") && stops === 0) ||
          (stopFilters.includes("one_stop") && stops === 1) ||
          (stopFilters.includes("multi_stop") && stops >= 2);
        if (!matchesStop) return false;
      }

      if (timeFilters.length > 0) {
        const hour = getDepartureHour(item);
        const matchesTime =
          hour !== null &&
          ((timeFilters.includes("before_6") && hour < 6) ||
            (timeFilters.includes("daytime") && hour >= 6 && hour < 18) ||
            (timeFilters.includes("after_18") && hour >= 18));
        if (!matchesTime) return false;
      }

      if (airlineFilters.length > 0) {
        if (!airlineFilters.includes(getAirlineName(item))) {
          return false;
        }
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "cheapest") {
        return (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER);
      }
      if (sortBy === "fastest") {
        return (
          (a.total_duration ?? Number.MAX_SAFE_INTEGER) -
          (b.total_duration ?? Number.MAX_SAFE_INTEGER)
        );
      }
      return (a._order ?? 0) - (b._order ?? 0);
    });
  }, [flights, stopFilters, timeFilters, airlineFilters, sortBy]);

  function toggleFilter(value, list, setList) {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  function resetFilters() {
    setStopFilters([]);
    setTimeFilters([]);
    setAirlineFilters([]);
  }

  function toggleDetails(cardKey) {
    setExpandedCards((prev) => ({ ...prev, [cardKey]: !prev[cardKey] }));
  }

  function handleModifySubmit(e) {
    e.preventDefault();
    if (!formState.from.trim() || !formState.to.trim()) return;
    onSearch({
      ...formState,
      from: formState.from.trim(),
      to: formState.to.trim(),
      returnDate:
        formState.tripType === "round_trip"
          ? formState.returnDate >= formState.departureDate
            ? formState.returnDate
            : formState.departureDate
          : "",
    });
  }

  return (
    <div className="results-page">
      <header className="results-header">
        <div className="results-header-inner">
          <button type="button" className="back-home-btn" onClick={onBackHome}>
            <FiArrowLeft aria-hidden="true" />
            <span>Home</span>
          </button>

          <form className="modify-search-bar" onSubmit={handleModifySubmit}>
            <div className="modify-field">
              <label htmlFor="mod-trip-type">TRIP TYPE</label>
              <select
                id="mod-trip-type"
                value={formState.tripType}
                onChange={(e) => {
                  const nextType = e.target.value;
                  setFormState((prev) => ({
                    ...prev,
                    tripType: nextType,
                    returnDate:
                      nextType === "round_trip" && !prev.returnDate
                        ? prev.departureDate
                        : prev.returnDate,
                  }));
                }}
              >
                <option value="one_way">One Way</option>
                <option value="round_trip">Round Trip</option>
                <option value="multicity">Multicity</option>
              </select>
            </div>

            <div className="modify-field modify-route-group">
              <div>
                <label htmlFor="mod-from">FROM</label>
                <input
                  id="mod-from"
                  type="text"
                  value={formState.from}
                  onChange={(e) => setFormState((prev) => ({ ...prev, from: e.target.value }))}
                  required
                />
              </div>

              <button
                type="button"
                className="modify-swap-btn"
                onClick={() =>
                  setFormState((prev) => ({ ...prev, from: prev.to, to: prev.from }))
                }
                aria-label="Swap locations"
              >
                <MdSwapHoriz aria-hidden="true" />
              </button>

              <div>
                <label htmlFor="mod-to">TO</label>
                <input
                  id="mod-to"
                  type="text"
                  value={formState.to}
                  onChange={(e) => setFormState((prev) => ({ ...prev, to: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div className="modify-field">
              <label htmlFor="mod-dep-date">DEPARTURE DATE</label>
              <input
                id="mod-dep-date"
                type="date"
                value={formState.departureDate}
                onChange={(e) => {
                  const nextDate = e.target.value;
                  setFormState((prev) => ({
                    ...prev,
                    departureDate: nextDate,
                    returnDate:
                      prev.returnDate && prev.returnDate < nextDate ? nextDate : prev.returnDate,
                  }));
                }}
                required
              />
            </div>

            <div className="modify-field">
              <label htmlFor="mod-ret-date">RETURN DATE</label>
              {formState.tripType === "round_trip" ? (
                <input
                  id="mod-ret-date"
                  type="date"
                  min={formState.departureDate}
                  value={formState.returnDate || formState.departureDate}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, returnDate: e.target.value }))
                  }
                />
              ) : (
                <button
                  type="button"
                  className="add-return-btn"
                  onClick={() =>
                    setFormState((prev) => ({
                      ...prev,
                      tripType: "round_trip",
                      returnDate: prev.returnDate || prev.departureDate,
                    }))
                  }
                >
                  Add return date
                </button>
              )}
            </div>

            <div className="modify-field">
              <label htmlFor="mod-travellers">TRAVELLERS</label>
              <select
                id="mod-travellers"
                value={formState.travellers}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, travellers: Number(e.target.value) }))
                }
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Traveller" : "Travellers"}
                  </option>
                ))}
              </select>
            </div>

            <div className="modify-field">
              <label htmlFor="mod-class">CLASS</label>
              <select
                id="mod-class"
                value={formState.travelClass}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, travelClass: e.target.value }))
                }
              >
                {TRAVEL_CLASSES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="modify-search-btn" disabled={loading}>
              {loading ? "SEARCHING..." : "SEARCH"}
            </button>
          </form>
        </div>

        {formState.tripType === "multicity" && (
          <div className="modify-multicity-row">
            <div className="modify-field">
              <label htmlFor="mod-second-from">FLIGHT 2 FROM</label>
              <input
                id="mod-second-from"
                type="text"
                value={formState.secondFrom}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, secondFrom: e.target.value }))
                }
              />
            </div>
            <div className="modify-field">
              <label htmlFor="mod-second-to">FLIGHT 2 TO</label>
              <input
                id="mod-second-to"
                type="text"
                value={formState.secondTo}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, secondTo: e.target.value }))
                }
              />
            </div>
            <div className="modify-field">
              <label htmlFor="mod-second-date">FLIGHT 2 DATE</label>
              <input
                id="mod-second-date"
                type="date"
                min={formState.departureDate}
                value={formState.secondDate}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, secondDate: e.target.value }))
                }
              />
            </div>
          </div>
        )}
      </header>

      <main className="results-layout">
        <aside className="filters-sidebar">
          <div className="filters-header">
            <h2>FILTERS</h2>
            <button type="button" className="filters-reset-btn" onClick={resetFilters}>
              Reset
            </button>
          </div>

          <div className="filter-group">
            <h3>Stops</h3>
            <label className="filter-checkbox">
              <input
                type="checkbox"
                checked={stopFilters.includes("nonstop")}
                onChange={() => toggleFilter("nonstop", stopFilters, setStopFilters)}
              />
              <span>Non-stop</span>
            </label>
            <label className="filter-checkbox">
              <input
                type="checkbox"
                checked={stopFilters.includes("one_stop")}
                onChange={() => toggleFilter("one_stop", stopFilters, setStopFilters)}
              />
              <span>1 Stop</span>
            </label>
            <label className="filter-checkbox">
              <input
                type="checkbox"
                checked={stopFilters.includes("multi_stop")}
                onChange={() => toggleFilter("multi_stop", stopFilters, setStopFilters)}
              />
              <span>2+ Stops</span>
            </label>
          </div>

          <div className="filter-group">
            <h3>Departure Time</h3>
            <label className="filter-checkbox">
              <input
                type="checkbox"
                checked={timeFilters.includes("before_6")}
                onChange={() => toggleFilter("before_6", timeFilters, setTimeFilters)}
              />
              <span>Depart Before 6 AM</span>
            </label>
            <label className="filter-checkbox">
              <input
                type="checkbox"
                checked={timeFilters.includes("daytime")}
                onChange={() => toggleFilter("daytime", timeFilters, setTimeFilters)}
              />
              <span>6 AM – 6 PM</span>
            </label>
            <label className="filter-checkbox">
              <input
                type="checkbox"
                checked={timeFilters.includes("after_18")}
                onChange={() => toggleFilter("after_18", timeFilters, setTimeFilters)}
              />
              <span>Depart After 6 PM</span>
            </label>
          </div>

          {availableAirlines.length > 0 && (
            <div className="filter-group">
              <h3>Airlines</h3>
              {availableAirlines.map(({ name, count }) => (
                <label key={name} className="filter-checkbox">
                  <input
                    type="checkbox"
                    checked={airlineFilters.includes(name)}
                    onChange={() => toggleFilter(name, airlineFilters, setAirlineFilters)}
                  />
                  <span>{name}</span>
                  <small>({count})</small>
                </label>
              ))}
            </div>
          )}
        </aside>

        <section className="results-main">
          <div className="sort-bar">
            <div className="sort-tabs">
              <button
                type="button"
                className={`sort-tab ${sortBy === "best" ? "active" : ""}`}
                onClick={() => setSortBy("best")}
              >
                <span className="sort-title">BEST</span>
                <span className="sort-meta">
                  {sortStats.best
                    ? `${formatINR(sortStats.best.price)} | ${formatDuration(sortStats.best.total_duration)}`
                    : "--"}
                </span>
              </button>

              <button
                type="button"
                className={`sort-tab ${sortBy === "cheapest" ? "active" : ""}`}
                onClick={() => setSortBy("cheapest")}
              >
                <span className="sort-title">CHEAPEST</span>
                <span className="sort-meta">
                  {sortStats.cheapest
                    ? `${formatINR(sortStats.cheapest.price)} | ${formatDuration(sortStats.cheapest.total_duration)}`
                    : "--"}
                </span>
              </button>

              <button
                type="button"
                className={`sort-tab ${sortBy === "fastest" ? "active" : ""}`}
                onClick={() => setSortBy("fastest")}
              >
                <span className="sort-title">FASTEST</span>
                <span className="sort-meta">
                  {sortStats.fastest
                    ? `${formatINR(sortStats.fastest.price)} | ${formatDuration(sortStats.fastest.total_duration)}`
                    : "--"}
                </span>
              </button>
            </div>

            <span className="results-count">
              {loading ? "Loading flights..." : `${filteredAndSortedFlights.length} flights found`}
            </span>
          </div>

          <div className="columns-header">
            <span>AIRLINES</span>
            <span>DEPARTURE</span>
            <span>DURATION</span>
            <span>ARRIVE</span>
            <span>PRICE</span>
          </div>

          {loading && (
            <div className="results-state-card">
              <p>Fetching live flights for {initialQuery.from} → {initialQuery.to}...</p>
            </div>
          )}

          {!loading && error && (
            <div className="results-state-card results-error-card" role="alert">
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && filteredAndSortedFlights.length === 0 && (
            <div className="results-state-card">
              <p>No flights match your current filters.</p>
            </div>
          )}

          {!loading && !error && filteredAndSortedFlights.length > 0 && (
            <div className="flight-cards-stack">
              {filteredAndSortedFlights.map((item, index) => {
                const cardKey = item.departure_token || `${item._order}-${index}`;
                const segments = item.flights || [];
                const firstLeg = segments[0];
                const lastLeg = segments[segments.length - 1];
                const stops = Math.max(0, segments.length - 1);
                const isExpanded = Boolean(expandedCards[cardKey]);
                const logoSrc = item.airline_logo || firstLeg?.airline_logo;

                return (
                  <article key={cardKey} className="flight-card">
                    <div className="flight-card-grid">
                      <div className="flight-airline-col">
                        {logoSrc ? (
                          <img
                            src={logoSrc}
                            alt={firstLeg?.airline || "Airline"}
                            className="airline-logo"
                          />
                        ) : (
                          <span className="airline-logo-fallback">
                            <IoAirplaneOutline aria-hidden="true" />
                          </span>
                        )}
                        <div>
                          <strong className="airline-name">
                            {firstLeg?.airline || "Airline"}
                          </strong>
                          <span className="flight-number">
                            {firstLeg?.flight_number || ""}
                          </span>
                        </div>
                      </div>

                      <div className="flight-time-col">
                        <strong className="time-value">
                          {extractTimeOnly(firstLeg?.departure_airport?.time)}
                        </strong>
                        <span className="airport-code">
                          {firstLeg?.departure_airport?.id || ""}
                        </span>
                        <span className="airport-name">
                          {firstLeg?.departure_airport?.name || ""}
                        </span>
                      </div>

                      <div className="flight-duration-col">
                        <span className="duration-text">
                          {formatDuration(item.total_duration)}
                        </span>
                        <div className="route-line">
                          <span className="route-dot" />
                          <span className="route-bar" />
                          <span className="route-dot" />
                        </div>
                        <span className={`stops-label ${stops === 0 ? "nonstop" : ""}`}>
                          {stops === 0 ? "Nonstop" : `${stops} stop${stops > 1 ? "s" : ""}`}
                        </span>
                      </div>

                      <div className="flight-time-col">
                        <strong className="time-value">
                          {extractTimeOnly(lastLeg?.arrival_airport?.time)}
                        </strong>
                        <span className="airport-code">
                          {lastLeg?.arrival_airport?.id || ""}
                        </span>
                        <span className="airport-name">
                          {lastLeg?.arrival_airport?.name || ""}
                        </span>
                      </div>

                      <div className="flight-price-col">
                        <strong className="price-value">{formatINR(item.price)}</strong>
                        <button
                          type="button"
                          className={`book-now-btn ${selectedFlightId === cardKey ? "selected" : ""}`}
                          onClick={() => setSelectedFlightId(cardKey)}
                        >
                          {selectedFlightId === cardKey ? "Selected" : "Book Now"}
                        </button>
                      </div>
                    </div>

                    <div className="flight-card-footer">
                      <button
                        type="button"
                        className="details-toggle-btn"
                        onClick={() => toggleDetails(cardKey)}
                      >
                        <span>Flight Details</span>
                        {isExpanded ? (
                          <FiChevronUp aria-hidden="true" />
                        ) : (
                          <FiChevronDown aria-hidden="true" />
                        )}
                      </button>

                      {item.type && <span className="trip-type-badge">{item.type}</span>}
                    </div>

                    {isExpanded && (
                      <div className="flight-details-drawer">
                        {segments.map((leg, segIdx) => (
                          <div key={`${cardKey}-seg-${segIdx}`} className="segment-row">
                            <div className="segment-main">
                              <strong>
                                {leg.airline} ({leg.flight_number})
                              </strong>
                              <span>
                                {leg.departure_airport?.id} {extractTimeOnly(leg.departure_airport?.time)} →{" "}
                                {leg.arrival_airport?.id} {extractTimeOnly(leg.arrival_airport?.time)}
                              </span>
                            </div>
                            <div className="segment-sub">
                              <span>
                                <FiClock aria-hidden="true" /> {formatDuration(leg.duration)}
                              </span>
                              {leg.airplane && <span>{leg.airplane}</span>}
                              {leg.travel_class && <span>{leg.travel_class}</span>}
                              {leg.legroom && <span>Legroom: {leg.legroom}</span>}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
