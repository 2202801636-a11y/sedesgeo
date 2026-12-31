const STORAGE_KEY = "cdmx_sedes_custom_v1";
const COMPARE_KEY = "cdmx_sedes_compare_v1";

const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#e2e8f0"/>
      <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="24">Imagen no disponible</text>
      <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#64748b" font-family="sans-serif" font-size="16">Usa "Agregar Sede Real" para pegar fotos del portal</text>
    </svg>`
  );

let customListings = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let compareIds = JSON.parse(localStorage.getItem(COMPARE_KEY) || "[]");
let carouselIndex = {};
let markersById = {};
let map;
let markersLayer;

function initMap() {
  map = L.map("map").setView([19.358, -99.275], 13);

  // Esri World Street Map, Topo e Imagery funcionan sin API key incluso desde file://
  const esriStreets = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      attribution: "Tiles &copy; Esri"
    }
  );

  const esriTopo = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      attribution: "Tiles &copy; Esri"
    }
  );

  const esriSat = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      attribution: "Tiles &copy; Esri"
    }
  );

  esriStreets.addTo(map);
  L.control
    .layers(
      {
        "Mapa Calles (Esri)": esriStreets,
        "Mapa Topográfico": esriTopo,
        "Vista Satelital": esriSat
      },
      null,
      { position: "topright" }
    )
    .addTo(map);

  markersLayer = L.layerGroup().addTo(map);
}

function getAllListings() {
  return [...customListings, ...(window.RENTAL_DATA || [])];
}

function formatMXN(num) {
  return "$" + Number(num || 0).toLocaleString("es-MX") + " MXN";
}

function applyPreset(preset) {
  document.querySelectorAll(".preset-bar .btn").forEach((b) => b.classList.remove("active"));
  if (preset === "santafe") {
    document.getElementById("preset-santafe").classList.add("active");
    document.getElementById("f-zone").value = "santafe";
    document.getElementById("f-type").value = "all";
    document.getElementById("f-max-price").value = "";
    document.getElementById("f-min-area").value = "200";
    document.getElementById("f-max-area").value = "300";
    document.getElementById("f-parking").value = "4";
    document.getElementById("f-sort").value = "area-250";
  } else if (preset === "sur") {
    document.getElementById("preset-sur").classList.add("active");
    document.getElementById("f-zone").value = "sur";
    document.getElementById("f-type").value = "all";
    document.getElementById("f-max-price").value = "65000";
    document.getElementById("f-min-area").value = "180";
    document.getElementById("f-max-area").value = "";
    document.getElementById("f-parking").value = "3";
    document.getElementById("f-sort").value = "price-asc";
  } else {
    document.getElementById("preset-all").classList.add("active");
    document.getElementById("f-zone").value = "all";
    document.getElementById("f-type").value = "all";
    document.getElementById("f-max-price").value = "";
    document.getElementById("f-min-area").value = "";
    document.getElementById("f-max-area").value = "";
    document.getElementById("f-parking").value = "0";
    document.getElementById("f-sort").value = "price-asc";
  }
  render();
}

function getFilteredListings() {
  const zone = document.getElementById("f-zone").value;
  const type = document.getElementById("f-type").value;
  const maxPrice = Number(document.getElementById("f-max-price").value || 0);
  const minArea = Number(document.getElementById("f-min-area").value || 0);
  const maxArea = Number(document.getElementById("f-max-area").value || 0);
  const minParking = Number(document.getElementById("f-parking").value || 0);
  const sort = document.getElementById("f-sort").value;

  let list = getAllListings().filter((item) => {
    if (zone !== "all" && item.zoneGroup !== zone) return false;
    if (type !== "all" && item.type !== type) return false;
    if (maxPrice > 0 && item.price > maxPrice) return false;
    if (minArea > 0 && item.area < minArea) return false;
    if (maxArea > 0 && item.area > maxArea) return false;
    if (minParking > 0 && item.parking < minParking) return false;
    return true;
  });

  list.sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-m2") return a.price / a.area - b.price / b.area;
    if (sort === "area-250") return Math.abs(a.area - 250) - Math.abs(b.area - 250);
    if (sort === "total-asc") return a.price + (a.maintenance || 0) - (b.price + (b.maintenance || 0));
    return 0;
  });

  return list;
}

function updatePortalLinks() {
  const zone = document.getElementById("f-zone").value;
  const container = document.getElementById("portal-links");

  const links =
    zone === "santafe"
      ? [
          { name: "Spot2 (Oficinas/Locales Santa Fe)", url: "https://www.spot2.mx/" },
          { name: "Inmuebles24 (Locales Santa Fe)", url: "https://www.inmuebles24.com/locales-comerciales-en-renta-en-santa-fe-cuajimalpa.html" },
          { name: "Inmuebles24 (Oficinas Santa Fe)", url: "https://www.inmuebles24.com/oficinas-en-renta-en-santa-fe-alvaro-obregon.html" },
          { name: "Lamudi (Locales Santa Fe)", url: "https://www.lamudi.com.mx/cdmx/cuajimalpa-de-morelos/santa-fe/local-comercial/renta/" },
          { name: "Propiedades.com (Cuajimalpa)", url: "https://propiedades.com/cdmx/cuajimalpa-de-morelos/locales-comerciales-renta" }
        ]
      : [
          { name: "Inmuebles24 (Locales Tlalpan)", url: "https://www.inmuebles24.com/locales-comerciales-en-renta-en-tlalpan.html" },
          { name: "Inmuebles24 (Locales Coyoacán)", url: "https://www.inmuebles24.com/locales-comerciales-en-renta-en-coyoacan.html" },
          { name: "Lamudi (Locales Tlalpan)", url: "https://www.lamudi.com.mx/cdmx/tlalpan/local-comercial/renta/" },
          { name: "Lamudi (Locales Coyoacán)", url: "https://www.lamudi.com.mx/cdmx/coyoacan/local-comercial/renta/" },
          { name: "Propiedades.com (Á. Obregón)", url: "https://propiedades.com/cdmx/alvaro-obregon/locales-comerciales-renta" }
        ];

  container.innerHTML = links
    .map(
      (l) =>
        `<a class="btn btn-sm" href="${l.url}" target="_blank" rel="noopener noreferrer">↗ ${l.name}</a>`
    )
    .join("");
}

function nextImage(id, delta, total) {
  const cur = carouselIndex[id] || 0;
  carouselIndex[id] = (cur + delta + total) % total;
  renderCardsOnly();
}

function openLightbox(src, caption) {
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox-caption").textContent = caption;
  document.getElementById("lightbox-modal").classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox-modal").classList.remove("open");
}

function focusOnMap(id) {
  const marker = markersById[id];
  if (marker) {
    map.setView(marker.getLatLng(), 15, { animate: true });
    marker.openPopup();
  }
  document.querySelectorAll(".card").forEach((c) => c.classList.remove("highlighted"));
  const card = document.getElementById("card-" + id);
  if (card) {
    card.classList.add("highlighted");
    card.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function toggleCompare(id) {
  if (compareIds.includes(id)) {
    compareIds = compareIds.filter((x) => x !== id);
  } else {
    if (compareIds.length >= 4) {
      alert("Puedes comparar hasta 4 sedes a la vez.");
      return;
    }
    compareIds.push(id);
  }
  localStorage.setItem(COMPARE_KEY, JSON.stringify(compareIds));
  renderCardsOnly();
  renderCompare();
}

function clearCompare() {
  compareIds = [];
  localStorage.setItem(COMPARE_KEY, "[]");
  renderCardsOnly();
  renderCompare();
}

function deleteCustom(id) {
  customListings = customListings.filter((x) => x.id !== id);
  compareIds = compareIds.filter((x) => x !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(customListings));
  localStorage.setItem(COMPARE_KEY, JSON.stringify(compareIds));
  render();
}

let currentFiltered = [];

function render() {
  updatePortalLinks();
  currentFiltered = getFilteredListings();
  document.getElementById("results-count").textContent = `${currentFiltered.length} espacios encontrados para sede`;
  renderCardsOnly();
  renderMapMarkers();
  renderCompare();
}

function renderCardsOnly() {
  const grid = document.getElementById("cards-grid");
  if (currentFiltered.length === 0) {
    grid.innerHTML = `<div class="card" style="padding:20px; grid-column:1/-1;">
      <strong>No hay resultados con estos filtros.</strong>
      <p style="color:var(--muted); margin:6px 0 0;">Prueba ampliar el rango de m² o cajones, o agrega un anuncio real con el botón superior.</p>
    </div>`;
    return;
  }

  grid.innerHTML = currentFiltered
    .map((item) => {
      const imgs = item.images && item.images.length ? item.images : [FALLBACK_IMG];
      const idx = (carouselIndex[item.id] || 0) % imgs.length;
      const priceM2 = Math.round(item.price / item.area);
      const isCompared = compareIds.includes(item.id);
      const maintText = item.maintenance > 0 ? `+ ${formatMXN(item.maintenance)} mant.` : "Mant. $0 / N/A";

      return `
        <article class="card" id="card-${item.id}">
          <div class="carousel">
            <img src="${imgs[idx]}" alt="${item.title}" onerror="this.src='${FALLBACK_IMG}'" onclick="openLightbox('${imgs[idx]}', '${item.title.replace(/'/g, "\\'")}')" />
            <div class="card-badges">
              <span class="badge ${item.isSample ? "badge-sample" : "badge-user"}">
                ${item.isSample ? "Referencia mercado" : "Tu sede"}
              </span>
              <span class="badge badge-zone">${item.type}</span>
            </div>
            ${
              imgs.length > 1
                ? `<button class="carousel-btn prev" onclick="nextImage('${item.id}', -1, ${imgs.length})">‹</button>
                   <button class="carousel-btn next" onclick="nextImage('${item.id}', 1, ${imgs.length})">›</button>
                   <span class="carousel-counter">${idx + 1}/${imgs.length}</span>`
                : ""
            }
          </div>
          <div class="card-body">
            <div class="price-row">
              <span class="price">${formatMXN(item.price)}</span>
              <span class="price-m2">$${priceM2.toLocaleString("es-MX")}/m²</span>
            </div>
            <h3 class="card-title">${item.title}</h3>
            <div class="card-address">📍 ${item.colonia}, ${item.alcaldia} · <small>${maintText}</small></div>
            <div class="specs">
              <span>📐 <strong>${item.area} m²</strong></span>
              <span>🚗 <strong>${item.parking}</strong> estac.</span>
              <span>🚿 ${item.bathrooms} baños</span>
            </div>
            <div class="pros-cons">
              ${item.usoSuelo ? `<div>🏛️ <strong>Uso:</strong> ${item.usoSuelo}</div>` : ""}
              ${item.accesibilidad ? `<div>♿ <strong>Acceso:</strong> ${item.accesibilidad}</div>` : ""}
              ${item.pros && item.pros.length ? `<div>✅ ${item.pros.slice(0, 2).join(" · ")}</div>` : ""}
              ${item.cons && item.cons.length ? `<div class="con-line">⚠️ ${item.cons[0]}</div>` : ""}
            </div>
            <div class="card-actions">
              <button class="btn btn-sm" onclick="focusOnMap('${item.id}')">🗺️ Ver mapa</button>
              <button class="btn btn-sm ${isCompared ? "btn-success" : ""}" onclick="toggleCompare('${item.id}')">
                ${isCompared ? "✓ En comparador" : "⚖️ Comparar"}
              </button>
              <button class="btn btn-sm" onclick="downloadListingReport('${item.id}')">⬇️ Ficha</button>
              ${
                item.portalUrl
                  ? `<a class="btn btn-sm" href="${item.portalUrl}" target="_blank" rel="noopener noreferrer">🔗 Portal</a>`
                  : ""
              }
              ${
                !item.isSample
                  ? `<button class="btn btn-sm" style="color:#dc2626;" onclick="deleteCustom('${item.id}')">🗑️</button>`
                  : ""
              }
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderMapMarkers() {
  markersLayer.clearLayers();
  markersById = {};
  const bounds = [];

  currentFiltered.forEach((item) => {
    if (!item.lat || !item.lng) return;
    const shortPrice = "$" + Math.round(item.price / 1000) + "k";
    const icon = L.divIcon({
      className: "custom-price-pin",
      html: `<div style="background:${item.isSample ? "#0284c7" : "#16a34a"};color:#fff;padding:4px 8px;border-radius:999px;font-weight:700;font-size:12px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.5);white-space:nowrap;">${shortPrice} · ${item.area}m²</div>`,
      iconSize: [95, 26],
      iconAnchor: [47, 13]
    });

    const img = item.images && item.images[0] ? item.images[0] : FALLBACK_IMG;
    const marker = L.marker([item.lat, item.lng], { icon }).addTo(markersLayer);
    marker.bindPopup(`
      <div style="width:220px; font-family:sans-serif;">
        <img src="${img}" onerror="this.src='${FALLBACK_IMG}'" style="width:100%;height:110px;object-fit:cover;border-radius:6px;margin-bottom:6px;" />
        <strong style="font-size:13px;">${item.title}</strong><br/>
        <span style="color:#0284c7;font-weight:700;">${formatMXN(item.price)}</span><br/>
        <small>${item.area} m² · ${item.parking} estac. · ${item.type}</small>
      </div>
    `);
    marker.on("click", () => {
      document.querySelectorAll(".card").forEach((c) => c.classList.remove("highlighted"));
      const card = document.getElementById("card-" + item.id);
      if (card) card.classList.add("highlighted");
    });

    markersById[item.id] = marker;
    bounds.push([item.lat, item.lng]);
  });

  if (bounds.length > 0) {
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
  }
}

function renderCompare() {
  const sec = document.getElementById("compare-section");
  const wrap = document.getElementById("compare-table-wrap");
  const all = getAllListings();
  const items = compareIds.map((id) => all.find((x) => x !== undefined && x.id === id)).filter(Boolean);
  document.getElementById("compare-count").textContent = items.length;

  if (items.length === 0) {
    sec.style.display = "none";
    return;
  }
  sec.style.display = "block";

  const rows = [
    { label: "Sede / Espacio", fn: (x) => `<strong>${x.title}</strong><br><small>${x.colonia}, ${x.alcaldia}</small>` },
    { label: "Tipo", fn: (x) => x.type },
    { label: "Uso de Suelo", fn: (x) => x.usoSuelo || "Por confirmar" },
    { label: "Accesibilidad", fn: (x) => x.accesibilidad || "Por confirmar" },
    { label: "Renta mensual", fn: (x) => `<strong style="color:#38bdf8;">${formatMXN(x.price)}</strong>` },
    { label: "Mantenimiento", fn: (x) => (x.maintenance > 0 ? formatMXN(x.maintenance) : "Incluido / $0") },
    { label: "Costo Total Mensual", fn: (x) => `<strong>${formatMXN(x.price + (x.maintenance || 0))}</strong>` },
    { label: "Superficie", fn: (x) => `${x.area} m²` },
    { label: "Costo por m²", fn: (x) => `$${Math.round(x.price / x.area).toLocaleString("es-MX")} / m²` },
    { label: "Estacionamiento", fn: (x) => `${x.parking} cajones` },
    { label: "Ventajas", fn: (x) => (x.pros || []).join(", ") || "—" },
    { label: "Consideraciones", fn: (x) => (x.cons || []).join(", ") || "—" }
  ];

  wrap.innerHTML = `
    <table class="compare-table">
      <tbody>
        ${rows
          .map(
            (r) => `
          <tr>
            <th>${r.label}</th>
            ${items.map((it) => `<td>${r.fn(it)}</td>`).join("")}
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function openAddModal() {
  document.getElementById("add-modal").classList.add("open");
}

function closeAddModal() {
  document.getElementById("add-modal").classList.remove("open");
}

function saveNewProperty(e) {
  e.preventDefault();
  const zone = document.getElementById("n-zone").value;
  const defaultCoords =
    zone === "santafe"
      ? [19.359 + (Math.random() - 0.5) * 0.015, -99.275 + (Math.random() - 0.5) * 0.015]
      : [19.305 + (Math.random() - 0.5) * 0.02, -99.148 + (Math.random() - 0.5) * 0.02];

  const latVal = parseFloat(document.getElementById("n-lat").value);
  const lngVal = parseFloat(document.getElementById("n-lng").value);
  const imgsRaw = document.getElementById("n-images").value.trim();
  const prosRaw = document.getElementById("n-pros").value.trim();

  const newProp = {
    id: "user-" + Date.now(),
    isSample: false,
    zoneGroup: zone,
    alcaldia: document.getElementById("n-alcaldia").value.trim(),
    colonia: document.getElementById("n-colonia").value.trim(),
    title: document.getElementById("n-title").value.trim(),
    type: document.getElementById("n-type").value,
    usoSuelo: document.getElementById("n-uso").value.trim(),
    accesibilidad: document.getElementById("n-acc").value.trim(),
    price: Number(document.getElementById("n-price").value),
    maintenance: Number(document.getElementById("n-maint").value || 0),
    area: Number(document.getElementById("n-area").value),
    parking: Number(document.getElementById("n-parking").value),
    bathrooms: Number(document.getElementById("n-baths").value || 1),
    lat: isNaN(latVal) ? defaultCoords[0] : latVal,
    lng: isNaN(lngVal) ? defaultCoords[1] : lngVal,
    portalUrl: document.getElementById("n-url").value.trim(),
    images: imgsRaw ? imgsRaw.split(",").map((s) => s.trim()).filter(Boolean) : [FALLBACK_IMG],
    pros: prosRaw ? prosRaw.split(",").map((s) => s.trim()).filter(Boolean) : [],
    cons: []
  };

  customListings.unshift(newProp);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(customListings));
  e.target.reset();
  closeAddModal();
  document.getElementById("f-zone").value = zone;
  render();
}

function downloadListingReport(id) {
  const item = getAllListings().find((x) => x.id === id);
  if (!item) return;
  const total = item.price + (item.maintenance || 0);
  const priceM2 = Math.round(item.price / item.area);
  const mapsUrl = item.lat && item.lng ? `https://www.google.com/maps?q=${item.lat},${item.lng}` : "";
  const img = item.images && item.images[0] ? item.images[0] : "";

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Ficha de Sede - ${item.title}</title>
  <style>
    body { font-family: Segoe UI, Arial, sans-serif; color: #0f172a; max-width: 820px; margin: 32px auto; padding: 0 20px; }
    h1 { font-size: 22px; margin-bottom: 6px; }
    .sub { color: #475569; margin-bottom: 18px; }
    img { width: 100%; max-height: 340px; object-fit: cover; border-radius: 10px; margin-bottom: 18px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 18px; }
    th, td { border: 1px solid #cbd5e1; padding: 10px 12px; text-align: left; }
    th { background: #f8fafc; width: 220px; color: #334155; }
    .btn-print { background: #0284c7; color: #fff; border: none; padding: 10px 16px; border-radius: 8px; cursor: pointer; font-weight: 600; }
    @media print { .btn-print { display: none; } }
  </style>
</head>
<body>
  <button class="btn-print" onclick="window.print()">🖨️ Imprimir / Guardar como PDF</button>
  <h1>${item.title}</h1>
  <div class="sub">📍 ${item.address || item.colonia + ", " + item.alcaldia} (${item.isSample ? "Referencia de mercado" : "Sede registrada"})</div>
  ${img ? `<img src="${img}" alt="${item.title}" />` : ""}
  <table>
    <tr><th>Tipo de espacio</th><td>${item.type}</td></tr>
    <tr><th>Renta mensual</th><td><strong>${formatMXN(item.price)}</strong> ($${priceM2.toLocaleString("es-MX")}/m²)</td></tr>
    <tr><th>Mantenimiento</th><td>${item.maintenance > 0 ? formatMXN(item.maintenance) : "Incluido / $0"}</td></tr>
    <tr><th>Costo Total Mensual</th><td><strong>${formatMXN(total)}</strong></td></tr>
    <tr><th>Superficie</th><td>${item.area} m²</td></tr>
    <tr><th>Estacionamiento</th><td>${item.parking} cajones</td></tr>
    <tr><th>Baños</th><td>${item.bathrooms || "N/D"}</td></tr>
    <tr><th>Uso de suelo</th><td>${item.usoSuelo || "Por confirmar"}</td></tr>
    <tr><th>Accesibilidad</th><td>${item.accesibilidad || "Por confirmar"}</td></tr>
    <tr><th>Ventajas</th><td>${(item.pros || []).join(" · ") || "—"}</td></tr>
    <tr><th>Consideraciones</th><td>${(item.cons || []).join(" · ") || "—"}</td></tr>
    ${mapsUrl ? `<tr><th>Ubicación en Google Maps</th><td><a href="${mapsUrl}" target="_blank">${mapsUrl}</a></td></tr>` : ""}
    ${item.portalUrl ? `<tr><th>Enlace del portal</th><td><a href="${item.portalUrl}" target="_blank">${item.portalUrl}</a></td></tr>` : ""}
  </table>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ficha-sede-${item.id}.html`;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadCompareCSV() {
  const all = getAllListings();
  const items = compareIds.map((id) => all.find((x) => x && x.id === id)).filter(Boolean);
  if (!items.length) return;

  const headers = [
    "Titulo",
    "Tipo",
    "Alcaldia",
    "Colonia",
    "Renta MXN",
    "Mantenimiento MXN",
    "Total Mensual MXN",
    "Superficie m2",
    "Precio por m2",
    "Estacionamientos",
    "Uso de Suelo",
    "Accesibilidad",
    "Portal URL"
  ];
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [headers.map(esc).join(",")];

  items.forEach((x) => {
    lines.push(
      [
        x.title,
        x.type,
        x.alcaldia,
        x.colonia,
        x.price,
        x.maintenance || 0,
        x.price + (x.maintenance || 0),
        x.area,
        Math.round(x.price / x.area),
        x.parking,
        x.usoSuelo || "",
        x.accesibilidad || "",
        x.portalUrl || ""
      ]
        .map(esc)
        .join(",")
    );
  });

  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "comparativa-sedes-cdmx.csv";
  a.click();
  URL.revokeObjectURL(url);
}

function exportData() {
  const blob = new Blob([JSON.stringify(customListings, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "mis-sedes-cdmx.json";
  a.click();
  URL.revokeObjectURL(url);
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (Array.isArray(parsed)) {
        customListings = [...parsed, ...customListings];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(customListings));
        render();
      }
    } catch {
      alert("Archivo JSON inválido.");
    }
  };
  reader.readAsText(file);
}

window.addEventListener("DOMContentLoaded", () => {
  initMap();
  applyPreset("santafe");
});
