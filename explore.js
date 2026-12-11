"use strict";

(function setupTheme() {
  const button = document.getElementById("theme-toggle");
  let saved = null;
  try { saved = localStorage.getItem("home-sales-theme"); }
  catch (error) { console.warn("Theme preference is unavailable:", error); }
  const preferred = saved === "dark" || saved === "light"
    ? saved : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    button.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    button.setAttribute("aria-pressed", String(theme === "dark"));
  }
  apply(preferred);
  button.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    apply(theme);
    try { localStorage.setItem("home-sales-theme", theme); }
    catch (error) { console.warn("Could not save theme preference:", error); }
  });
}());

function initExplore(records, headers) {
  const names = ["university", "city", "state", "sale_date", "beds", "sale_price",
    "living_area_sqft", "has_basement", "latitude", "longitude"];
  const columns = Object.fromEntries(names.map((name) => [name, headers.indexOf(name)]));
  if (Object.values(columns).some((index) => index < 0)) throw new Error("Missing required Explore columns.");
  const el = (name) => document.getElementById(`explore-${name}`);
  const text = (record, name) => (record[columns[name]] || "").trim();
  const numeric = (value) => value === "" ? null : Number(value);
  const data = records.map((record) => ({
    campus: text(record, "university"),
    city: text(record, "city"),
    state: text(record, "state"),
    date: text(record, "sale_date"),
    beds: numeric(text(record, "beds")),
    price: numeric(text(record, "sale_price")),
    area: numeric(text(record, "living_area_sqft")),
    basement: text(record, "has_basement"),
    lat: numeric(text(record, "latitude")),
    lon: numeric(text(record, "longitude"))
  }));
  const unique = (values) => [...new Set(values)].sort((a, b) => String(a).localeCompare(String(b), undefined, { numeric: true }));
  const campuses = unique(data.map((r) => r.campus).filter(Boolean));
  const cityKey = (row) => JSON.stringify([row.city, row.state]);
  const cities = unique(data.filter((r) => r.city && r.state).map(cityKey));
  const cityLabel = (key) => JSON.parse(key).join(", ");
  const years = unique(data.map((r) => /^\d{4}-\d{2}-\d{2}$/.test(r.date) ? r.date.slice(0, 4) : "").filter(Boolean));
  const bedrooms = unique(data.map((r) => r.beds).filter((n) => Number.isSafeInteger(n) && n >= 0));
  const areaMax = Math.max(...data.map((r) => Number.isSafeInteger(r.area) && r.area > 0 ? r.area : 0));
  if (!campuses.length || !areaMax) throw new Error("Insufficient data for Explore controls.");
  const defaults = {
    type: "campus", location: "", year: "", beds: "", priceMin: "10000", priceMax: "5000000",
    basement: "any", areaActive: "no", areaMin: "0", areaMax: String(areaMax),
    compareA: campuses[0], compareB: campuses[1] || campuses[0], sort: "price-desc"
  };
  const ids = {
    type: "location-type", location: "location", year: "year", beds: "beds",
    priceMin: "price-min", priceMax: "price-max", basement: "basement",
    areaActive: "area-active", areaMin: "area-min", areaMax: "area-max",
    compareA: "compare-a", compareB: "compare-b", sort: "sort"
  };
  const queryNames = Object.fromEntries(Object.keys(ids).map((key) => [key, `explore_${key}`]));
  const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const count = new Intl.NumberFormat("en-US");
  const medianOf = (values) => {
    if (!values.length) return null;
    const sorted = [...values].sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  };
  function options(element, values, first, label = (v) => v) {
    element.replaceChildren();
    if (first !== null) element.add(new Option(first, ""));
    for (const value of values) element.add(new Option(label(value), String(value)));
  }
  options(el("year"), years, "All years");
  options(el("beds"), bedrooms, "Any bedrooms");
  options(el("map-campus"), campuses, "Choose a campus");
  options(el("compare-a"), campuses, null);
  options(el("compare-b"), campuses, null);
  function updateLocations(type, selected) {
    options(el("location"), type === "city" ? cities : campuses, "All locations", type === "city" ? cityLabel : (v) => v);
    el("location").value = selected;
  }
  function readControls() {
    return Object.fromEntries(Object.entries(ids).map(([key, id]) => [key, el(id).value]));
  }
  function validated(state) {
    if (!["campus", "city"].includes(state.type) ||
        !(state.location === "" || (state.type === "campus" ? campuses : cities).includes(state.location)) ||
        !(state.year === "" || years.includes(state.year)) ||
        !(state.beds === "" || bedrooms.map(String).includes(state.beds)) ||
        !["any", "0", "1", "unknown"].includes(state.basement) ||
        !["yes", "no"].includes(state.areaActive) ||
        !campuses.includes(state.compareA) || !campuses.includes(state.compareB) ||
        !["price-desc", "price-asc", "name", "count-desc"].includes(state.sort)) return false;
    for (const key of ["priceMin", "priceMax", "areaMin", "areaMax"]) {
      if (!/^\d+$/.test(state[key]) || !Number.isSafeInteger(Number(state[key]))) return false;
    }
    return Number(state.priceMin) <= Number(state.priceMax) &&
      Number(state.areaMin) <= Number(state.areaMax) && Number(state.areaMax) <= areaMax;
  }
  function setControls(state) {
    for (const [key, id] of Object.entries(ids)) {
      if (key !== "location") el(id).value = state[key];
    }
    updateLocations(state.type, state.location);
    updateSlider();
  }
  function fromUrl() {
    const params = new URL(location.href).searchParams;
    const state = { ...defaults };
    for (const [key, name] of Object.entries(queryNames)) {
      if (params.has(name)) state[key] = params.get(name);
    }
    if (!validated(state)) {
      el("error").textContent = "The shared Explore settings are invalid. Default settings are shown.";
      el("error").hidden = false;
      writeUrl(defaults);
      return defaults;
    }
    el("error").hidden = true;
    return state;
  }
  function writeUrl(state) {
    const url = new URL(location.href);
    for (const [key, name] of Object.entries(queryNames)) {
      if (state[key] === defaults[key]) url.searchParams.delete(name);
      else url.searchParams.set(name, state[key]);
    }
    history.replaceState(history.state, "", url);
  }
  function updateSlider() {
    const min = Number(el("area-min").value);
    const max = Number(el("area-max").value);
    if (!Number.isFinite(min) || !Number.isFinite(max)) return;
    const left = min / areaMax * 100;
    const right = max / areaMax * 100;
    el("area-selected").style.left = `${left}%`;
    el("area-selected").style.width = `${Math.max(0, right - left)}%`;
    for (const [id, value, low, high, pos] of [
      ["area-min-slider", min, 0, max, left], ["area-max-slider", max, min, areaMax, right]
    ]) {
      const slider = el(id);
      slider.style.left = `${pos}%`;
      slider.setAttribute("aria-valuemin", String(low));
      slider.setAttribute("aria-valuemax", String(high));
      slider.setAttribute("aria-valuenow", String(value));
      slider.setAttribute("aria-valuetext", `${count.format(value)} square feet`);
    }
  }
  function matches(row, state, ignoreLocation = false) {
    if (!Number.isSafeInteger(row.price) || row.price < 10000 || row.price > 5000000 ||
        row.price < Number(state.priceMin) || row.price > Number(state.priceMax)) return false;
    if (!ignoreLocation && state.location && (state.type === "campus" ? row.campus : cityKey(row)) !== state.location) return false;
    if (state.year && row.date.slice(0, 4) !== state.year) return false;
    if (state.beds && row.beds !== Number(state.beds)) return false;
    if (state.basement !== "any" && (row.basement || "unknown") !== state.basement) return false;
    if (state.areaActive === "yes" && (!Number.isFinite(row.area) || row.area <= 0 ||
        row.area < Number(state.areaMin) || row.area > Number(state.areaMax))) return false;
    return true;
  }
  function chartRow(container, label, value, width) {
    const row = document.createElement("div");
    row.className = "explore-chart-row";
    row.setAttribute("role", "listitem");
    const name = document.createElement("span");
    const number = document.createElement("strong");
    const track = document.createElement("div");
    const bar = document.createElement("div");
    name.textContent = label;
    number.textContent = value;
    track.className = "explore-chart-track";
    track.setAttribute("aria-hidden", "true");
    bar.className = "explore-chart-bar";
    bar.style.width = `${width}%`;
    track.append(bar);
    row.append(name, number, track);
    container.append(row);
  }
  let markers = new Map();
  function render(state) {
    const filtered = data.filter((row) => matches(row, state));
    const median = medianOf(filtered.map((row) => row.price));
    el("median").textContent = median === null ? "Not available" : currency.format(median);
    el("count").textContent = count.format(filtered.length);
    const groups = new Map();
    const yearCounts = new Map();
    for (const row of filtered) {
      const key = cityKey(row);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(row.price);
      const year = /^\d{4}-\d{2}-\d{2}$/.test(row.date) ? row.date.slice(0, 4) : "Unknown";
      yearCounts.set(year, (yearCounts.get(year) || 0) + 1);
    }
    const cityGroups = [...groups].map(([key, prices]) => ({ name: cityLabel(key), median: medianOf(prices), sales: prices.length }));
    cityGroups.sort((a, b) => state.sort === "name" ? a.name.localeCompare(b.name) :
      state.sort === "price-asc" ? a.median - b.median || a.name.localeCompare(b.name) :
      state.sort === "count-desc" ? b.sales - a.sales || a.name.localeCompare(b.name) :
      b.median - a.median || a.name.localeCompare(b.name));
    el("table").replaceChildren();
    el("city-chart").replaceChildren();
    const maxMedian = Math.max(0, ...cityGroups.map((g) => g.median));
    for (const group of cityGroups) {
      chartRow(el("city-chart"), group.name, currency.format(group.median), group.median / maxMedian * 100);
      const row = document.createElement("tr");
      for (const value of [group.name, currency.format(group.median), count.format(group.sales)]) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      }
      el("table").append(row);
    }
    el("year-chart").replaceChildren();
    const maxYear = Math.max(0, ...yearCounts.values());
    for (const [year, value] of [...yearCounts].sort(([a], [b]) => a.localeCompare(b))) {
      chartRow(el("year-chart"), year, count.format(value), value / maxYear * 100);
    }
    el("empty").hidden = filtered.length !== 0;
    if (!filtered.length) {
      el("city-chart").textContent = "No matching sales.";
      el("year-chart").textContent = "No matching sales.";
    }
    const comparison = data.filter((row) => matches(row, state, true));
    for (const key of ["a", "b"]) {
      const campus = state[key === "a" ? "compareA" : "compareB"];
      const prices = comparison.filter((row) => row.campus === campus).map((row) => row.price);
      const value = medianOf(prices);
      el(`compare-${key}-result`).textContent = value === null
        ? "No matching sales; median not available."
        : `${currency.format(value)} median · ${count.format(prices.length)} qualifying sales`;
    }
    el("map-campus").value = state.type === "campus" ? state.location : "";
    for (const [campus, marker] of markers) {
      const value = comparison.filter((row) => row.campus === campus).length;
      marker.bindPopup(`${campus.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]))}<br>${count.format(value)} matching sales (excluding location filter)`);
    }
  }
  function apply() {
    const state = readControls();
    if (!validated(state)) {
      el("error").textContent = `Enter nonnegative whole numbers in order. Living area must be between 0 and ${count.format(areaMax)} sq ft.`;
      el("error").hidden = false;
      return;
    }
    el("error").hidden = true;
    updateSlider();
    render(state);
    writeUrl(state);
  }
  function chooseCampus(campus) {
    el("location-type").value = "campus";
    updateLocations("campus", campus);
    apply();
  }
  setControls(fromUrl());
  render(readControls());
  el("status").hidden = true;
  el("content").hidden = false;
  el("filters").addEventListener("submit", (event) => event.preventDefault());
  el("location-type").addEventListener("change", () => { updateLocations(el("location-type").value, ""); apply(); });
  for (const [key, id] of Object.entries(ids)) {
    if (key === "type") continue;
    const control = el(id);
    control.addEventListener(control.tagName === "SELECT" ? "change" : "input", () => {
      if (key === "areaMin" || key === "areaMax") el("area-active").value = "yes";
      apply();
    });
  }
  el("map-campus").addEventListener("change", () => chooseCampus(el("map-campus").value));
  el("reset").addEventListener("click", () => { setControls(defaults); apply(); });
  el("copy").addEventListener("click", async () => {
    if (!validated(readControls())) {
      el("copy-status").textContent = "Correct the invalid filters before copying.";
      return;
    }
    try {
      await navigator.clipboard.writeText(location.href);
      el("copy-status").textContent = "Link copied.";
    } catch (error) {
      console.error("Could not copy Explore link:", error);
      el("copy-status").textContent = "Could not copy automatically. Copy the address from your browser.";
    }
  });
  window.addEventListener("popstate", () => { setControls(fromUrl()); render(readControls()); });

  const slider = el("area-slider");
  function moveThumb(id, value) {
    const min = Number(el("area-min").value);
    const max = Number(el("area-max").value);
    if (!Number.isFinite(min) || !Number.isFinite(max)) return;
    if (id === "area-min-slider") el("area-min").value = String(Math.max(0, Math.min(max, value)));
    else el("area-max").value = String(Math.min(areaMax, Math.max(min, value)));
    el("area-active").value = "yes";
    apply();
  }
  let active = null;
  slider.addEventListener("pointerdown", (event) => {
    const thumb = event.target.closest(".explore-area-thumb");
    if (!thumb) return;
    event.preventDefault();
    active = thumb;
    thumb.focus({ preventScroll: true });
    thumb.setPointerCapture(event.pointerId);
  });
  slider.addEventListener("pointermove", (event) => {
    if (!active) return;
    const bounds = slider.getBoundingClientRect();
    const value = Math.round(Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)) * areaMax);
    moveThumb(active.id.replace("explore-", ""), value);
  });
  slider.addEventListener("pointerup", () => { active = null; });
  slider.addEventListener("pointercancel", () => { active = null; });
  slider.addEventListener("keydown", (event) => {
    const id = event.target.id.replace("explore-", "");
    if (!["area-min-slider", "area-max-slider"].includes(id)) return;
    let value = Number(el(id === "area-min-slider" ? "area-min" : "area-max").value);
    if (["ArrowLeft", "ArrowDown"].includes(event.key)) value -= 1;
    else if (["ArrowRight", "ArrowUp"].includes(event.key)) value += 1;
    else if (event.key === "PageDown") value -= 100;
    else if (event.key === "PageUp") value += 100;
    else if (event.key === "Home") value = id === "area-min-slider" ? 0 : Number(el("area-min").value);
    else if (event.key === "End") value = id === "area-min-slider" ? Number(el("area-max").value) : areaMax;
    else return;
    event.preventDefault();
    moveThumb(id, value);
  });

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
  css.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
  css.crossOrigin = "";
  const script = document.createElement("script");
  script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
  script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
  script.crossOrigin = "";
  let mapReady = false;
  let cssReady = false;
  let scriptReady = false;
  function mapFailed() {
    if (mapReady) return;
    el("map-status").textContent = "Map unavailable. Use the campus selector below instead.";
  }
  css.onerror = mapFailed;
  script.onerror = mapFailed;
  function initializeMap() {
    if (!cssReady || !scriptReady || mapReady) return;
    if (!window.L) { mapFailed(); return; }
    try {
      el("map").hidden = false;
      const map = L.map(el("map")).setView([39, -96], 4);
      const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
      }).addTo(map);
      tiles.on("tileerror", () => { el("map-status").textContent = "Some map tiles could not load. Use the campus selector below if needed."; });
      for (const campus of campuses) {
        const rows = data.filter((row) => row.campus === campus && Number.isFinite(row.lat) &&
          Number.isFinite(row.lon) && Math.abs(row.lat) <= 90 && Math.abs(row.lon) <= 180);
        if (!rows.length) continue;
        const marker = L.marker([medianOf(rows.map((r) => r.lat)), medianOf(rows.map((r) => r.lon))], {
          title: `${campus}: median sale coordinates`,
          alt: `${campus}: median sale coordinates`,
          icon: L.divIcon({ className: "explore-marker", iconSize: [18, 18] })
        }).addTo(map);
        marker.on("click", () => chooseCampus(campus));
        markers.set(campus, marker);
      }
      mapReady = true;
      el("map-status").textContent = "Select a marker or use the campus selector below.";
      render(readControls());
    } catch (error) {
      console.error("Could not initialize the map:", error);
      el("map").hidden = true;
      mapFailed();
    }
  }
  css.onload = () => { cssReady = true; initializeMap(); };
  script.onload = () => { scriptReady = true; initializeMap(); };
  document.head.append(css, script);
  window.setTimeout(mapFailed, 10000);
}
