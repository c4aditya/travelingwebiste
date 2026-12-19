const SERPAPI_BASE_URL = "/api/serpapi/search.json";

export const CITY_AIRPORTS = {
  delhi: { code: "DEL", name: "Indira Gandhi International Airport" },
  "new delhi": { code: "DEL", name: "Indira Gandhi International Airport" },
  del: { code: "DEL", name: "Indira Gandhi International Airport" },
  varanasi: { code: "VNS", name: "Lal Bahadur Shastri International Airport" },
  vns: { code: "VNS", name: "Lal Bahadur Shastri International Airport" },
  mumbai: { code: "BOM", name: "Chhatrapati Shivaji Maharaj International Airport" },
  bombay: { code: "BOM", name: "Chhatrapati Shivaji Maharaj International Airport" },
  bom: { code: "BOM", name: "Chhatrapati Shivaji Maharaj International Airport" },
  bangalore: { code: "BLR", name: "Kempegowda International Airport" },
  bengaluru: { code: "BLR", name: "Kempegowda International Airport" },
  blr: { code: "BLR", name: "Kempegowda International Airport" },
  hyderabad: { code: "HYD", name: "Rajiv Gandhi International Airport" },
  hyd: { code: "HYD", name: "Rajiv Gandhi International Airport" },
  chennai: { code: "MAA", name: "Chennai International Airport" },
  maa: { code: "MAA", name: "Chennai International Airport" },
  kolkata: { code: "CCU", name: "Netaji Subhas Chandra Bose International Airport" },
  ccu: { code: "CCU", name: "Netaji Subhas Chandra Bose International Airport" },
  goa: { code: "GOI", name: "Goa International Airport" },
  goi: { code: "GOI", name: "Goa International Airport" },
  jaipur: { code: "JAI", name: "Jaipur International Airport" },
  jai: { code: "JAI", name: "Jaipur International Airport" },
  pune: { code: "PNQ", name: "Pune Airport" },
  pnq: { code: "PNQ", name: "Pune Airport" },
  ahmedabad: { code: "AMD", name: "Sardar Vallabhbhai Patel International Airport" },
  amd: { code: "AMD", name: "Sardar Vallabhbhai Patel International Airport" },
  lucknow: { code: "LKO", name: "Chaudhary Charan Singh International Airport" },
  lko: { code: "LKO", name: "Chaudhary Charan Singh International Airport" },
  kochi: { code: "COK", name: "Cochin International Airport" },
  cok: { code: "COK", name: "Cochin International Airport" },
  kathmandu: { code: "KTM", name: "Tribhuvan International Airport" },
  ktm: { code: "KTM", name: "Tribhuvan International Airport" },
  dubai: { code: "DXB", name: "Dubai International Airport" },
  dxb: { code: "DXB", name: "Dubai International Airport" },
  london: { code: "LHR", name: "Heathrow Airport" },
  lhr: { code: "LHR", name: "Heathrow Airport" },
  "new york": { code: "JFK", name: "John F. Kennedy International Airport" },
  jfk: { code: "JFK", name: "John F. Kennedy International Airport" },
  singapore: { code: "SIN", name: "Singapore Changi Airport" },
  sin: { code: "SIN", name: "Singapore Changi Airport" },
  bangkok: { code: "BKK", name: "Suvarnabhumi Airport" },
  bkk: { code: "BKK", name: "Suvarnabhumi Airport" },
  paris: { code: "CDG", name: "Charles de Gaulle Airport" },
  cdg: { code: "CDG", name: "Charles de Gaulle Airport" },
  tokyo: { code: "HND", name: "Haneda Airport" },
  hnd: { code: "HND", name: "Haneda Airport" },
  chandigarh: { code: "IXC", name: "Shaheed Bhagat Singh International Airport" },
  ixc: { code: "IXC", name: "Shaheed Bhagat Singh International Airport" },
  patna: { code: "PAT", name: "Jay Prakash Narayan Airport" },
  pat: { code: "PAT", name: "Jay Prakash Narayan Airport" },
  srinagar: { code: "SXR", name: "Sheikh ul-Alam International Airport" },
  sxr: { code: "SXR", name: "Sheikh ul-Alam International Airport" },
  leh: { code: "IXL", name: "Kushok Bakula Rimpochee Airport" },
  ixl: { code: "IXL", name: "Kushok Bakula Rimpochee Airport" },
  dehradun: { code: "DED", name: "Jolly Grant Airport" },
  ded: { code: "DED", name: "Jolly Grant Airport" },
  udaipur: { code: "UDR", name: "Maharana Pratap Airport" },
  udr: { code: "UDR", name: "Maharana Pratap Airport" },
  amritsar: { code: "ATQ", name: "Sri Guru Ram Dass Jee International Airport" },
  atq: { code: "ATQ", name: "Sri Guru Ram Dass Jee International Airport" },
  bhubaneswar: { code: "BBI", name: "Biju Patnaik International Airport" },
  bbi: { code: "BBI", name: "Biju Patnaik International Airport" },
  indore: { code: "IDR", name: "Devi Ahilya Bai Holkar Airport" },
  idr: { code: "IDR", name: "Devi Ahilya Bai Holkar Airport" },
  nagpur: { code: "NAG", name: "Dr. Babasaheb Ambedkar International Airport" },
  nag: { code: "NAG", name: "Dr. Babasaheb Ambedkar International Airport" },
  guwahati: { code: "GAU", name: "Lokpriya Gopinath Bordoloi International Airport" },
  gau: { code: "GAU", name: "Lokpriya Gopinath Bordoloi International Airport" },
};

export const TRAVEL_CLASSES = [
  { value: "1", label: "Economy" },
  { value: "2", label: "Premium Economy" },
  { value: "3", label: "Business" },
  { value: "4", label: "First" },
];

export function getAirportSubtitle(value) {
  const key = (value || "").trim().toLowerCase();
  if (!key) return "Enter city or airport code";
  const match = CITY_AIRPORTS[key];
  if (match) return `[${match.code}] ${match.name}`;
  if (/^[a-z]{3}$/i.test(key)) return `[${key.toUpperCase()}] Airport`;
  return "City / Airport";
}

export function formatDateParts(dateStr) {
  if (!dateStr) return null;
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  const day = parsed.getDate();
  const month = parsed.toLocaleString("en-US", { month: "short" });
  const year = parsed.getFullYear();
  const weekday = parsed.toLocaleString("en-US", { weekday: "long" });
  return { day, monthYear: `${month}'${year}`, weekday };
}

export function formatDuration(minutes) {
  if (!minutes && minutes !== 0) return "N/A";
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${String(hrs).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m`;
}

export function extractTimeOnly(dateTimeStr) {
  if (!dateTimeStr) return "--:--";
  const parts = dateTimeStr.split(" ");
  return parts[1] || dateTimeStr;
}

export async function fetchSerpApi(params) {
  const response = await fetch(`${SERPAPI_BASE_URL}?${params.toString()}`);
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error("API proxy is not active. Please restart the Vite dev server (npm run dev).");
  }

  const data = await response.json();
  if (!response.ok || data.error) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }
  return data;
}

export async function resolveLocationId(rawValue, apiKey) {
  const trimmed = (rawValue || "").trim();
  if (!trimmed) return "";

  if (/^[A-Za-z]{3}$/.test(trimmed)) {
    return trimmed.toUpperCase();
  }
  if (trimmed.startsWith("/m/") || trimmed.startsWith("/g/")) {
    return trimmed;
  }

  const mapped = CITY_AIRPORTS[trimmed.toLowerCase()];
  if (mapped) {
    return mapped.code;
  }

  const autoData = await fetchSerpApi(
    new URLSearchParams({
      engine: "google_flights_autocomplete",
      q: trimmed,
      hl: "en",
      api_key: apiKey,
    })
  );

  const firstSuggestion = autoData.suggestions?.[0];
  const resolvedId = firstSuggestion?.airports?.[0]?.id || firstSuggestion?.id;
  if (!resolvedId) {
    throw new Error(`No airport found for "${trimmed}". Try a 3-letter airport code like DEL or BOM.`);
  }
  return resolvedId;
}

export async function searchFlights(query) {
  const apiKey = import.meta.env.VITE_SERPAPI_KEY;
  if (!apiKey) {
    throw new Error("Missing VITE_SERPAPI_KEY in .env");
  }

  const {
    tripType = "one_way",
    from = "Delhi",
    to = "Varanasi",
    departureDate = "2026-12-20",
    returnDate = "2026-12-25",
    secondFrom = "Varanasi",
    secondTo = "Mumbai",
    secondDate = "2026-12-25",
    travellers = 1,
    travelClass = "1",
  } = query;

  let data;

  if (tripType === "multicity") {
    const [dep1, arr1, dep2, arr2] = await Promise.all([
      resolveLocationId(from, apiKey),
      resolveLocationId(to, apiKey),
      resolveLocationId(secondFrom, apiKey),
      resolveLocationId(secondTo, apiKey),
    ]);

    const multiCityLegs = [
      { departure_id: dep1, arrival_id: arr1, date: departureDate },
      { departure_id: dep2, arrival_id: arr2, date: secondDate },
    ];

    data = await fetchSerpApi(
      new URLSearchParams({
        engine: "google_flights",
        type: "3",
        multi_city_json: JSON.stringify(multiCityLegs),
        adults: String(travellers),
        travel_class: String(travelClass),
        currency: "INR",
        hl: "en",
        api_key: apiKey,
      })
    );
  } else {
    const [departureId, arrivalId] = await Promise.all([
      resolveLocationId(from, apiKey),
      resolveLocationId(to, apiKey),
    ]);

    const params = new URLSearchParams({
      engine: "google_flights",
      type: tripType === "round_trip" ? "1" : "2",
      departure_id: departureId,
      arrival_id: arrivalId,
      outbound_date: departureDate,
      adults: String(travellers),
      travel_class: String(travelClass),
      currency: "INR",
      hl: "en",
      api_key: apiKey,
    });

    if (tripType === "round_trip") {
      params.set("return_date", returnDate >= departureDate ? returnDate : departureDate);
    }

    data = await fetchSerpApi(params);
  }

  return [
    ...(data.best_flights || []).map((item, idx) => ({ ...item, _isBest: true, _order: idx })),
    ...(data.other_flights || []).map((item, idx) => ({
      ...item,
      _isBest: false,
      _order: (data.best_flights?.length || 0) + idx,
    })),
  ];
}
