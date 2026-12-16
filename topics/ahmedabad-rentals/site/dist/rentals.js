export const office = {
  lat: 23.0738867,
  lon: 72.513642,
  url: "https://www.google.com/maps?output=embed&q=Tcules+Ahmedabad",
  maps: "https://www.google.com/maps/search/?api=1&query=23.0738867%2C72.513642"
};

const radians = Math.PI / 180;
const verificationWindow = 7 * 24 * 60 * 60 * 1000;
const validFurnishing = ["furnished", "semi-furnished", "unfurnished", "unknown"];

export const targetRent = 10000;
export const maximumRent = 12000;

export const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
});
export const formatDate = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric"
});

export function distanceKm(lat, lon, from = office) {
  const deltaLat = (lat - from.lat) * radians;
  const deltaLon = (lon - from.lon) * radians;
  const a = Math.sin(deltaLat / 2) ** 2 +
    Math.cos(from.lat * radians) * Math.cos(lat * radians) * Math.sin(deltaLon / 2) ** 2;
  return 6371.0088 * 2 * Math.asin(Math.min(1, Math.sqrt(a)));
}

export function safeUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

export function verifiedListings(entries, now = Date.now()) {
  const seenIds = new Set();
  const seenUrls = new Set();
  const matches = [];
  for (const entry of entries) {
    if (!entry || typeof entry !== "object") continue;
    const verifiedAt = Date.parse(entry.verification?.date);
    const sourceUrl = safeUrl(entry.sourceUrl);
    const contactUrl = safeUrl(entry.contactUrl);
    if (
      !entry.id || !entry.title || !entry.area || !entry.source || !sourceUrl || !contactUrl ||
      !["1 RK", "1 BHK"].includes(entry.type) ||
      !["independent", "attached"].includes(entry.category) ||
      !validFurnishing.includes(entry.furnishing) ||
      !["owner", "broker"].includes(entry.contactType) ||
      !Number.isFinite(entry.rent) || entry.rent <= 0 || entry.rent > maximumRent ||
      !Number.isFinite(entry.lat) || !Number.isFinite(entry.lon) || !entry.locationEvidence ||
      entry.maleBachelorAllowed !== true || entry.available !== true ||
      entry.privateKitchen !== true || entry.privateBathroom !== true ||
      (entry.category === "independent" && entry.privateEntrance !== true) ||
      !["portal-availability", "owner-confirmed", "broker-confirmed"].includes(entry.verification?.method) ||
      !entry.verification?.evidence || !entry.verification?.eligibilityEvidence || !entry.verification?.layoutEvidence ||
      !Number.isFinite(verifiedAt) || verifiedAt > now || now - verifiedAt >= verificationWindow
    ) continue;

    const km = distanceKm(entry.lat, entry.lon);
    if (km > 6 || seenIds.has(entry.id) || seenUrls.has(sourceUrl)) continue;
    seenIds.add(entry.id);
    seenUrls.add(sourceUrl);
    matches.push({ ...entry, km, verifiedAt, sourceUrl, contactUrl });
  }
  return matches;
}

export function matchesFilters(entry, filters) {
  return entry.rent <= filters.budget && entry.km <= filters.radius &&
    (filters.type === "all" || entry.type === filters.type) &&
    (filters.area === "all" || entry.area === filters.area) &&
    (filters.furnishing === "all" || entry.furnishing === filters.furnishing);
}

export function sortListings(entries, sort) {
  const furnitureOrder = { furnished: 0, "semi-furnished": 1, unfurnished: 2, unknown: 3 };
  const byDistance = (a, b) => a.km - b.km || a.rent - b.rent;
  const comparisons = {
    nearest: byDistance,
    furnished: (a, b) => furnitureOrder[a.furnishing] - furnitureOrder[b.furnishing] || byDistance(a, b),
    rent: (a, b) => a.rent - b.rent || byDistance(a, b),
    recent: (a, b) => b.verifiedAt - a.verifiedAt || byDistance(a, b)
  };
  return [...entries].sort(comparisons[sort] ?? byDistance);
}

export function inquiry(entry, budget = targetRent) {
  const property = entry ? `I'm asking about your ${entry.type} listing in ${entry.area} at ${rupees.format(entry.rent)} per month.` :
    `I'm looking for a 1 RK or 1 BHK near Science City Road, up to ${rupees.format(budget)} per month.`;
  return `Hi, ${property} Is it still available for a single male bachelor? Does it have a private kitchen, bathroom and entrance, and is it part of an occupied house? Could you share the exact map pin, furniture included, monthly maintenance, deposit, any brokerage and a time to visit? Thanks!`;
}
