/* NyumbaHub - property pages: homepage sections, filtering, details. */
const $ = (id) => document.getElementById(id);

/* ---------- home: featured and categories ---------- */
function initHome() {
  const feat = $("featuredGrid");
  if (!feat) return;
  feat.innerHTML = getAllProperties().filter(p => p.featured).slice(0, 6).map(propertyCard).join("");
  document.querySelectorAll("[data-count-type]").forEach(el => {
    const n = getAllProperties().filter(p => p.type === el.dataset.countType).length;
    el.textContent = n + (n === 1 ? " listing" : " listings");
  });
}

/* ---------- listing page ---------- */
function initListing() {
  const grid = $("propertyGrid");
  if (!grid) return;
  const F = { q: $("fQ"), listing: $("fListing"), type: $("fType"), city: $("fCity"), min: $("fMin"), max: $("fMax") };
  const params = new URLSearchParams(location.search);
  Object.entries(F).forEach(([k, el]) => { if (params.get(k)) el.value = params.get(k); });

  function render() {
    const q = F.q.value.trim().toLowerCase(), min = Number(F.min.value) || 0, max = Number(F.max.value) || Infinity;
    const list = getAllProperties().filter(p =>
      (!q || (p.title + " " + p.area + " " + p.city).toLowerCase().includes(q)) &&
      (!F.listing.value || p.listing === F.listing.value) &&
      (!F.type.value || p.type === F.type.value) &&
      (!F.city.value || p.city === F.city.value) &&
      p.price >= min && p.price <= max);
    grid.innerHTML = list.length ? list.map(propertyCard).join("") : '<p class="empty">No properties match these filters. Try a different location, type or price range.</p>';
    $("resultCount").textContent = list.length + (list.length === 1 ? " property found" : " properties found");
  }
  $("filterForm").addEventListener("submit", e => { e.preventDefault(); render(); });
  Object.values(F).forEach(el => el.addEventListener("input", render));
  $("resetFilters").addEventListener("click", () => { $("filterForm").reset(); render(); });
  render();
}

/* ---------- details page ---------- */
function initDetails() {
  const root = $("detailRoot");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const all = getAllProperties();
  const p = all.find(x => String(x.id) === id);
  if (!p) {
    root.innerHTML = '<div class="empty" style="grid-column:1/-1"><h2>Property not found</h2><p>This listing may have been removed, or it was saved in a different browser.</p><a class="btn btn-primary" href="properties.html">Browse all properties</a></div>';
    return;
  }
  document.title = p.title + " | NyumbaHub";
  const rent = p.listing === "rent";
  const imgs = p.images && p.images.length ? p.images : [""];
  const tags = (a) => a.length ? `<ul class="tags">${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "<p>No details added for this property.</p>";
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hello, I am interested in: " + p.title + " (" + p.area + ", " + p.city + ")")}`;
  const facts = [
    p.beds ? [p.beds, "Bedrooms"] : null, [p.baths, "Bathrooms"], [p.size + " m²", "Size"], [p.type, "Category"]
  ].filter(Boolean).map(f => `<div class="fact"><b>${esc(f[0])}</b><span>${f[1]}</span></div>`).join("");

  $("crumbTitle").textContent = p.title;
  root.innerHTML = `
    <div>
      <div class="gallery-main" id="galleryMain">${imgs[0] ? `<img src="${esc(imgs[0])}" alt="${esc(p.title)}, main photo" onerror="this.remove()">` : ""}</div>
      <div class="thumbs" id="thumbs">${imgs.map((src, i) => `<button type="button" class="thumb ${i === 0 ? "on" : ""}" data-src="${esc(src)}" aria-label="Show photo ${i + 1}">${src ? `<img src="${esc(src)}" alt="" onerror="this.remove()">` : ""}</button>`).join("")}</div>
      <div class="facts">${facts}</div>
      <h2>About this property</h2><p>${esc(p.description)}</p>
      <h3 style="margin-top:28px">Amenities</h3>${tags(p.amenities || [])}
      <h3 style="margin-top:28px">Features</h3>${tags(p.features || [])}
    </div>
    <aside class="side">
      <span class="badge ${rent ? "rent" : ""}" style="position:static;justify-self:start;${rent ? "border:1px solid var(--primary)" : ""}">${rent ? "For rent" : "For sale"}</span>
      <h1 style="font-size:1.6rem;margin:0">${esc(p.title)}</h1>
      <p class="loc" style="margin:0">${esc(p.area)}, ${esc(p.city)}</p>
      <div class="price">${formatTZS(p.price)}${rent ? " <small>/ month</small>" : ""}</div>
      <hr style="border:0;border-top:1px solid var(--line);width:100%">
      <div><b>${esc(p.agent.name)}</b><br><span class="loc">${esc(p.agent.role)}</span><br><span class="loc">${esc(p.agent.phone)}</span></div>
      <a class="btn btn-primary btn-block" href="contact.html?subject=${encodeURIComponent("Enquiry: " + p.title)}">Contact agent</a>
      <a class="btn btn-wa btn-block" href="${wa}" target="_blank" rel="noopener">WhatsApp inquiry</a>
      ${p.demo ? '<p class="notice" style="margin:0">Demonstration listing. Not a real offer.</p>' : ""}
    </aside>`;

  $("thumbs").addEventListener("click", e => {
    const b = e.target.closest(".thumb"); if (!b) return;
    document.querySelectorAll(".thumb").forEach(t => t.classList.toggle("on", t === b));
    $("galleryMain").innerHTML = b.dataset.src ? `<img src="${esc(b.dataset.src)}" alt="${esc(p.title)}" onerror="this.remove()">` : "";
  });

  const similar = all.filter(x => x.id !== p.id && (x.type === p.type || x.city === p.city)).sort((a, b) => (b.type === p.type) - (a.type === p.type)).slice(0, 3);
  $("similarGrid").innerHTML = similar.map(propertyCard).join("");
}

document.addEventListener("DOMContentLoaded", () => { initHome(); initListing(); initDetails(); });