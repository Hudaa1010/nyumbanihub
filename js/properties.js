/* NyumbaHub - shared code: layout, helpers, forms. Loaded on every page. */

// Placeholder contact details. Replace with real ones before launch.
const SITE = {
  phone: "+255 XXX XXX XXX (placeholder)",
  email: "info@your-domain.co.tz (placeholder)",
  office: "Office address (placeholder), Dar es Salaam",
  whatsapp: "255000000000" // digits only, replace with a real number
};
const STORE_KEY = "nyumbahub_submissions";

/* ---------- helpers ---------- */
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const formatTZS = (n) => "TZS " + Number(n).toLocaleString("en-US");

function getStored() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch (e) { return []; }
}
function getAllProperties() { return [...getStored(), ...DEMO_PROPERTIES]; }

function propertyCard(p) {
  const rent = p.listing === "rent";
  const meta = p.type === "Land"
    ? `<span>${esc(p.size)} m²</span>`
    : `${p.beds ? `<span>${esc(p.beds)} beds</span>` : ""}<span>${esc(p.baths)} baths</span><span>${esc(p.size)} m²</span>`;
  const first = p.images && p.images[0] ? `<img src="${esc(p.images[0])}" alt="${esc(p.title)} in ${esc(p.area)}, ${esc(p.city)}" loading="lazy" onerror="this.remove()">` : "";
  return `<article class="card">
    <a class="media" href="property-details.html?id=${encodeURIComponent(p.id)}" aria-label="View ${esc(p.title)}">${first}
      <span class="badge ${rent ? "rent" : ""}">${rent ? "For rent" : "For sale"}</span>
      ${p.featured ? '<span class="badge feat">Featured</span>' : ""}</a>
    <div class="card-body">
      <div class="price">${formatTZS(p.price)}${rent ? " <small>/ month</small>" : ""}</div>
      <h3 class="card-title">${esc(p.title)}</h3>
      <p class="loc">${esc(p.area)}, ${esc(p.city)} &middot; ${esc(p.type)}</p>
      <div class="meta">${meta}</div>
      <a class="btn btn-outline" href="property-details.html?id=${encodeURIComponent(p.id)}">View details</a>
    </div></article>`;
}

/* ---------- shared header and footer ---------- */
function buildLayout() {
  const page = document.body.dataset.page;
  const link = (href, key, label) => `<li><a href="${href}" ${page === key ? 'class="active" aria-current="page"' : ""}>${label}</a></li>`;
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  if (header) header.outerHTML = `<header class="site-header"><div class="container header-inner">
    <a href="index.html" class="logo" aria-label="NyumbaHub home">Nyumba<span>Hub</span></a>
    <button class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="mainNav">Menu</button>
    <nav class="main-nav" id="mainNav" aria-label="Main navigation">
      <ul>${link("index.html", "home", "Home")}${link("properties.html", "properties", "Properties")}${link("about.html", "about", "About Us")}${link("contact.html", "contact", "Contact")}</ul>
      <a href="list-property.html" class="btn btn-primary">List Your Property</a>
    </nav></div></header>`;
  if (footer) footer.outerHTML = `<footer class="site-footer"><div class="container">
    <div class="footer-grid">
      <div><a href="index.html" class="logo">Nyumba<span>Hub</span></a><p style="margin-top:12px;max-width:26em">Homes, apartments, commercial space and land for rent and sale across Tanzania.</p></div>
      <div><h3>Explore</h3><ul><li><a href="index.html">Home</a></li><li><a href="properties.html">Properties</a></li><li><a href="about.html">About Us</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h3>Owners and agents</h3><ul><li><a href="list-property.html">List your property</a></li><li><a href="contact.html">Talk to us</a></li></ul></div>
    </div>
    <p class="copy">&copy; ${new Date().getFullYear()} NyumbaHub. Demonstration website: sample listings are not real offers.</p></div></footer>`;

  const toggle = document.getElementById("navToggle"), nav = document.getElementById("mainNav");
  if (toggle) {
    const setOpen = (open) => { nav.classList.toggle("open", open); toggle.setAttribute("aria-expanded", open); toggle.textContent = open ? "Close" : "Menu"; };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
    nav.addEventListener("click", e => { if (e.target.tagName === "A") setOpen(false); });
  }
}

/* ---------- form validation ---------- */
function setError(field, msg) {
  let box = field.parentElement.querySelector(".error");
  if (msg) {
    if (!box) { box = document.createElement("p"); box.className = "error"; box.id = field.id + "-error"; field.parentElement.appendChild(box); }
    box.textContent = msg; field.setAttribute("aria-invalid", "true"); field.setAttribute("aria-describedby", box.id);
  } else {
    if (box) box.remove(); field.removeAttribute("aria-invalid"); field.removeAttribute("aria-describedby");
  }
}
function checkField(f) {
  const v = f.value.trim();
  let msg = "";
  if (f.required && !v) msg = "This field is required.";
  else if (v && f.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) msg = "Enter a valid email address.";
  else if (v && f.dataset.phone !== undefined && !/^\+?[0-9\s-]{9,15}$/.test(v)) msg = "Enter a valid phone number, e.g. +255 7XX XXX XXX.";
  else if (v && f.type === "number" && Number(v) < Number(f.min || 0)) msg = "Enter a number of " + (f.min || 0) + " or more.";
  else if (v && f.minLength > 0 && v.length < f.minLength) msg = "Please write at least " + f.minLength + " characters.";
  setError(f, msg);
  return !msg;
}
function validateForm(form) {
  let ok = true, first = null;
  form.querySelectorAll("input,select,textarea").forEach(f => { if (f.type !== "file" && !checkField(f)) { ok = false; first = first || f; } });
  if (first) first.focus();
  return ok;
}
function liveValidate(form) {
  form.setAttribute("novalidate", "");
  form.querySelectorAll("input,select,textarea").forEach(f => f.addEventListener("blur", () => f.type !== "file" && checkField(f)));
}

/* ---------- contact form ---------- */
function initContact() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  liveValidate(form);
  const subject = new URLSearchParams(location.search).get("subject");
  if (subject) document.getElementById("cSubject").value = subject;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const status = document.getElementById("formStatus");
    if (!validateForm(form)) { status.hidden = true; return; }
    const name = document.getElementById("cName").value.trim();
    status.textContent = "Thank you, " + name + ". Your message was captured in this demo. A real site would now send it to our team.";
    status.hidden = false; form.reset();
  });
}

/* ---------- list property form ---------- */
function resizeImage(file, cb) {
  const reader = new FileReader();
  reader.onload = () => {
    const im = new Image();
    im.onload = () => {
      const w = Math.min(800, im.width), h = im.height * (w / im.width);
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      c.getContext("2d").drawImage(im, 0, 0, w, h);
      cb(c.toDataURL("image/jpeg", 0.7));
    };
    im.onerror = () => cb(null); im.src = reader.result;
  };
  reader.readAsDataURL(file);
}
function initListForm() {
  const form = document.getElementById("listForm");
  if (!form) return;
  liveValidate(form);
  const input = document.getElementById("lImages"), box = document.getElementById("previews");
  let urls = [];
  input.addEventListener("change", () => {
    box.innerHTML = ""; urls = [];
    const files = [...input.files].filter(f => f.type.startsWith("image/")).slice(0, 4);
    setError(input, input.files.length > files.length || input.files.length > 4 ? "Only the first 4 image files are used." : "");
    files.forEach(f => resizeImage(f, data => { if (data) { urls.push(data); box.insertAdjacentHTML("beforeend", `<img src="${data}" alt="Preview of ${esc(f.name)}">`); } }));
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const status = document.getElementById("formStatus");
    if (!validateForm(form)) { status.hidden = true; return; }
    const v = (id) => document.getElementById(id).value.trim();
    const prop = {
      id: "local-" + Date.now(), title: v("lTitle"), listing: v("lListing"), type: v("lType"),
      city: v("lCity"), area: v("lArea"), price: Number(v("lPrice")), beds: Number(v("lBeds") || 0), baths: Number(v("lBaths") || 0),
      size: Number(v("lSize")), featured: false, description: v("lDesc"), features: [], amenities: [],
      images: urls.slice(), agent: { name: v("lName"), role: "Owner or agent (submitted locally)", phone: v("lPhone") }, demo: false
    };
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify([prop, ...getStored()]));
      status.innerHTML = `Saved in this browser only. <a href="property-details.html?id=${encodeURIComponent(prop.id)}"><u>View your listing</u></a>.`;
    } catch (err) {
      status.textContent = "Could not save: browser storage is full or blocked. Try fewer or smaller images.";
    }
    status.hidden = false; form.reset(); box.innerHTML = ""; urls = [];
  });
}

document.addEventListener("DOMContentLoaded", () => { buildLayout(); initContact(); initListForm(); });