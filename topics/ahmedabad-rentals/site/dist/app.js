import { areas } from "./areas.js";
import { initMap } from "./map.js";
import { formatDate, inquiry, matchesFilters, maximumRent, rupees, safeUrl, sortListings, targetRent, verifiedListings } from "./rentals.js";

const get = id => document.getElementById(id);
const icon = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

const remoteFeed = "https://raw.githubusercontent.com/AnujR17/Chatgpt-Environment/topic/ahmedabad-rentals/topics/ahmedabad-rentals/site/dist/listings.json";
const preferences = { type: "all", budget: String(targetRent), radius: "5", furnishing: "all", area: "all", sort: "nearest" };
const furnishings = { furnished: "Fully furnished", "semi-furnished": "Semi-furnished", unfurnished: "Unfurnished", unknown: "Furnishing unconfirmed" };
let selectedTab = "independent";
let feed = null;
let loadStatus = "loading";
let savedIds = new Set();

try {
  const stored = JSON.parse(localStorage.getItem("near-tcules-saved") ?? "[]");
  if (Array.isArray(stored)) savedIds = new Set(stored);
} catch {
  // The shortlist still works when browser storage is unavailable.
}

function selectArea(area) {
  const selection = get("area");
  selection.value = area.name;
  if (area.km > Number(get("radius").value)) get("radius").value = area.km > 5 ? "6" : "5";
  if (selectedTab === "saved") selectedTab = "independent";
  render();
  get("listings").scrollIntoView({ block: "start" });
}

const updateMap = initMap(areas, selectArea);

function addAreaOptions() {
  const areaSelect = get("area");
  const previouslySelected = areaSelect.value;
  const options = [new Option("All areas", "all")];
  for (const zone of ["Near the office", "SG Highway", "Northwest", "South and east"]) {
    const group = document.createElement("optgroup");
    group.label = zone;
    for (const area of areas.filter(point => point.zone === zone)) group.append(new Option(area.name, area.name));
    options.push(group);
  }
  const known = new Set(areas.map(area => area.name));
  for (const name of new Set(verifiedListings(feed?.listings ?? []).map(entry => entry.area))) {
    if (!known.has(name)) options.push(new Option(name, name));
  }
  areaSelect.replaceChildren(...options);
  if ([...areaSelect.options].some(option => option.value === previouslySelected)) areaSelect.value = previouslySelected;
}

function areaButton(area) {
  return `<button type="button" class="area-row" data-area="${escape(area.name)}" aria-pressed="${get("area").value === area.name}"><span>${escape(area.name)}</span><span class="distance">${area.km.toFixed(1)} km</span></button>`;
}

function renderAreas() {
  const zone = get("zone").value;
  const choices = zone === "all" ? areas : areas.filter(area => area.zone === zone);
  get("area-list").innerHTML = choices.slice(0, 6).map(areaButton).join("");
  get("outer-area-list").innerHTML = choices.slice(6).map(areaButton).join("");
  get("outer-area-list").closest("details").hidden = choices.length <= 6;
}

function renderSources() {
  get("last-checked").textContent = feed ? `Checked ${formatDate.format(Date.parse(feed.checkedAt))}` : "Sweep unavailable";
  get("sweep-summary").textContent = feed?.summary ?? "The latest source check could not be loaded.";
  get("source-list").innerHTML = (feed?.sources ?? []).map(source => `
    <article class="source">
      <span class="source-logo" aria-hidden="true">${escape(source.initials)}</span>
      <div><h3>${escape(source.name)}</h3><span class="source-status" data-status="${escape(source.status)}">${escape(source.status)}</span></div>
      <p class="source-text">${escape(source.note)}</p>
      ${safeUrl(source.url) ? `<a href="${escape(safeUrl(source.url))}" target="_blank" rel="noopener noreferrer">Open ${escape(source.name)}</a>` : ""}
    </article>`).join("");
}

function listingMarkup(entry) {
  const owner = entry.contactType === "owner" ? "owner" : "broker";
  const saved = savedIds.has(entry.id);
  const costs = [
    Number.isFinite(entry.maintenance) ? `Maintenance ${rupees.format(entry.maintenance)}/mo` : "",
    Number.isFinite(entry.deposit) ? `Deposit ${rupees.format(entry.deposit)}` : "",
    Number.isFinite(entry.brokerage) ? `Brokerage ${rupees.format(entry.brokerage)}` : ""
  ].filter(Boolean);
  return `<article class="listing-card">
      <div class="listing-heading"><h3>${escape(entry.title)}</h3><span class="price">${rupees.format(entry.rent)} <small>/mo</small></span></div>
      <div class="listing-meta"><span>${entry.type}</span><span>${entry.km.toFixed(1)} km</span><span>${furnishings[entry.furnishing]}</span><span>Male bachelors allowed</span>
      ${entry.rent > targetRent ? '<span class="stretch-badge">Stretch rent</span>' : ""}
      ${selectedTab === "saved" ? `<span>${entry.category === "attached" ? "Attached unit" : "Independent"}</span>` : ""}</div>
      ${costs.length ? `<p class="listing-meta">${costs.map(cost => `<span>${escape(cost)}</span>`).join("")}</p>` : ""}
      <div class="listing-actions">
        <a class="button primary" href="${escape(entry.contactUrl)}" target="_blank" rel="noopener noreferrer">${icon("phone")} Contact ${owner}</a>
        <button class="button" type="button" data-copy="${escape(entry.id)}">${icon("copy")} Copy inquiry</button>
        <button class="button" type="button" data-save="${escape(entry.id)}" aria-pressed="${saved}">${icon("bookmark")} ${saved ? "Saved" : "Save"}</button>
      </div>
      <div class="listing-feedback" role="status"></div>
      <details><summary>Verified ${formatDate.format(entry.verifiedAt)} · ${escape(entry.source)}</summary>
        <p>${escape(entry.verification.evidence)} ${escape(entry.verification.eligibilityEvidence)} ${escape(entry.verification.layoutEvidence)}</p>
        <p><a href="${escape(entry.sourceUrl)}" target="_blank" rel="noopener noreferrer">Original listing</a> · <a href="https://www.google.com/maps/dir/?api=1&amp;origin=${entry.lat},${entry.lon}&amp;destination=23.0738867,72.513642" target="_blank" rel="noopener noreferrer">Route to Tcules</a></p>
      </details>
    </article>`;
}

function emptyMarkup(filters, total) {
  if (loadStatus === "loading") return `<div class="empty"><div class="empty-icon">${icon("search")}</div><h3>Loading the shortlist</h3></div>`;
  if (loadStatus === "error") return `<div class="empty"><div class="empty-icon">${icon("info")}</div><h3>Listings are temporarily unavailable</h3><p>Try refreshing, or open a rental portal from the source list.</p><button type="button" id="reload" class="button primary">Retry</button></div>`;
  if (selectedTab === "saved") return `<div class="empty"><div class="empty-icon">${icon("bookmark")}</div><h3>No current saved rentals</h3><p>Save a verified rental to return to it on this device.</p><button type="button" class="button primary" data-switch="independent">Browse independent homes</button></div>`;

  const attached = selectedTab === "attached";
  const format = attached ? "attached units" : "independent homes";
  const place = filters.area === "all" ? `within ${filters.radius} km` : `in ${escape(filters.area)}`;
  const addRange = filters.radius < 6;
  const addBudget = filters.budget >= targetRent && filters.budget < maximumRent;
  return `<div class="empty">
    <div class="empty-icon">${icon(attached ? "building" : "search")}</div>
    <h3>No verified ${format} ${place}</h3>
    <p>${total ? "Try a different budget, area or furnishing filter to see more matches." :
      "The latest sweep hasn’t found a listing with enough evidence to meet your criteria."}</p>
    <div class="empty-actions">
      ${addRange ? '<button type="button" class="button primary" id="expand-radius">Search within 6 km</button>' : ""}
      ${addBudget ? `<button type="button" class="button ${addRange ? "" : "primary"}" id="expand-budget">Search up to ${rupees.format(maximumRent)}</button>` : ""}
      <a class="button ${addRange || addBudget ? "" : "primary"}" href="#sources">View sweep sources</a>
    </div>
  </div>`;
}

function render() {
  const filters = Object.fromEntries(Object.keys(preferences).map(key => [key, get(key).value]));
  filters.budget = Number(filters.budget);
  filters.radius = Number(filters.radius);
  const all = verifiedListings(feed?.listings ?? []);
  const filtered = all.filter(entry => matchesFilters(entry, filters));
  const activeSaved = all.filter(entry => savedIds.has(entry.id));
  const shown = sortListings(selectedTab === "saved" ? activeSaved : filtered.filter(entry => entry.category === selectedTab), filters.sort);
  for (const tab of ["independent", "attached"]) {
    get(`count-${tab}`).textContent = filtered.filter(entry => entry.category === tab).length;
  }
  get("saved-count").textContent = activeSaved.length;
  get("count-saved").textContent = activeSaved.length;
  get("saved-tab").hidden = selectedTab !== "saved" && activeSaved.length === 0;
  for (const button of document.querySelectorAll("[data-tab]")) {
    const active = selectedTab === button.dataset.tab;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  }

  const furnished = shown.filter(entry => entry.furnishing === "furnished").length;
  get("result-summary").textContent = loadStatus === "loading" ? "Checking the latest sweep…" :
    loadStatus === "error" ? "Could not load the current sweep." :
      `${shown.length} ${shown.length === 1 ? "match" : "matches"} · ${furnished} fully furnished`;

  const groups = new Map();
  for (const entry of shown) {
    if (!groups.has(entry.area)) groups.set(entry.area, []);
    groups.get(entry.area).push(entry);
  }
  get("listing-content").innerHTML = shown.length ? [...groups.entries()].map(([area, entries]) =>
    `<section class="listing-group"><h3 class="group-name">${escape(area)}</h3>${entries.map(listingMarkup).join("")}</section>`).join("") :
    emptyMarkup(filters, all.length);

  renderAreas();
  updateMap(filters.area, filters.radius);
}

async function readFeed(url) {
  const response = await fetch(url, { cache: "no-cache", signal: AbortSignal.timeout(6500) });
  if (!response.ok) throw new Error("Feed unavailable");
  const data = await response.json();
  if (data.version !== 1 || !Number.isFinite(Date.parse(data.checkedAt)) ||
      !Array.isArray(data.listings) || !Array.isArray(data.sources)) throw new Error("Invalid feed");
  return data;
}

async function loadFeed() {
  loadStatus = "loading";
  render();
  const [snap, live] = await Promise.allSettled([readFeed("./listings.json"), readFeed(remoteFeed)]);
  const snapshots = [snap, live]
    .filter(result => result.status === "fulfilled")
    .map(result => result.value)
    .sort((a, b) => Date.parse(b.checkedAt) - Date.parse(a.checkedAt));
  feed = snapshots[0] ?? null;
  loadStatus = feed ? "ready" : "error";
  addAreaOptions();
  renderSources();
  render();
}

async function copyInquiry(button) {
  const entry = verifiedListings(feed?.listings ?? []).find(listing => listing.id === button.dataset.copy);
  const message = inquiry(entry, Number(get("budget").value));
  const feedback = button.closest(".listing-card")?.querySelector(".listing-feedback") ?? get("copy-feedback");
  try {
    await navigator.clipboard.writeText(message);
    feedback.textContent = "Inquiry copied.";
  } catch {
    const field = document.createElement("textarea");
    field.value = message;
    field.setAttribute("aria-label", "Inquiry to copy");
    feedback.replaceChildren(field);
    field.focus();
    field.select();
  }
}

for (const key of Object.keys(preferences)) get(key).addEventListener("change", render);
get("zone").addEventListener("change", renderAreas);
get("reset").addEventListener("click", () => {
  for (const [key, value] of Object.entries(preferences)) get(key).value = value;
  get("zone").value = "all";
  selectedTab = "independent";
  render();
});

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.tab || button.dataset.switch || button.id === "saved-nav") {
    selectedTab = button.dataset.tab ?? button.dataset.switch ?? "saved";
    render();
    if (button.id === "saved-nav") get("listings").scrollIntoView({ block: "start" });
  }
  if (button.dataset.area) selectArea(areas.find(area => area.name === button.dataset.area));
  if (button.id === "expand-radius") {
    get("radius").value = "6";
    render();
    get("radius").focus();
  }
  if (button.id === "expand-budget") {
    get("budget").value = String(maximumRent);
    render();
    get("budget").focus();
  }
  if (button.id === "reload") loadFeed();
  if (button.dataset.copy) copyInquiry(button);
  if (button.dataset.save) {
    const id = button.dataset.save;
    if (savedIds.has(id)) savedIds.delete(id);
    else savedIds.add(id);
    try {
      localStorage.setItem("near-tcules-saved", JSON.stringify([...savedIds]));
    } catch {
      // Keep the current session usable when storage is unavailable.
    }
    render();
    [...document.querySelectorAll("[data-save]")].find(control => control.dataset.save === id)?.focus();
  }
});

addAreaOptions();
loadFeed();
