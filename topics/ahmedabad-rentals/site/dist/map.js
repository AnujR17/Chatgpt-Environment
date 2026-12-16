import { office } from "./rentals.js";

const zoom = 12;
const tileSize = 256;
const extent = tileSize * 2 ** zoom;

function pixel(lat, lon) {
  const phi = lat * Math.PI / 180;
  return {
    x: (lon + 180) / 360 * extent,
    y: (1 - Math.asinh(Math.tan(phi)) / Math.PI) / 2 * extent
  };
}

const center = pixel(office.lat, office.lon);
const pixelsPerKm = extent / (40075.0167 * Math.cos(office.lat * Math.PI / 180));
const map = document.querySelector("#map");
const tiles = document.querySelector("#map-tiles");
const overlay = document.querySelector("#map-overlay");

export function initMap(areas, onSelect) {
  const anchor = document.createElement("a");
  anchor.className = "map-location map-anchor";
  anchor.href = office.maps;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.setAttribute("aria-label", "Open the Tcules office in Google Maps");
  anchor.innerHTML = '<span class="map-label">Tcules</span><span class="anchor-icon"><svg aria-hidden="true"><use href="#i-building"/></svg></span>';

  const rings = [
    [6, "outer"],
    [5, "preferred"],
    [5, "active"]
  ].map(([size, style]) => {
    const ring = document.createElement("div");
    ring.className = `radius-ring ${style}`;
    ring.dataset.size = size;
    overlay.append(ring);
    return ring;
  });

  const pins = [];
  for (const area of areas.filter(({ mapLabel }) => mapLabel)) {
    const point = pixel(area.lat, area.lon);
    const pin = document.createElement("button");
    pin.className = "map-location";
    pin.type = "button";
    pin.setAttribute("aria-label", `Find rentals in ${area.name}`);
    pin.setAttribute("aria-pressed", "false");
    const label = document.createElement("span");
    label.className = "map-label";
    label.textContent = area.mapLabel;
    pin.append(label);
    pin.addEventListener("click", () => onSelect(area));
    pins.push({ pin, point, name: area.name, mobile: area.mobile !== false });
    overlay.append(pin);
  }
  overlay.append(anchor);

  const visibleTiles = new Map();
  let selection = "all";
  let radius = 5;

  function place(element, x, y) {
    element.style.left = `${x}px`;
    element.style.top = `${y}px`;
  }

  function render() {
    const { width, height } = map.getBoundingClientRect();
    if (!width || !height) return;
    const scale = Math.min(width / 355, height / 370, 1.17);
    const originX = width * .5;
    const originY = height * .52;
    const left = center.x - originX / scale;
    const top = center.y - originY / scale;
    const needed = new Set();

    for (let x = Math.floor(left / tileSize); x <= Math.floor((left + width / scale) / tileSize); x++) {
      for (let y = Math.floor(top / tileSize); y <= Math.floor((top + height / scale) / tileSize); y++) {
        const key = `${x}/${y}`;
        let image = visibleTiles.get(key);
        if (!image) {
          image = document.createElement("img");
          image.alt = "";
          image.decoding = "async";
          image.hidden = true;
          image.addEventListener("load", () => { image.hidden = false; }, { once: true });
          image.src = `https://basemaps.cartocdn.com/light_nolabels/${zoom}/${key}.png`;
          tiles.append(image);
          visibleTiles.set(key, image);
        }
        needed.add(key);
        image.style.width = image.style.height = `${tileSize * scale + 1}px`;
        place(image, (x * tileSize - left) * scale, (y * tileSize - top) * scale);
      }
    }
    for (const [key, image] of visibleTiles) {
      if (needed.has(key)) continue;
      image.remove();
      visibleTiles.delete(key);
    }

    rings[2].dataset.size = radius;
    rings[2].hidden = radius === 5;
    for (const ring of rings) {
      const diameter = 2 * Number(ring.dataset.size) * pixelsPerKm * scale;
      ring.style.width = ring.style.height = `${diameter}px`;
      place(ring, originX, originY);
    }
    for (const { name, pin, point, mobile } of pins) {
      const x = (point.x - left) * scale;
      const y = (point.y - top) * scale;
      pin.hidden = x < 25 || x > width - 25 || y < 32 || y > height - 37 ||
        (width < 540 && !mobile && name !== selection);
      pin.setAttribute("aria-pressed", String(name === selection));
      place(pin, x, y);
    }
    place(anchor, originX, originY);
  }

  new ResizeObserver(render).observe(map);
  return (nextSelection, nextRadius) => {
    selection = nextSelection;
    radius = nextRadius;
    render();
  };
}
