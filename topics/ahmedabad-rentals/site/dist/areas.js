import { distanceKm } from "./rentals.js";

const locations = [
  { name: "Sola", lat: 23.0757184, lon: 72.5090366, zone: "Near the office" },
  { name: "Gujarat High Court", lat: 23.0785091, lon: 72.524622, zone: "SG Highway" },
  { name: "Sola Overbridge", lat: 23.0692641, lon: 72.5228933, zone: "SG Highway" },
  { name: "Sattadhar", lat: 23.0672799, lon: 72.530573, zone: "Near the office", mapLabel: "Sattadhar", mobile: false },
  { name: "Sola Bhagwat", lat: 23.08448465, lon: 72.5224173, zone: "Northwest" },
  { name: "Science City", lat: 23.0795982, lon: 72.4960213, zone: "Near the office", mapLabel: "Science City" },
  { name: "Ghatlodia", lat: 23.0747676, lon: 72.535598, zone: "Near the office", mapLabel: "Ghatlodia" },
  { name: "Hebatpur Road", lat: 23.0540698, lon: 72.5068915, zone: "South and east" },
  { name: "Thaltej Cross Road", lat: 23.05885595, lon: 72.51897275, zone: "SG Highway" },
  { name: "Thaltej", lat: 23.0504131, lon: 72.4990891, zone: "SG Highway", mapLabel: "Thaltej" },
  { name: "Memnagar", lat: 23.0523843, lon: 72.5337182, zone: "South and east", mapLabel: "Memnagar" },
  { name: "Bhadaj", lat: 23.0867539, lon: 72.4838768, zone: "Northwest", mapLabel: "Bhadaj", mobile: false },
  { name: "Gota Bridge", lat: 23.0876563, lon: 72.5434744, zone: "SG Highway" },
  { name: "Chandlodiya", lat: 23.0829964, lon: 72.5462774, zone: "Northwest", mapLabel: "Chandlodiya", mobile: false },
  { name: "Bodakdev", lat: 23.0386593, lon: 72.5118581, zone: "South and east", mapLabel: "Bodakdev" },
  { name: "Gota", lat: 23.1012966, lon: 72.5407052, zone: "Northwest", mapLabel: "Gota" },
  { name: "Vastrapur", lat: 23.0376238, lon: 72.5277849, zone: "South and east" },
  { name: "Ognaj", lat: 23.1141539, lon: 72.5158152, zone: "Northwest", mapLabel: "Ognaj" },
  { name: "Jagatpur", lat: 23.1120602, lon: 72.5482111, zone: "Northwest", mapLabel: "Jagatpur", mobile: false },
  { name: "Shilaj", lat: 23.0274575, lon: 72.4869275, zone: "South and east", mapLabel: "Shilaj", mobile: false }
];

export const areas = locations
  .map(area => ({ ...area, km: distanceKm(area.lat, area.lon) }))
  .filter(area => area.km <= 6)
  .sort((a, b) => a.km - b.km);
