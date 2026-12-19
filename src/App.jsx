import { useEffect, useState } from "react";
import "./App.css";
import FlightsPage from "./components/FlightsPage/FlightsPage.jsx";
import Hero from "./components/Hero/Hero.jsx";
import HotelsSection from "./components/HotelsSection/HotelsSection.jsx";
import NavBar from "./components/Navbar/Navbar.jsx";
import Offers from "./components/Offers/Offers.jsx";
import PackagesSection from "./components/PackagesSection/PackagesSection.jsx";
import ReviewsSection from "./components/ReviewsSection/ReviewsSection.jsx";

function parseRouteFromLocation() {
  if (window.location.pathname !== "/flights") {
    return { page: "home", query: null };
  }

  const params = new URLSearchParams(window.location.search);
  return {
    page: "flights",
    query: {
      tripType: params.get("tripType") || "one_way",
      from: params.get("from") || "Delhi",
      to: params.get("to") || "Varanasi",
      departureDate: params.get("departureDate") || "2026-12-20",
      returnDate: params.get("returnDate") || "",
      secondFrom: params.get("secondFrom") || "Varanasi",
      secondTo: params.get("secondTo") || "Mumbai",
      secondDate: params.get("secondDate") || "2026-12-25",
      travellers: Number(params.get("travellers")) || 1,
      travelClass: params.get("travelClass") || "1",
    },
  };
}

function buildFlightsUrl(query) {
  const params = new URLSearchParams({
    tripType: query.tripType || "one_way",
    from: query.from || "Delhi",
    to: query.to || "Varanasi",
    departureDate: query.departureDate || "2026-12-20",
    travellers: String(query.travellers || 1),
    travelClass: String(query.travelClass || "1"),
  });

  if (query.tripType === "round_trip" && query.returnDate) {
    params.set("returnDate", query.returnDate);
  }
  if (query.tripType === "multicity") {
    params.set("secondFrom", query.secondFrom || "");
    params.set("secondTo", query.secondTo || "");
    params.set("secondDate", query.secondDate || "");
  }

  return `/flights?${params.toString()}`;
}

function App() {
  const [route, setRoute] = useState(parseRouteFromLocation);

  useEffect(() => {
    function handlePopState() {
      setRoute(parseRouteFromLocation());
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function handleNavigateToFlights(query) {
    const nextUrl = buildFlightsUrl(query);
    window.history.pushState({}, "", nextUrl);
    window.scrollTo(0, 0);
    setRoute({ page: "flights", query });
  }

  function handleNavigateHome() {
    window.history.pushState({}, "", "/");
    window.scrollTo(0, 0);
    setRoute({ page: "home", query: null });
  }

  if (route.page === "flights" && route.query) {
    return (
      <FlightsPage
        key={buildFlightsUrl(route.query)}
        initialQuery={route.query}
        onSearch={handleNavigateToFlights}
        onBackHome={handleNavigateHome}
      />
    );
  }

  return (
    <>
      <NavBar />
      <Hero onSearch={handleNavigateToFlights} />
      <Offers />
      <HotelsSection />
      <PackagesSection />
      <ReviewsSection />
    </>
  );
}

export default App;
