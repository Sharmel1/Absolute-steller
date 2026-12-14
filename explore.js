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
    "living_area_sqft", "has_basement", "has_garage", "has_fireplace", "latitude", "longitude",
    "miles_to_campus", "list_date", "contract_date", "year_built"];
  const columns = Object.fromEntries(names.map((name) => [name, headers.indexOf(name)]));
  if (Object.values(columns).some((index) => index < 0)) throw new Error("Missing required Explore columns.");
  const el = (name) => document.getElementById(`explore-${name}`);
  const text = (record, name) => (record[columns[name]] || "").trim();
  const numeric = (value) => {
    if (value === "") return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  };
  const data = records.map((record) => ({
    campus: text(record, "university"),
    city: text(record, "city"),
    state: text(record, "state"),
    date: text(record, "sale_date"),
    beds: numeric(text(record, "beds")),
    price: numeric(text(record, "sale_price")),
    area: numeric(text(record, "living_area_sqft")),
    basement: text(record, "has_basement"),
    garage: text(record, "has_garage"),
    fireplace: text(record, "has_fireplace"),
    lat: numeric(text(record, "latitude")),
    lon: numeric(text(record, "longitude")),
    distance: numeric(text(record, "miles_to_campus")),
    listDate: text(record, "list_date"),
    contractDate: text(record, "contract_date"),
    yearBuilt: numeric(text(record, "year_built"))
  }));
  const unique = (values) => [...new Set(values)].sort((a, b) => String(a).localeCompare(String(b), undefined, { numeric: true }));
  const campuses = unique(data.map((r) => r.campus).filter(Boolean));
  const cityKey = (row) => JSON.stringify([row.city, row.state]);
  const cities = unique(data.filter((r) => r.city && r.state).map(cityKey));
  const cityLabel = (key) => JSON.parse(key).join(", ");
  const years = unique(data.map((r) => parsedDate(r.date) ? r.date.slice(0, 4) : "").filter(Boolean));
  const bedrooms = unique(data.map((r) => r.beds).filter((n) => Number.isSafeInteger(n) && n >= 0));
  const areaMax = Math.max(...data.map((r) => Number.isSafeInteger(r.area) && r.area > 0 ? r.area : 0));
  const distanceMax = Math.max(...data.map((r) => Number.isFinite(r.distance) && r.distance >= 0 ? r.distance : 0));
  const distanceMin = Math.min(...data.map((r) => Number.isFinite(r.distance) && r.distance >= 0 ? r.distance : Infinity));
  const yearBuiltMin = Math.min(...data.map((r) => Number.isSafeInteger(r.yearBuilt) ? r.yearBuilt : Infinity));
  const yearBuiltMax = Math.max(...data.map((r) => Number.isSafeInteger(r.yearBuilt) ? r.yearBuilt : 0));
  if (!campuses.length || !areaMax || !Number.isFinite(distanceMin) || !yearBuiltMin || !yearBuiltMax) {
    throw new Error("Insufficient data for Explore controls.");
  }
  const defaults = {
    type: "campus", location: "", year: "", beds: "", priceMin: "10000", priceMax: "5000000",
    basement: "any", garage: "any", fireplace: "any",
    areaActive: "no", areaMin: "0", areaMax: String(areaMax),
    distanceActive: "no", distanceMin: String(distanceMin), distanceMax: String(distanceMax),
    yearBuiltActive: "no", yearBuiltMin: String(yearBuiltMin), yearBuiltMax: String(yearBuiltMax),
    compareType: "campus", compareA: campuses[0], compareB: campuses[1] || campuses[0],
    tableView: "city", sort: "price", sortDirection: "desc"
  };
  const ids = {
    type: "location-type", location: "location", year: "year", beds: "beds",
    priceMin: "price-min", priceMax: "price-max", basement: "basement",
    garage: "garage", fireplace: "fireplace",
    areaActive: "area-active", areaMin: "area-min", areaMax: "area-max",
    distanceActive: "distance-active", distanceMin: "distance-min", distanceMax: "distance-max",
    yearBuiltActive: "year-built-active", yearBuiltMin: "year-built-min", yearBuiltMax: "year-built-max",
    compareType: "compare-type", compareA: "compare-a", compareB: "compare-b",
    tableView: "table-view", sort: "sort", sortDirection: "sort-direction"
  };
  const queryNames = Object.fromEntries(Object.keys(ids).map((key) => [key, `explore_${key}`]));
  const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const count = new Intl.NumberFormat("en-US");
  const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
  const distanceFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
  const perSquareFootFormat = new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD", maximumFractionDigits: 2
  });
  const medianOf = (values) => {
    if (!values.length) return null;
    const sorted = [...values].sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  };
  function parsedDate(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return null;
    const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
    return date.getUTCFullYear() === Number(match[1]) &&
      date.getUTCMonth() === Number(match[2]) - 1 &&
      date.getUTCDate() === Number(match[3]) ? date : null;
  }
  function daysOnMarket(row) {
    const listed = parsedDate(row.listDate);
    const contracted = parsedDate(row.contractDate);
    if (!listed || !contracted || contracted < listed) return null;
    return (contracted.getTime() - listed.getTime()) / 86400000;
  }
  function validPrice(row) {
    return Number.isSafeInteger(row.price) && row.price >= 10000 && row.price <= 5000000;
  }
  function metricStats(rows) {
    const priceRows = rows.filter(validPrice);
    const dayValues = rows.map(daysOnMarket).filter((value) => value !== null);
    const squareFootValues = rows
      .filter((row) => validPrice(row) && Number.isFinite(row.area) && row.area > 0)
      .map((row) => row.price / row.area);
    const distanceValues = rows
      .map((row) => row.distance)
      .filter((value) => Number.isFinite(value) && value >= 0);
    return {
      sales: rows.length,
      price: medianOf(priceRows.map((row) => row.price)),
      priceCount: priceRows.length,
      days: medianOf(dayValues),
      daysCount: dayValues.length,
      ppsf: medianOf(squareFootValues),
      ppsfCount: squareFootValues.length,
      distance: medianOf(distanceValues),
      distanceCount: distanceValues.length
    };
  }
  function options(element, values, first, label = (v) => v) {
    element.replaceChildren();
    if (first !== null) element.add(new Option(first, ""));
    for (const value of values) element.add(new Option(label(value), String(value)));
  }
  function compareValues(type) {
    return type === "city" ? cities : campuses;
  }
  function compareLabel(type, value) {
    return type === "city" ? cityLabel(value) : value;
  }
  function updateComparisonOptions(type, selectedA, selectedB) {
    const values = compareValues(type);
    const first = values.includes(selectedA) ? selectedA : values[0];
    const second = values.includes(selectedB) ? selectedB : values[1] || values[0];
    options(el("compare-a"), values, null, (value) => compareLabel(type, value));
    options(el("compare-b"), values, null, (value) => compareLabel(type, value));
    el("compare-a").value = first;
    el("compare-b").value = second;
  }
  options(el("year"), years, "All years");
  options(el("beds"), bedrooms, "Any bedrooms");
  options(el("map-campus"), campuses, "Choose a campus");
  updateComparisonOptions("campus", defaults.compareA, defaults.compareB);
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
        !["any", "0", "1", "unknown"].includes(state.garage) ||
        !["any", "0", "1", "unknown"].includes(state.fireplace) ||
        !["yes", "no"].includes(state.areaActive) ||
        !["yes", "no"].includes(state.distanceActive) ||
        !["yes", "no"].includes(state.yearBuiltActive) ||
        !["campus", "city"].includes(state.compareType) ||
        !compareValues(state.compareType).includes(state.compareA) ||
        !compareValues(state.compareType).includes(state.compareB) ||
        !["city", "campus"].includes(state.tableView) ||
        !["price", "count", "ppsf", "days", "distance", "name"].includes(state.sort) ||
        !["asc", "desc"].includes(state.sortDirection)) return false;
    for (const key of ["priceMin", "priceMax", "areaMin", "areaMax", "distanceMin", "distanceMax",
      "yearBuiltMin", "yearBuiltMax"]) {
      if (!/^\d+(?:\.\d+)?$/.test(state[key]) || !Number.isFinite(Number(state[key]))) return false;
    }
    if (["priceMin", "priceMax", "areaMin", "areaMax", "yearBuiltMin", "yearBuiltMax"]
      .some((key) => !Number.isSafeInteger(Number(state[key])))) return false;
    return Number(state.priceMin) <= Number(state.priceMax) &&
      Number(state.areaMin) <= Number(state.areaMax) && Number(state.areaMin) >= 0 &&
      Number(state.areaMax) <= areaMax &&
      Number(state.distanceMin) <= Number(state.distanceMax) &&
      Number(state.distanceMin) >= 0 && Number(state.distanceMax) <= distanceMax &&
      Number(state.yearBuiltMin) <= Number(state.yearBuiltMax) &&
      Number(state.yearBuiltMin) >= yearBuiltMin && Number(state.yearBuiltMax) <= yearBuiltMax;
  }
  function setControls(state) {
    for (const [key, id] of Object.entries(ids)) {
      if (key !== "location") el(id).value = state[key];
    }
    updateLocations(state.type, state.location);
    updateComparisonOptions(state.compareType, state.compareA, state.compareB);
    updateRangeSlider("area");
    updateRangeSlider("distance");
    updateRangeSlider("year-built");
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
      writeUrl(defaults, true);
      return defaults;
    }
    el("error").hidden = true;
    return state;
  }
  function writeUrl(state, replace = false) {
    const url = new URL(location.href);
    for (const [key, name] of Object.entries(queryNames)) {
      if (state[key] === defaults[key]) url.searchParams.delete(name);
      else url.searchParams.set(name, state[key]);
    }
    if (url.href === location.href) return;
    if (replace) history.replaceState(history.state, "", url);
    else history.pushState({ explore: true }, "", url);
  }
  const continuousEdits = new Set();
  function commitContinuous(key, state) {
    if (!continuousEdits.has(key)) {
      history.pushState({ explore: true }, "", location.href);
      continuousEdits.add(key);
    }
    writeUrl(state, true);
  }
  function finishContinuous(key) {
    continuousEdits.delete(key);
  }
  function rangeConfig(kind) {
    if (kind === "area") return { min: 0, max: areaMax, step: 1, unit: "square feet" };
    if (kind === "distance") return { min: 0, max: distanceMax, step: 0.1, unit: "miles" };
    return { min: yearBuiltMin, max: yearBuiltMax, step: 1, unit: "year" };
  }
  function updateRangeSlider(kind) {
    const config = rangeConfig(kind);
    const minInput = el(`${kind}-min`);
    const maxInput = el(`${kind}-max`);
    const min = Number(el(`${kind}-min`).value);
    const max = Number(el(`${kind}-max`).value);
    if (!Number.isFinite(min) || !Number.isFinite(max)) return;
    minInput.min = String(config.min);
    minInput.max = String(max);
    minInput.step = String(config.step);
    maxInput.min = String(min);
    maxInput.max = String(config.max);
    maxInput.step = String(config.step);
    const span = config.max - config.min || 1;
    const left = (min - config.min) / span * 100;
    const right = (max - config.min) / span * 100;
    el(`${kind}-selected`).style.left = `${left}%`;
    el(`${kind}-selected`).style.width = `${Math.max(0, right - left)}%`;
    for (const [side, value, low, high, position] of [
      ["min", min, config.min, max, left], ["max", max, min, config.max, right]
    ]) {
      const slider = el(`${kind}-${side}-slider`);
      slider.style.left = `${position}%`;
      slider.setAttribute("aria-valuemin", String(low));
      slider.setAttribute("aria-valuemax", String(high));
      slider.setAttribute("aria-valuenow", String(value));
      slider.setAttribute("aria-valuetext", `${numberFormat.format(value)} ${config.unit}`);
    }
  }
  function matches(row, state, ignoreLocation = false) {
    if (!validPrice(row) || row.price < Number(state.priceMin) || row.price > Number(state.priceMax)) return false;
    if (!ignoreLocation && state.location && (state.type === "campus" ? row.campus : cityKey(row)) !== state.location) return false;
    if (state.year && (!parsedDate(row.date) || row.date.slice(0, 4) !== state.year)) return false;
    if (state.beds && row.beds !== Number(state.beds)) return false;
    if (state.basement !== "any" && (row.basement || "unknown") !== state.basement) return false;
    if (state.garage !== "any" && (row.garage === "0" || row.garage === "1" ? row.garage : "unknown") !== state.garage) return false;
    if (state.fireplace !== "any" && (row.fireplace === "0" || row.fireplace === "1" ? row.fireplace : "unknown") !== state.fireplace) return false;
    if (state.areaActive === "yes" && (!Number.isFinite(row.area) || row.area <= 0 ||
        row.area < Number(state.areaMin) || row.area > Number(state.areaMax))) return false;
    if (state.distanceActive === "yes" && (!Number.isFinite(row.distance) ||
        row.distance < Number(state.distanceMin) || row.distance > Number(state.distanceMax))) return false;
    if (state.yearBuiltActive === "yes" && (!Number.isSafeInteger(row.yearBuilt) ||
        row.yearBuilt < Number(state.yearBuiltMin) || row.yearBuilt > Number(state.yearBuiltMax))) return false;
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
  const campusCoordinates = new Map(campuses.map((campus) => {
    const points = data.filter((row) => row.campus === campus &&
      Number.isFinite(row.lat) && Number.isFinite(row.lon) &&
      Math.abs(row.lat) <= 90 && Math.abs(row.lon) <= 180);
    return [campus, {
      lat: medianOf(points.map((row) => row.lat)),
      lon: medianOf(points.map((row) => row.lon))
    }];
  }));
  const validCampusPoints = [...campusCoordinates.values()]
    .filter((point) => Number.isFinite(point.lat) && Number.isFinite(point.lon));
  const meanLatitude = validCampusPoints.reduce((sum, point) => sum + point.lat, 0) /
    Math.max(1, validCampusPoints.length);
  const longitudeScale = Math.cos(meanLatitude * Math.PI / 180);
  const projectedLongitudes = validCampusPoints.map((point) => point.lon * longitudeScale);
  const minProjectedLongitude = Math.min(...projectedLongitudes);
  const maxProjectedLongitude = Math.max(...projectedLongitudes);
  const minLatitude = Math.min(...validCampusPoints.map((point) => point.lat));
  const maxLatitude = Math.max(...validCampusPoints.map((point) => point.lat));
  const mapScale = Math.min(
    760 / (maxProjectedLongitude - minProjectedLongitude || 1),
    370 / (maxLatitude - minLatitude || 1)
  );
  const mapCenterLongitude = (minProjectedLongitude + maxProjectedLongitude) / 2;
  const mapCenterLatitude = (minLatitude + maxLatitude) / 2;
  const plotLeft = 450 + (minProjectedLongitude - mapCenterLongitude) * mapScale;
  const plotRight = 450 + (maxProjectedLongitude - mapCenterLongitude) * mapScale;
  const plotTop = 240 - (maxLatitude - mapCenterLatitude) * mapScale;
  const plotBottom = 240 - (minLatitude - mapCenterLatitude) * mapScale;
  const svgNS = "http://www.w3.org/2000/svg";
  function svgNode(name, attrs = {}) {
    const node = document.createElementNS(svgNS, name);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
    return node;
  }
  function coordinatePosition(point) {
    const x = 450 + (point.lon * longitudeScale - mapCenterLongitude) * mapScale;
    const y = 240 - (point.lat - mapCenterLatitude) * mapScale;
    return { x, y };
  }
  function drawLocalMap(counts, activeState) {
    const svg = el("local-map");
    const list = el("map-campus-list");
    svg.replaceChildren(
      svgNode("title", { id: "explore-local-map-title" }),
      svgNode("desc", { id: "explore-local-map-description" })
    );
    svg.querySelector("title").textContent = "Campus areas by recorded sale coordinates";
    svg.querySelector("desc").textContent = "A longitude and latitude plot showing each campus area's median sale coordinates. Select a marker or campus below to filter the dashboard.";
    svg.append(svgNode("rect", { x: 45, y: 30, width: 820, height: 420, rx: 12, class: "local-map-field" }));
    const minLon = Math.min(...validCampusPoints.map((point) => point.lon));
    const maxLon = Math.max(...validCampusPoints.map((point) => point.lon));
    for (let i = 0; i <= 4; i += 1) {
      const fraction = i / 4;
      const lon = minLon + fraction * (maxLon - minLon);
      const lat = maxLatitude - fraction * (maxLatitude - minLatitude);
      const x = coordinatePosition({ lon, lat: mapCenterLatitude }).x;
      const y = coordinatePosition({ lon: mapCenterLongitude / longitudeScale, lat }).y;
      svg.append(svgNode("line", { x1: x, y1: plotTop, x2: x, y2: plotBottom, class: "local-map-grid" }));
      svg.append(svgNode("line", { x1: plotLeft, y1: y, x2: plotRight, y2: y, class: "local-map-grid" }));
      const lonLabel = svgNode("text", { x, y: plotBottom + 20, "text-anchor": "middle", class: "local-map-axis" });
      lonLabel.textContent = `${Math.abs(lon).toFixed(1)}° W`;
      svg.append(lonLabel);
      const latLabel = svgNode("text", { x: 58, y: y + 4, "text-anchor": "end", class: "local-map-axis" });
      latLabel.textContent = `${lat.toFixed(1)}° N`;
      svg.append(latLabel);
    }
    const axisLabel = svgNode("text", { x: 450, y: 500, "text-anchor": "middle", class: "local-map-axis" });
    axisLabel.textContent = "Longitude and latitude of recorded sales";
    svg.append(axisLabel);
    const maxSales = Math.max(1, ...counts.values());
    list.replaceChildren();
    for (const campus of campuses) {
      const point = campusCoordinates.get(campus);
      const sales = counts.get(campus) || 0;
      if (Number.isFinite(point.lat) && Number.isFinite(point.lon)) {
        const { x, y } = coordinatePosition(point);
        const circle = svgNode("circle", {
          cx: x, cy: y, r: 6 + 13 * Math.sqrt(sales / maxSales),
          class: `local-map-marker${activeState.type === "campus" && activeState.location === campus ? " is-selected" : ""}`,
          tabindex: 0, role: "button", "data-campus": campus,
          "aria-label": `${campus}: ${count.format(sales)} matching sales; select campus`
        });
        const title = svgNode("title");
        title.textContent = `${campus}: ${count.format(sales)} matching sales`;
        circle.append(title);
        circle.addEventListener("click", () => chooseCampus(campus));
        circle.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            chooseCampus(campus);
          }
        });
        svg.append(circle);
      }
      const button = document.createElement("button");
      button.type = "button";
      button.className = "explore-map-campus-item";
      button.setAttribute("aria-pressed", String(activeState.type === "campus" && activeState.location === campus));
      button.textContent = `${campus} · ${count.format(sales)} matching sales`;
      button.addEventListener("click", () => chooseCampus(campus));
      list.append(button);
    }
  }
  function displayMetric(value, formatter, n, denominator) {
    return value === null ? `Not available (n=${count.format(n)})` :
      `${formatter(value)} (n=${count.format(n)} of ${count.format(denominator)})`;
  }
  function renderStats(rows) {
    const stats = metricStats(rows);
    el("count").textContent = count.format(stats.sales);
    el("median").textContent = stats.price === null ? "—" : currency.format(stats.price);
    el("price-count").textContent = `${count.format(stats.priceCount)} qualifying sale prices`;
    el("days").textContent = stats.days === null ? "—" : `${numberFormat.format(stats.days)} days`;
    el("days-count").textContent = `${count.format(stats.daysCount)} records with valid date pairs`;
    el("ppsf").textContent = stats.ppsf === null ? "—" : perSquareFootFormat.format(stats.ppsf);
    el("ppsf-count").textContent = `${count.format(stats.ppsfCount)} records with valid positive area`;
  }
  function renderTable(rows, state) {
    const groups = new Map();
    for (const row of rows) {
      const key = state.tableView === "city" ? cityKey(row) : row.campus;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(row);
    }
    const grouped = [...groups].map(([key, values]) => {
      const stats = metricStats(values);
      const associated = unique(values.map((row) => state.tableView === "city" ? row.campus : cityLabel(cityKey(row))));
      return {
        key,
        label: state.tableView === "city" ? cityLabel(key) : key,
        associated: associated.join(", "),
        ...stats
      };
    });
    const numberKeys = { count: "sales", price: "price", ppsf: "ppsf", days: "days", distance: "distance" };
    grouped.sort((a, b) => {
      const direction = state.sortDirection === "asc" ? 1 : -1;
      if (state.sort === "name") return direction * a.label.localeCompare(b.label);
      const av = a[numberKeys[state.sort]];
      const bv = b[numberKeys[state.sort]];
      if (av === null || bv === null) return av === bv ? a.label.localeCompare(b.label) : av === null ? 1 : -1;
      return direction * (av - bv) || a.label.localeCompare(b.label);
    });
    el("table-caption").textContent = `Filtered results grouped by ${state.tableView === "city" ? "city and state" : "campus area"}. Metric counts show rows with valid values.`;
    el("table").replaceChildren();
    for (const group of grouped) {
      const row = document.createElement("tr");
      const values = [
        group.label,
        group.associated || "Not available",
        count.format(group.sales),
        displayMetric(group.price, currency.format, group.priceCount, group.sales),
        displayMetric(group.ppsf, perSquareFootFormat.format, group.ppsfCount, group.sales),
        displayMetric(group.days, (value) => `${numberFormat.format(value)} days`, group.daysCount, group.sales),
        displayMetric(group.distance, (value) => `${distanceFormat.format(value)} miles`, group.distanceCount, group.sales)
      ];
      for (const value of values) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      }
      el("table").append(row);
    }
    el("table-view").value = state.tableView;
    el("sort").value = state.sort;
    el("sort-direction").textContent = state.sortDirection === "desc" ? "Descending" : "Ascending";
    el("sort-direction").setAttribute("aria-label", `Sort ${state.sortDirection === "desc" ? "ascending" : "descending"}`);
  }
  function renderComparison(rows, state) {
    for (const key of ["a", "b"]) {
      const selected = state[key === "a" ? "compareA" : "compareB"];
      const items = rows.filter((row) => (state.compareType === "campus" ? row.campus : cityKey(row)) === selected);
      const stats = metricStats(items);
      const label = compareLabel(state.compareType, selected);
      el(`compare-${key}-label`).textContent = label;
      el(`compare-${key}-result`).textContent = [
        `${count.format(stats.sales)} matching sales`,
        `Median price: ${displayMetric(stats.price, currency.format, stats.priceCount, stats.sales)}`,
        `Median days: ${displayMetric(stats.days, (value) => `${numberFormat.format(value)} days`, stats.daysCount, stats.sales)}`,
        `Median price/sq ft: ${displayMetric(stats.ppsf, perSquareFootFormat.format, stats.ppsfCount, stats.sales)}`,
        `Median distance: ${displayMetric(stats.distance, (value) => `${distanceFormat.format(value)} miles`, stats.distanceCount, stats.sales)}`
      ].join("\n");
    }
  }
  function render(state) {
    const filtered = data.filter((row) => matches(row, state));
    renderStats(filtered);
    const groups = new Map();
    const yearCounts = new Map();
    for (const row of filtered) {
      const key = cityKey(row);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(row.price);
      const year = parsedDate(row.date) ? row.date.slice(0, 4) : "Unknown";
      yearCounts.set(year, (yearCounts.get(year) || 0) + 1);
    }
    const cityGroups = [...groups].map(([key, prices]) => ({ name: cityLabel(key), median: medianOf(prices), sales: prices.length }));
    cityGroups.sort((a, b) => b.median - a.median || a.name.localeCompare(b.name));
    el("city-chart").replaceChildren();
    const maxMedian = Math.max(0, ...cityGroups.map((g) => g.median));
    for (const group of cityGroups) {
      chartRow(el("city-chart"), group.name, currency.format(group.median), maxMedian ? group.median / maxMedian * 100 : 0);
    }
    el("year-chart").replaceChildren();
    const maxYear = Math.max(0, ...yearCounts.values());
    for (const [year, value] of [...yearCounts].sort(([a], [b]) => a.localeCompare(b))) {
      chartRow(el("year-chart"), year, count.format(value), maxYear ? value / maxYear * 100 : 0);
    }
    el("empty").hidden = filtered.length !== 0;
    if (!filtered.length) {
      el("city-chart").textContent = "No matching sales. Adjust or reset filters to see results.";
      el("year-chart").textContent = "No matching sales.";
    }
    renderTable(filtered, state);
    const comparison = data.filter((row) => matches(row, state, true));
    updateComparisonOptions(state.compareType, state.compareA, state.compareB);
    el("compare-type").value = state.compareType;
    renderComparison(comparison, state);
    const campusCounts = new Map(campuses.map((campus) => [campus, 0]));
    for (const row of comparison) campusCounts.set(row.campus, (campusCounts.get(row.campus) || 0) + 1);
    drawLocalMap(campusCounts, state);
    el("map-campus").value = state.type === "campus" ? state.location : "";
    for (const [campus, marker] of markers) {
      const value = campusCounts.get(campus) || 0;
      const max = Math.max(1, ...campusCounts.values());
      marker.setRadius(6 + 13 * Math.sqrt(value / max));
      marker.setStyle({ fillOpacity: value ? 0.9 : 0.35 });
      marker.setTooltipContent(`${campus} · ${count.format(value)} matching sales`);
      marker.setPopupContent(`${campus} · ${count.format(value)} matching sales`);
    }
  }
  function apply(historyMode = "push", continuousKey = "") {
    const state = readControls();
    if (!validated(state)) {
      el("error").textContent = "Enter valid inclusive range endpoints in order and within the displayed bounds.";
      el("error").hidden = false;
      return;
    }
    el("error").hidden = true;
    updateRangeSlider("area");
    updateRangeSlider("distance");
    updateRangeSlider("year-built");
    render(state);
    if (historyMode === "continuous") commitContinuous(continuousKey, state);
    else writeUrl(state);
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
  el("location-type").addEventListener("change", () => {
    updateLocations(el("location-type").value, "");
    apply();
  });
  el("location").addEventListener("change", () => apply());
  for (const key of ["year", "beds", "basement", "garage", "fireplace", "areaActive",
    "distanceActive", "yearBuiltActive", "compareType", "compareA", "compareB", "tableView", "sort"]) {
    el(ids[key]).addEventListener("change", () => {
      if (key === "compareType") {
        updateComparisonOptions(el("compare-type").value, "", "");
      }
      apply();
    });
  }
  el("sort-direction").addEventListener("click", () => {
    el("sort-direction").value = readControls().sortDirection === "desc" ? "asc" : "desc";
    apply();
  });
  for (const [key, id] of [["priceMin", "price-min"], ["priceMax", "price-max"]]) {
    const control = el(id);
    control.addEventListener("input", () => apply("continuous", "price-range"));
    control.addEventListener("change", () => finishContinuous("price-range"));
  }
  for (const kind of ["area", "distance", "year-built"]) {
    const activeKey = kind === "area" ? "area-active" : `${kind}-active`;
    for (const side of ["min", "max"]) {
      const input = el(`${kind}-${side}`);
      input.addEventListener("input", () => {
        el(activeKey).value = "yes";
        apply("continuous", `${kind}-range`);
      });
      input.addEventListener("change", () => finishContinuous(`${kind}-range`));
    }
  }
  el("map-campus").addEventListener("change", () => {
    if (el("map-campus").value) chooseCampus(el("map-campus").value);
  });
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
  window.addEventListener("popstate", () => {
    continuousEdits.clear();
    const state = fromUrl();
    setControls(state);
    render(state);
  });
  let activeThumb = null;
  function moveThumb(kind, side, rawValue) {
    const config = rangeConfig(kind);
    const minInput = el(`${kind}-min`);
    const maxInput = el(`${kind}-max`);
    const currentMin = Number(minInput.value);
    const currentMax = Number(maxInput.value);
    const scale = config.step === 0.1 ? 10 : 1;
    const value = Math.round(Math.max(config.min, Math.min(config.max, rawValue)) * scale) / scale;
    const previousMin = currentMin;
    const previousMax = currentMax;
    const activeControl = el(kind === "area" ? "area-active" : `${kind}-active`);
    const wasActive = activeControl.value;
    if (side === "min") minInput.value = String(Math.min(currentMax, value));
    else maxInput.value = String(Math.max(currentMin, value));
    activeControl.value = "yes";
    if (Number(minInput.value) === previousMin && Number(maxInput.value) === previousMax && wasActive === "yes") return;
    apply("continuous", `${kind}-range`);
  }
  document.querySelectorAll(".explore-area-slider").forEach((slider) => {
    slider.addEventListener("pointerdown", (event) => {
      const thumb = event.target.closest(".explore-area-thumb");
      if (!thumb) return;
      event.preventDefault();
      activeThumb = { slider, thumb };
      thumb.focus({ preventScroll: true });
      thumb.setPointerCapture(event.pointerId);
    });
    slider.addEventListener("pointermove", (event) => {
      if (!activeThumb || activeThumb.slider !== slider) return;
      const match = /^explore-(area|distance|year-built)-(min|max)-slider$/.exec(activeThumb.thumb.id);
      if (!match) return;
      const [, kind, side] = match;
      const config = rangeConfig(kind);
      const bounds = slider.getBoundingClientRect();
      const fraction = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      const step = config.step;
      const value = Math.round((config.min + fraction * (config.max - config.min)) / step) * step;
      moveThumb(kind, side, value);
    });
    const stopDrag = () => {
      if (!activeThumb || activeThumb.slider !== slider) return;
      const match = /^explore-(area|distance|year-built)-/.exec(activeThumb.thumb.id);
      if (match) finishContinuous(`${match[1]}-range`);
      activeThumb = null;
    };
    slider.addEventListener("pointerup", stopDrag);
    slider.addEventListener("pointercancel", stopDrag);
    slider.addEventListener("keydown", (event) => {
      const match = /^explore-(area|distance|year-built)-(min|max)-slider$/.exec(event.target.id);
      if (!match) return;
      const [, kind, side] = match;
      const config = rangeConfig(kind);
      const input = el(`${kind}-${side}`);
      let value = Number(input.value);
      if (["ArrowLeft", "ArrowDown"].includes(event.key)) value -= config.step;
      else if (["ArrowRight", "ArrowUp"].includes(event.key)) value += config.step;
      else if (event.key === "PageDown") value -= config.step * 10;
      else if (event.key === "PageUp") value += config.step * 10;
      else if (event.key === "Home") value = side === "min" ? config.min : Number(el(`${kind}-min`).value);
      else if (event.key === "End") value = side === "min" ? Number(el(`${kind}-max`).value) : config.max;
      else return;
      event.preventDefault();
      moveThumb(kind, side, value);
    });
    slider.addEventListener("keyup", (event) => {
      const match = /^explore-(area|distance|year-built)-(min|max)-slider$/.exec(event.target.id);
      if (match) finishContinuous(`${match[1]}-range`);
    });
    slider.addEventListener("blur", (event) => {
      const match = /^explore-(area|distance|year-built)-(min|max)-slider$/.exec(event.target.id);
      if (match) finishContinuous(`${match[1]}-range`);
    }, true);
  });

  let mapReady = false;
  let mapLoading = false;
  let map;
  let mapCss;
  let mapScript;
  let mapCssReady = false;
  let mapScriptReady = false;
  function showLocalMap(message = "Local coordinate map ready. Online street tiles are optional.") {
    el("local-map").hidden = false;
    el("map-campus-list").hidden = false;
    el("map").hidden = true;
    el("map-local").hidden = true;
    el("map-online").hidden = false;
    el("map-status").textContent = message;
  }
  function showOnlineMap() {
    if (!mapReady) return;
    el("local-map").hidden = true;
    el("map-campus-list").hidden = true;
    el("map").hidden = false;
    el("map-local").hidden = false;
    el("map-online").hidden = true;
    el("map-status").textContent = "Street map uses OpenStreetMap tiles; recorded sale coordinates mark campus areas.";
    map.invalidateSize();
  }
  function mapFailed() {
    mapLoading = false;
    el("map").hidden = true;
    el("map-online").disabled = false;
    el("map-online").textContent = "Retry online street map";
    showLocalMap("Online map resources are unavailable. The local coordinate map remains available.");
  }
  function initializeMap() {
    if (mapReady || !mapCssReady || !mapScriptReady || !window.L) return;
    try {
      map = L.map(el("map"));
      const points = [...campusCoordinates.values()]
        .filter((point) => Number.isFinite(point.lat) && Number.isFinite(point.lon))
        .map((point) => [point.lat, point.lon]);
      if (points.length) map.fitBounds(points, { padding: [24, 24], maxZoom: 6 });
      const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
      }).addTo(map);
      tiles.on("tileerror", () => {
        el("map-status").textContent = "Some street tiles could not load. Switch to the local coordinate map or use the selector.";
      });
      for (const campus of campuses) {
        const point = campusCoordinates.get(campus);
        if (!Number.isFinite(point.lat) || !Number.isFinite(point.lon)) continue;
        const marker = L.circleMarker([point.lat, point.lon], {
          radius: 8, color: "#ffffff", weight: 2, fillColor: "#4169e1", fillOpacity: 0.9,
          title: `${campus}: median recorded sale coordinates`, keyboard: true
        }).addTo(map);
        marker.on("click", () => chooseCampus(campus));
        marker.bindTooltip(`${campus}: matching sales`, { sticky: true });
        marker.bindPopup(`${campus}: matching sales`);
        markers.set(campus, marker);
      }
      mapReady = true;
      showOnlineMap();
      render(readControls());
    } catch (error) {
      console.error("Could not initialize the map:", error);
      mapFailed();
    }
  }
  el("map-local").addEventListener("click", () => showLocalMap());
  el("map-online").addEventListener("click", () => {
    if (mapReady) {
      showOnlineMap();
      return;
    }
    if (mapLoading) return;
    mapLoading = true;
    el("map-online").disabled = true;
    el("map-status").textContent = "Loading online map resources; local map remains available.";
    mapCss = document.createElement("link");
    mapCss.rel = "stylesheet";
    mapCss.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    mapCss.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
    mapCss.crossOrigin = "";
    mapScript = document.createElement("script");
    mapScript.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    mapScript.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
    mapScript.crossOrigin = "";
    mapCss.onerror = mapFailed;
    mapScript.onerror = mapFailed;
    mapCss.onload = () => { mapCssReady = true; initializeMap(); };
    mapScript.onload = () => { mapScriptReady = true; initializeMap(); };
    document.head.append(mapCss, mapScript);
    window.setTimeout(() => {
      if (!mapReady && mapLoading) mapFailed();
    }, 10000);
  });
  showLocalMap();
}
