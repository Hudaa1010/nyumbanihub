/* DEMONSTRATION LISTINGS ONLY. These are sample properties, not real offers.
   Photos: add files named property-<id>-1.png, property-<id>-2.png ... to /images.
   Until then, beige placeholders are shown. */
const AMENITY_SETS = {
  House: ["Parking", "Garden", "Water tank", "Backup power", "Security wall"],
  Apartment: ["Parking", "Lift", "24-hour security", "Backup power", "Water tank"],
  Commercial: ["Parking", "Reception area", "Backup power", "Security", "Fibre-ready"],
  Land: ["Surveyed", "Road access", "Title deed ready", "Water nearby", "Electricity nearby"]
};
const AGENT = { name: "NyumbaHub Demo Agent", role: "Sample agent (placeholder)", phone: "+255 XXX XXX XXX" };
const img = (id) => [1, 2, 3, 4].map(n => `images/property-${id}-${n}.png`);

const DEMO_PROPERTIES = [
  { id: "1", title: "Modern 3-bedroom family house", listing: "rent", type: "House", city: "Dar es Salaam", area: "Mikocheni", price: 2500000, beds: 3, baths: 3, size: 220, featured: true,
    description: "A bright, modern family home in a quiet Mikocheni street with a private garden, covered parking and a separate staff room. Close to schools, supermarkets and the Bagamoyo Road.", features: ["Fitted kitchen", "Tiled floors", "Master en-suite", "Staff quarters"] },
  { id: "2", title: "Sea-view apartment in Masaki", listing: "rent", type: "Apartment", city: "Dar es Salaam", area: "Masaki", price: 3800000, beds: 2, baths: 2, size: 140, featured: true,
    description: "A spacious two-bedroom apartment on a high floor with open views of the Indian Ocean, a large balcony and secure basement parking. Walking distance to restaurants and embassies.", features: ["Ocean view", "Balcony", "Air conditioning", "Fitted wardrobes"] },
  { id: "3", title: "Executive villa with garden", listing: "sale", type: "House", city: "Dar es Salaam", area: "Mbezi Beach", price: 650000000, beds: 5, baths: 4, size: 480, featured: true,
    description: "A well-finished five-bedroom villa on a large plot with a landscaped garden, a double garage and a guest annex. Title deed available for viewing.", features: ["Double garage", "Guest annex", "Landscaped garden", "Solar water heating"] },
  { id: "4", title: "Surveyed residential plot", listing: "sale", type: "Land", city: "Dodoma", area: "Njedengwa", price: 45000000, beds: 0, baths: 0, size: 1200, featured: false,
    description: "A flat, surveyed plot in a growing residential area of Dodoma, with road access and a clear boundary. Suitable for a family home or a small apartment block.", features: ["Flat terrain", "Corner plot", "Clear boundaries"] },
  { id: "5", title: "Bright 2-bedroom apartment", listing: "rent", type: "Apartment", city: "Arusha", area: "Njiro", price: 900000, beds: 2, baths: 1, size: 95, featured: false,
    description: "A clean, well-kept apartment in Njiro with a view towards Mount Meru, close to shops and the main road to town. Ideal for a small family or working couple.", features: ["Mountain view", "Tiled floors", "Gated compound"] },
  { id: "6", title: "Lake-view family home", listing: "sale", type: "House", city: "Mwanza", area: "Capri Point", price: 380000000, beds: 4, baths: 3, size: 350, featured: true,
    description: "A solid four-bedroom home on the Capri Point peninsula with views over Lake Victoria, a covered terrace and a mature garden.", features: ["Lake view", "Covered terrace", "Mature garden"] },
  { id: "7", title: "Beachside apartment", listing: "sale", type: "Apartment", city: "Zanzibar", area: "Nungwi", price: 210000000, beds: 2, baths: 2, size: 110, featured: true,
    description: "A holiday-ready apartment a short walk from Nungwi beach, in a small managed complex with a shared pool. A good option for a second home or short-stay income.", features: ["Shared pool", "Short walk to beach", "Furnished"] },
  { id: "8", title: "Compact 1-bedroom flat", listing: "rent", type: "Apartment", city: "Dodoma", area: "Area D", price: 550000, beds: 1, baths: 1, size: 60, featured: false,
    description: "A neat one-bedroom flat close to government offices, suited to a single professional. Water and security are included in the rent.", features: ["Water included", "Close to offices", "Tiled floors"] },
  { id: "9", title: "Ground-floor shop and office space", listing: "rent", type: "Commercial", city: "Arusha", area: "Central Business District", price: 2200000, beds: 0, baths: 1, size: 130, featured: false,
    description: "A street-facing ground-floor unit in a busy part of Arusha, suitable for a shop, clinic or office. Open floor plan with a private storage room.", features: ["Street frontage", "Storage room", "Signage space"] },
  { id: "10", title: "Beachfront plot with title", listing: "sale", type: "Land", city: "Zanzibar", area: "Paje", price: 120000000, beds: 0, baths: 0, size: 900, featured: false,
    description: "A rare plot a few minutes from Paje beach, suitable for a guesthouse or private villa. Ownership documents should be verified with a lawyer before purchase.", features: ["Near the beach", "Flat terrain", "Road access"] },
  { id: "11", title: "Townhouse in a gated estate", listing: "rent", type: "House", city: "Dar es Salaam", area: "Kinondoni", price: 1800000, beds: 3, baths: 2, size: 180, featured: false,
    description: "A three-bedroom townhouse inside a gated estate with shared security, a children's play area and two parking spaces.", features: ["Gated estate", "Play area", "Two parking spaces"] },
  { id: "12", title: "Modern office floor", listing: "sale", type: "Commercial", city: "Dar es Salaam", area: "Posta", price: 520000000, beds: 0, baths: 4, size: 400, featured: false,
    description: "A full office floor in a central Dar es Salaam building, with an open plan layout, meeting rooms and dedicated parking.", features: ["Meeting rooms", "Open plan", "Central location"] }
].map(p => ({ ...p, images: img(p.id), amenities: AMENITY_SETS[p.type], agent: AGENT, demo: true }));