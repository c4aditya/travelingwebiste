import { useEffect, useRef, useState } from "react";
import { FiCalendar, FiChevronDown } from "react-icons/fi";
import { MdSwapHoriz } from "react-icons/md";
import {
  TRAVEL_CLASSES,
  formatDateParts,
  getAirportSubtitle,
} from "../../utils/flightApi.js";
import "./Hero.css";

const HERO_VIDEO_URL =
  "https://upload.wikimedia.org/wikipedia/commons/b/b6/The_Himalayan_-_Mount_Everest_Base_Camp_trek_HD_Time_Lapse.webm?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original";

export default function Hero({ onSearch }) {
  const [tripType, setTripType] = useState("one_way");
  const [from, setFrom] = useState("Delhi");
  const [to, setTo] = useState("Varanasi");
  const [departureDate, setDepartureDate] = useState("2026-12-20");
  const [returnDate, setReturnDate] = useState("2026-12-25");
  const [secondFrom, setSecondFrom] = useState("Varanasi");
  const [secondTo, setSecondTo] = useState("Mumbai");
  const [secondDate, setSecondDate] = useState("2026-12-25");
  const [travellers, setTravellers] = useState(1);
  const [travelClass, setTravelClass] = useState("1");
  const [showTravellerMenu, setShowTravellerMenu] = useState(false);

  const departureInputRef = useRef(null);
  const returnInputRef = useRef(null);
  const travellerBoxRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (travellerBoxRef.current && !travellerBoxRef.current.contains(e.target)) {
        setShowTravellerMenu(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  function handleSwap() {
    setFrom(to);
    setTo(from);
  }

  function openDatePicker(inputRef) {
    const el = inputRef.current;
    if (!el) return;
    if (typeof el.showPicker === "function") {
      try {
        el.showPicker();
        return;
      } catch {
        // Fallback to focus/click below
      }
    }
    el.focus();
    el.click();
  }

  function handleReturnCellClick() {
    if (tripType === "one_way") {
      setTripType("round_trip");
      if (!returnDate || returnDate < departureDate) {
        setReturnDate(departureDate);
      }
      setTimeout(() => openDatePicker(returnInputRef), 0);
      return;
    }
    openDatePicker(returnInputRef);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!from.trim() || !to.trim()) return;
    setShowTravellerMenu(false);

    onSearch({
      tripType,
      from: from.trim(),
      to: to.trim(),
      departureDate,
      returnDate: tripType === "round_trip" ? (returnDate >= departureDate ? returnDate : departureDate) : "",
      secondFrom: secondFrom.trim(),
      secondTo: secondTo.trim(),
      secondDate,
      travellers,
      travelClass,
    });
  }

  const depParts = formatDateParts(departureDate);
  const retParts = formatDateParts(returnDate);
  const selectedClassLabel =
    TRAVEL_CLASSES.find((item) => item.value === travelClass)?.label || "Economy";

  return (
    <section className="hero">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={HERO_VIDEO_URL} type="video/webm" />
      </video>

      <div className="hero-overlay" />

      <div className="hero-content">
        <form className="flight-search-wrapper" onSubmit={handleSubmit}>
          <div className="flight-topbar">
            <div className="trip-tabs" role="tablist" aria-label="Trip type">
              <button
                type="button"
                role="tab"
                aria-selected={tripType === "one_way"}
                className={`trip-tab ${tripType === "one_way" ? "active" : ""}`}
                onClick={() => setTripType("one_way")}
              >
                One Way
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tripType === "round_trip"}
                className={`trip-tab ${tripType === "round_trip" ? "active" : ""}`}
                onClick={() => setTripType("round_trip")}
              >
                Round Trip
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tripType === "multicity"}
                className={`trip-tab ${tripType === "multicity" ? "active" : ""}`}
                onClick={() => setTripType("multicity")}
              >
                Multicity
              </button>
            </div>

            <span className="lowest-price-text">Search Lowest Price</span>
          </div>

          <div className="search-card">
            <div className="search-field field-from">
              <label htmlFor="hero-from" className="field-label">
                FROM
              </label>
              <input
                id="hero-from"
                name="from"
                type="text"
                className="field-city-input"
                placeholder="Delhi"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                required
              />
              <span className="field-subtext">{getAirportSubtitle(from)}</span>

              <button
                type="button"
                className="swap-circle-btn"
                onClick={handleSwap}
                aria-label="Swap departure and destination"
                title="Swap"
              >
                <MdSwapHoriz aria-hidden="true" />
              </button>
            </div>

            <div className="search-field field-to">
              <label htmlFor="hero-to" className="field-label">
                TO
              </label>
              <input
                id="hero-to"
                name="to"
                type="text"
                className="field-city-input"
                placeholder="Varanasi"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                required
              />
              <span className="field-subtext">{getAirportSubtitle(to)}</span>
            </div>

            <div
              className="search-field field-date"
              onClick={() => openDatePicker(departureInputRef)}
            >
              <div className="field-header-row">
                <label htmlFor="hero-departure-date" className="field-label">
                  DEPARTURE DATE
                </label>
                <FiCalendar className="field-calendar-icon" aria-hidden="true" />
              </div>
              <div className="date-display">
                <span className="date-day">{depParts?.day ?? "--"}</span>
                <span className="date-month-year">{depParts?.monthYear ?? "Select"}</span>
              </div>
              <span className="field-subtext">{depParts?.weekday ?? ""}</span>
              <input
                ref={departureInputRef}
                id="hero-departure-date"
                type="date"
                className="hidden-date-input"
                value={departureDate}
                onChange={(e) => {
                  const nextDate = e.target.value;
                  setDepartureDate(nextDate);
                  if (returnDate && nextDate > returnDate) {
                    setReturnDate(nextDate);
                  }
                }}
                required
              />
            </div>

            <div
              className="search-field field-date"
              onClick={handleReturnCellClick}
            >
              <div className="field-header-row">
                <label htmlFor="hero-return-date" className="field-label">
                  RETURN DATE
                </label>
                <FiCalendar className="field-calendar-icon" aria-hidden="true" />
              </div>

              {tripType === "round_trip" ? (
                <>
                  <div className="date-display">
                    <span className="date-day">{retParts?.day ?? "--"}</span>
                    <span className="date-month-year">{retParts?.monthYear ?? "Select"}</span>
                  </div>
                  <span className="field-subtext">{retParts?.weekday ?? ""}</span>
                </>
              ) : (
                <p className="return-promo-text">Book a round trip to save more</p>
              )}

              <input
                ref={returnInputRef}
                id="hero-return-date"
                type="date"
                className="hidden-date-input"
                min={departureDate}
                value={returnDate}
                onChange={(e) => {
                  setTripType("round_trip");
                  setReturnDate(e.target.value);
                }}
              />
            </div>

            <div
              ref={travellerBoxRef}
              className="search-field field-traveller"
              onClick={() => setShowTravellerMenu((prev) => !prev)}
            >
              <span className="field-label">TRAVELLER AND CLASS</span>
              <div className="traveller-display">
                <span className="traveller-count">{travellers}</span>
                <span className="traveller-word">Traveller(s)</span>
                <FiChevronDown className="traveller-chevron" aria-hidden="true" />
              </div>
              <span className="field-subtext">{selectedClassLabel}</span>

              {showTravellerMenu && (
                <div
                  className="traveller-popover"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="popover-row">
                    <span>Travellers</span>
                    <div className="counter-controls">
                      <button
                        type="button"
                        onClick={() => setTravellers((prev) => Math.max(1, prev - 1))}
                        aria-label="Decrease travellers"
                      >
                        -
                      </button>
                      <span>{travellers}</span>
                      <button
                        type="button"
                        onClick={() => setTravellers((prev) => Math.min(9, prev + 1))}
                        aria-label="Increase travellers"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="popover-classes">
                    {TRAVEL_CLASSES.map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        className={`class-option ${travelClass === item.value ? "active" : ""}`}
                        onClick={() => setTravelClass(item.value)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {tripType === "multicity" && (
            <div className="multicity-second-leg">
              <div className="search-field">
                <label htmlFor="hero-second-from" className="field-label">
                  FLIGHT 2 FROM
                </label>
                <input
                  id="hero-second-from"
                  type="text"
                  className="field-city-input"
                  placeholder="Varanasi"
                  value={secondFrom}
                  onChange={(e) => setSecondFrom(e.target.value)}
                  required
                />
                <span className="field-subtext">{getAirportSubtitle(secondFrom)}</span>
              </div>

              <div className="search-field">
                <label htmlFor="hero-second-to" className="field-label">
                  FLIGHT 2 TO
                </label>
                <input
                  id="hero-second-to"
                  type="text"
                  className="field-city-input"
                  placeholder="Mumbai"
                  value={secondTo}
                  onChange={(e) => setSecondTo(e.target.value)}
                  required
                />
                <span className="field-subtext">{getAirportSubtitle(secondTo)}</span>
              </div>

              <div className="search-field">
                <label htmlFor="hero-second-date" className="field-label">
                  FLIGHT 2 DATE
                </label>
                <input
                  id="hero-second-date"
                  type="date"
                  className="multicity-date-input"
                  min={departureDate}
                  value={secondDate}
                  onChange={(e) => setSecondDate(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div className="search-submit-wrap">
            <button type="submit" className="search-submit-btn">
              SEARCH
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
