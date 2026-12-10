"use strict";

// ==========================================
// UNSEEN KASHI - DESTINATIONS DATA
// ==========================================

const WHATSAPP_NUMBER = "9169203351"; // Apna 12-digit WhatsApp number (91 + 10 digits) yahan check karein

const destinations = [
  {
    id: 1,
    name: "Mrityunjay Mahadev Mandir",
    category: "Temple",
    description: "Dedicated to Lord Shiva as the conqueror of death. Houses an ancient sacred well (Koop) believed to possess healing properties.",
    time: "5:00 AM – 11:00 PM (Aarti: 6:30 AM & 8:00 PM)",
    image: "images/place-1.jpg",
    map: "Mrityunjay Mahadev Mandir, Daranagar (Near Kaal Bhairav), Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 2,
    name: "Kardameshwar Mahadev Mandir",
    category: "Temple",
    description: "One of the oldest surviving 12th-century stone temples in Varanasi and the first major halt of the sacred Panchakroshi Yatra.",
    time: "5:30 AM – 9:30 PM",
    image: "images/place-2.jpg",
    map: "Kardameshwar Mahadev Mandir, Kandwa (5 km from BHU), Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 3,
    name: "Tilbhandeshwar Mahadev Mandir",
    category: "Temple",
    description: "An ancient, serene Shiva temple where local tradition holds that the Shivling grows by the size of one sesame seed (til) every year.",
    time: "5:00 AM – 10:00 PM",
    image: "images/place-3.jpg",
    map: "Tilbhandeshwar Mahadev Mandir, Bhelupur / Bengali Tola, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 4,
    name: "Ratneshwar Mahadev Mandir",
    category: "Temple",
    description: "Famous for leaning at a 9-degree angle (more than the Leaning Tower of Pisa) right on the riverbank, partially submerged for much of the year.",
    time: "Viewable all day from Ghat",
    image: "images/place-4.jpg",
    map: "Ratneshwar Mahadev Mandir, Manikarnika / Scindia Ghat, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 5,
    name: "Chintamani Ganesh Mandir",
    category: "Temple",
    description: "One of Kashi's oldest Ganesh shrines, historically associated with poet-saint Goswami Tulsidas.",
    time: "5:30 AM – 10:00 PM",
    image: "images/place-5.jpg",
    map: "Chintamani Ganesh Mandir, Sonarpura (Near Harishchandra Ghat), Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 6,
    name: "Nepali Temple (Kathwala Mandir)",
    category: "Temple",
    description: "A 19th-century Kathmandu pagoda-style Shiva temple built from carved Himalayan wood and terracotta overlooking the Ganga.",
    time: "6:00 AM – 8:00 PM",
    image: "images/place-6.jpg",
    map: "Nepali Temple (Kathwala Mandir), Lalita Ghat, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 7,
    name: "Swarved Mahamandir Dham",
    category: "Temple",
    description: "The world's largest meditation center—a breathtaking 7-storey Makrana marble marvel crowned with a 125-petal lotus dome and 4,000+ Swarved verses.",
    time: "6:00 AM – 8:00 PM",
    image: "images/place-7.jpg",
    map: "Swarved Mahamandir Dham, Umaraha (Ghazipur Highway, 12 km), Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 8,
    name: "Adi Keshav Mandir (Varuna-Ganga Sangam)",
    category: "Temple",
    description: "Considered the oldest Vishnu shrine in Kashi, located peacefully right where the Varuna river meets the Ganges.",
    time: "6:00 AM – 8:00 PM",
    image: "images/place-8.jpg",
    map: "Adi Keshav Mandir (Varuna-Ganga Sangam), Rajghat (Northern Confluence), Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 9,
    name: "Shooltankeshwar Mahadev Mandir",
    category: "Temple",
    description: "A serene, historic Shiva temple right on a quiet rural bend of the Ganges where Lord Shiva is believed to have rested before entering Kashi.",
    time: "5:30 AM – 8:30 PM",
    image: "images/place-9.jpg",
    map: "Shooltankeshwar Mahadev Mandir, Madhopur (Beyond BHU / Ramnagar Side), Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 10,
    name: "Dashashwamedh Ghat",
    category: "Ghat",
    description: "The main and oldest ghat of Kashi, famous worldwide for its grand, synchronized Agni Pooja performed by priests with brass lamps, conch shells, and chants.",
    time: "Evening Ganga Aarti: 6:00 PM (Winter) / 7:00 PM (Summer)",
    image: "images/place-10.jpg",
    map: "Dashashwamedh Ghat, Central Varanasi (Near Kashi Vishwanath), Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 11,
    name: "Assi Ghat (Subah-e-Banaras)",
    category: "Ghat",
    description: "Where the Assi river meets the Ganga. Famous for 'Subah-e-Banaras'—a soulful sunrise ritual featuring Vedic chanting, Ganga Aarti, classical music, and yoga.",
    time: "Morning: 5:00 AM (Summer) / 5:30 AM (Winter) • Evening: 6:00 / 7:00 PM",
    image: "images/place-11.jpg",
    map: "Assi Ghat (Subah-e-Banaras), Southernmost Main Ghat, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 12,
    name: "Namo Ghat (Khidkiya Ghat)",
    category: "Ghat",
    description: "Varanasi's modern riverfront marvel famous for its giant 'Namaste' (folded hands) metal sculptures, wide promenade, open-air amphitheatre, and food court.",
    time: "Sunrise (5:30 AM) & Evening (5:00 PM – 9:30 PM)",
    image: "images/place-12.jpg",
    map: "Namo Ghat (Khidkiya Ghat), Northern Varanasi (Near Rajghat), Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 13,
    name: "Rajghat",
    category: "Ghat",
    description: "The historic northern gateway of Kashi, offering wide peaceful steps, panoramic views of the iconic double-decker Malviya Bridge, and breezy river walks.",
    time: "Morning (6:00 AM – 9:00 AM) or Sunset",
    image: "images/place-13.jpg",
    map: "Rajghat, Northernmost Ghat (Beneath Malviya Bridge), Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 14,
    name: "Tulsi Ghat",
    category: "Ghat",
    description: "Named after poet-saint Tulsidas who lived and wrote parts of the Ramcharitmanas here. Peaceful, wide steps with fewer tourists.",
    time: "Sunrise (5:30 AM – 7:30 AM)",
    image: "images/place-14.jpg",
    map: "Tulsi Ghat, South Varanasi (Near Assi), Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 15,
    name: "Scindia Ghat",
    category: "Ghat",
    description: "Known for its dramatic half-submerged Shiva temple and towering stone architecture along a quiet stretch of the river.",
    time: "Morning or Sunset (4:30 PM – 6:30 PM)",
    image: "images/place-15.jpg",
    map: "Scindia Ghat, North of Manikarnika, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 16,
    name: "Jain Ghat & Nishadraj Ghat",
    category: "Ghat",
    description: "Birthplace of the 7th Jain Tirthankara Suparshvanatha, featuring striking white-and-red temple spires rising above quiet steps.",
    time: "Early Morning or Late Afternoon",
    image: "images/place-16.jpg",
    map: "Jain Ghat & Nishadraj Ghat, Between Tulsi & Prabhu Ghat, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 17,
    name: "The Reti (Eastern Sandbanks)",
    category: "Ghat",
    description: "The vast, uninhabited silver sandbank across the river offering an uninterrupted panoramic view of Kashi's ancient skyline.",
    time: "Sunrise (5:30 AM – 7:30 AM)",
    image: "images/place-17.jpg",
    map: "The Reti (Eastern Sandbanks), Opposite Assi / Dashashwamedh, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 18,
    name: "Sarnath (Dhamek Stupa & Mulagandha Kuti Vihar)",
    category: "Heritage",
    description: "The sacred deer park where Gautama Buddha delivered his first sermon after enlightenment. Features the massive Dhamek Stupa, Ashokan Pillar ruins, and monasteries.",
    time: "8:00 AM – 5:30 PM (Museum closed Fridays)",
    image: "images/place-18.jpg",
    map: "Sarnath (Dhamek Stupa & Mulagandha Kuti Vihar), 10 km Northeast of Varanasi, Varanasi",
    tags: ["culture", "mixed"]
  },
  {
    id: 19,
    name: "Lolark Kund (Ancient Stepwell)",
    category: "Heritage",
    description: "A deep, monumental stone stepwell mentioned in the Mahabharata, hidden inside quiet residential lanes.",
    time: "Morning (6:30 AM – 9:00 AM)",
    image: "images/place-19.jpg",
    map: "Lolark Kund (Ancient Stepwell), Bhadaini (Behind Tulsi Ghat), Varanasi",
    tags: ["culture", "mixed"]
  },
  {
    id: 20,
    name: "Rajghat Plateau & Malviya Bridge Viewpoint",
    category: "Heritage",
    description: "Home to the ancient archaeological site of Kashi (dating back over 2,500 years), peaceful greenery, and the historic 1887 double-decker bridge.",
    time: "Morning (7:00 AM – 10:00 AM) or Late Afternoon",
    image: "images/place-20.jpg",
    map: "Rajghat Plateau & Malviya Bridge Viewpoint, Rajghat / Kashi Station Side, Varanasi",
    tags: ["culture", "mixed"]
  },
  {
    id: 21,
    name: "Madanpura & Lallapura Silk Lanes",
    category: "Heritage",
    description: "Historic weaving quarters where master karigars craft authentic Banarasi zari brocade on traditional wooden looms.",
    time: "10:30 AM – 1:30 PM",
    image: "images/place-21.jpg",
    map: "Madanpura & Lallapura Silk Lanes, Central Varanasi, Varanasi",
    tags: ["culture", "mixed"]
  },
  {
    id: 22,
    name: "Man Mandir Rooftop Observatory",
    category: "Heritage",
    description: "A 17th-century palace rooftop housing giant masonry astronomical sundials built by Maharaja Jai Singh II.",
    time: "8:30 AM – 5:00 PM",
    image: "images/place-22.jpg",
    map: "Man Mandir Rooftop Observatory, Man Mandir Ghat, Varanasi",
    tags: ["culture", "mixed"]
  },
  {
    id: 23,
    name: "Kabir Math (Kabir Chaura)",
    category: "Heritage",
    description: "The peaceful monastery and former residence of 15th-century mystic poet Kabir, surrounded by heritage music lanes.",
    time: "9:00 AM – 12:00 PM",
    image: "images/place-23.jpg",
    map: "Kabir Math (Kabir Chaura), Piplani Katra, Varanasi",
    tags: ["culture", "mixed"]
  },
  {
    id: 24,
    name: "Bharat Kala Bhavan Museum (BHU Campus)",
    category: "Heritage",
    description: "An extraordinary university museum housing rare Mughal paintings, ancient Kashi sculptures, royal textiles, and historic manuscripts.",
    time: "10:30 AM – 4:30 PM (Closed Sundays)",
    image: "images/place-24.jpg",
    map: "Bharat Kala Bhavan Museum (BHU Campus), Banaras Hindu University (Lanka), Varanasi",
    tags: ["culture", "mixed"]
  },
  {
    id: 25,
    name: "Chunar Fort & Durga Khoh",
    category: "Heritage",
    description: "A dramatic sandstone hilltop fort perched above a sharp bend of the Ganges, paired with an ancient rock-cut Durga shrine nearby.",
    time: "8:00 AM – 5:30 PM",
    image: "images/place-25.jpg",
    map: "Chunar Fort & Durga Khoh, Mirzapur Road (40 km from Varanasi), Varanasi",
    tags: ["culture", "mixed"]
  },
  {
    id: 26,
    name: "Ram Bhandar (Kachori Sabzi & Jalebi)",
    category: "Food",
    description: "One of Varanasi's oldest legendary sweet and breakfast shops, famous for crisp khasta kachoris served with spicy aloo sabzi and hot desi ghee jalebis.",
    time: "7:00 AM – 11:30 AM",
    image: "images/place-26.jpg",
    map: "Ram Bhandar (Kachori Sabzi & Jalebi), Thatheri Bazar / Chowk, Varanasi",
    tags: ["food", "culture", "mixed"]
  },
  {
    id: 27,
    name: "Kashi Chat Bhandar (Tamatar Chaat)",
    category: "Food",
    description: "Iconic for Varanasi's signature Tamatar Chaat—tangy mashed tomatoes tempered with spices and crushed namakpara served hot in a clay kulhad.",
    time: "4:00 PM – 10:00 PM",
    image: "images/place-27.jpg",
    map: "Kashi Chat Bhandar (Tamatar Chaat), Godowlia, Varanasi",
    tags: ["food", "culture", "mixed"]
  },
  {
    id: 28,
    name: "Blue Lassi Shop",
    category: "Food",
    description: "A 90-year-old family-run lassi shop tucked inside narrow heritage lanes, serving thick hand-churned kulhad lassi topped with rabri and dry fruits.",
    time: "8:00 AM – 9:30 PM",
    image: "images/place-28.jpg",
    map: "Blue Lassi Shop, Kachori Gali (Near Manikarnika), Varanasi",
    tags: ["food", "culture", "mixed"]
  },
  {
    id: 29,
    name: "Pehelwan Lassi & Chachi Ki Kachori",
    category: "Food",
    description: "Two iconic stops right across from each other—famous for thick malai-topped lassi and crispy morning kachori-sabzi.",
    time: "7:30 AM – 10:00 PM",
    image: "images/place-29.jpg",
    map: "Pehelwan Lassi & Chachi Ki Kachori, Lanka (Outside BHU Main Gate), Varanasi",
    tags: ["food", "culture", "mixed"]
  },
  {
    id: 30,
    name: "Seasonal Malaiyo & Launglata (Chowk Lanes)",
    category: "Food",
    description: "Airy, saffron-and-cardamom milk froth prepared overnight under winter morning dew, garnished with pistachios and silver leaf.",
    time: "6:30 AM – 9:30 AM (November – February)",
    image: "images/place-30.jpg",
    map: "Seasonal Malaiyo & Launglata (Chowk Lanes), Thatheri Bazar / Kachori Gali, Varanasi",
    tags: ["food", "culture", "mixed"]
  },
  {
    id: 31,
    name: "Baati Chokha & Banarasi Meetha Paan",
    category: "Food",
    description: "Experience rustic Purvanchali flavors—roasted wheat baati dipped in desi ghee with smoky brinjal-potato chokha, followed by authentic Banarasi paan.",
    time: "12:00 PM – 10:30 PM",
    image: "images/place-31.jpg",
    map: "Baati Chokha & Banarasi Meetha Paan, Teliyabagh / Rathyatra & Ravidas Gate, Varanasi",
    tags: ["food", "culture", "mixed"]
  }
];

const foods = [
  {
    name: "Kachori Sabzi",
    description: "A popular North Indian breakfast of crisp kachoris and spicy potato curry.",
    type: "Breakfast",
    image: "images/food-1.jpg"
  },
  {
    name: "Tamatar Chaat",
    description: "A flavourful Banarasi street-food speciality.",
    type: "Street Food",
    image: "images/food-2.jpg"
  },
  {
    name: "Malaiyyo",
    description: "A delicate seasonal milk-based dessert traditionally enjoyed in winter.",
    type: "Seasonal Dessert",
    image: "images/food-3.jpg"
  },
  {
    name: "Banarasi Paan",
    description: "A famous part of the city's food culture.",
    type: "Local Tradition",
    image: "images/food-4.jpg"
  }
];

// ==========================================
// STORAGE HELPERS
// ==========================================

function getStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn("Storage read failed:", error);
    return fallback;
  }
}

function saveStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Storage save failed:", error);
  }
}

let favourites = getStored("uk_favourites", []);
let currentLanguage = getStored("uk_language", "en");
let lastItinerary = getStored("uk_itinerary", null);

// ==========================================
// DESTINATION RENDERING (WITH ADD TO TRAIL)
// ==========================================

const destinationGrid = document.getElementById("destinationGrid");

function renderDestinations(list = destinations) {
  destinationGrid.innerHTML = "";

  if (!list.length) {
    destinationGrid.innerHTML = '<p class="empty-state">No destinations found.</p>';
    return;
  }

  list.forEach(place => {
    const isAdded = favourites.includes(place.id);
    const card = document.createElement("article");
    card.className = "destination-card";

    card.innerHTML = `
      <div class="destination-image"
        role="img"
        aria-label="Photo of ${place.name}"
        style="background-image: linear-gradient(0deg, rgba(0,0,0,.2), transparent), url('${place.image}'), url('images/default-kashi.jpg');">

        <span class="destination-tag">${place.category}</span>

        <button class="fav-btn ${isAdded ? "active" : ""}"
          data-fav="${place.id}"
          aria-label="Add ${place.name} to trail">
          ${isAdded ? "✓" : "+"}
        </button>
      </div>

      <div class="destination-info">
        <h3>${place.name}</h3>
        <p>${place.description}</p>

        <div class="destination-meta">
          <span>◷ ${place.time}</span>
          <span>${place.category}</span>
        </div>

        <div class="destination-actions">
          <button class="trail-toggle-btn ${isAdded ? "added" : ""}" data-fav="${place.id}">
            ${isAdded ? "✓ Added to Trail" : "+ Add to Trail"}
          </button>

          <button data-audio="${place.id}">
            Listen ♫
          </button>
        </div>
      </div>
    `;

    destinationGrid.appendChild(card);
  });
}

function filterDestinations() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const category = document.getElementById("categoryFilter").value;

  const filtered = destinations.filter(place => {
    const matchesQuery =
      place.name.toLowerCase().includes(query) ||
      place.description.toLowerCase().includes(query) ||
      place.category.toLowerCase().includes(query);

    const matchesCategory = category === "all" || place.category === category;
    return matchesQuery && matchesCategory;
  });

  renderDestinations(filtered);
}

document.getElementById("searchInput").addEventListener("input", filterDestinations);
document.getElementById("categoryFilter").addEventListener("change", filterDestinations);

// ==========================================
// TRAIL / FAVOURITES + FLOATING BAR + WHATSAPP REDIRECT
// ==========================================

function toggleFavourite(id) {
  if (favourites.includes(id)) {
    favourites = favourites.filter(item => item !== id);
  } else {
    favourites.push(id);
  }

  saveStored("uk_favourites", favourites);
  filterDestinations();
  renderFavourites();
}

function renderFavourites() {
  const container = document.getElementById("favouritesList");
  const trailActions = document.getElementById("trailActions");
  const floatingBar = document.getElementById("floatingTrailBar");
  const floatingCount = document.getElementById("floatingTrailCount");
  const savedPlaces = destinations.filter(place => favourites.includes(place.id));

  // Floating bar update
  if (floatingBar && floatingCount) {
    if (savedPlaces.length > 0) {
      floatingBar.style.display = "flex";
      floatingCount.textContent = `${savedPlaces.length} ${savedPlaces.length === 1 ? "Place" : "Places"} added to your trail`;
    } else {
      floatingBar.style.display = "none";
    }
  }

  if (!savedPlaces.length) {
    container.innerHTML =
      '<p class="empty-state">Abhi aapki trail khali hai. Upar kisi bhi destination par "+ Add to Trail" click karein.</p>';
    if (trailActions) trailActions.style.display = "none";
    return;
  }

  container.innerHTML = savedPlaces.map((place, index) => `
    <div class="favourite-chip">
      <span>${index + 1}. ${place.name}</span>
      <button data-remove="${place.id}" aria-label="Remove ${place.name}"
        style="background:none;border:0;color:#e77b73;margin-left:10px;font-size:16px;">
        ×
      </button>
    </div>
  `).join("");

  if (trailActions) trailActions.style.display = "flex";
}

function redirectToWhatsAppTrail() {
  const savedPlaces = destinations.filter(place => favourites.includes(place.id));
  if (!savedPlaces.length) return;

  const placesListText = savedPlaces
    .map((place, i) => `${i + 1}. ${place.name} (${place.category})`)
    .join("\n");

  const message =
    `Namaste Unseen Kashi! 🙏\n\n` +
    `Mujhe Kashi mein yeh-yeh jagah ghoomni hain:\n\n` +
    `${placesListText}\n\n` +
    `Kripya batayein ki in sab jagahon ko cover karne mein kitna time lagega, best route kya hoga, aur guided tour / stay ke kya options hain?`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener");
}

document.getElementById("sendTrailWhatsapp")?.addEventListener("click", redirectToWhatsAppTrail);
document.getElementById("floatingWhatsappBtn")?.addEventListener("click", redirectToWhatsAppTrail);

document.getElementById("clearTrail")?.addEventListener("click", () => {
  favourites = [];
  saveStored("uk_favourites", favourites);
  filterDestinations();
  renderFavourites();
});

document.addEventListener("click", event => {
  const favButton = event.target.closest("[data-fav]");
  if (favButton) {
    toggleFavourite(Number(favButton.dataset.fav));
  }

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    toggleFavourite(Number(removeButton.dataset.remove));
  }

  const audioButton = event.target.closest("[data-audio]");
  if (audioButton) {
    const place = destinations.find(p => p.id === Number(audioButton.dataset.audio));
    if (place) speak(place.name + ". " + place.description);
  }
});

// ==========================================
// FOOD EXPLORER
// ==========================================

function renderFood() {
  const grid = document.getElementById("foodGrid");

  grid.innerHTML = foods.map((food, index) => `
    <article class="food-card-item">
      <img
        class="food-photo"
        src="${food.image}"
        alt="${food.name}"
        loading="lazy"
        onerror="this.src='images/default-kashi.jpg'"
      >
      <span>0${index + 1} / ${food.type.toUpperCase()}</span>
      <h3>${food.name}</h3>
      <p>${food.description}</p>
    </article>
  `).join("");
}

// ==========================================
// MAP DESTINATIONS
// ==========================================

function renderMapList() {
  const list = document.getElementById("mapList");

  list.innerHTML = destinations.map(place => `
    <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.map)}"
      target="_blank" rel="noopener">
      <span style="color:#c5a15d">⌖</span>
      ${place.name} ↗
    </a>
  `).join("");
}

// ==========================================
// TRIP PLANNER
// ==========================================

function generateItinerary() {
  const days = Number(document.getElementById("tripDays").value);
  const type = document.getElementById("travelType").value;

  const selected = destinations.filter(place => place.tags.includes(type));
  const result = document.getElementById("itineraryResult");

  if (!selected.length) {
    result.textContent = "No destinations available for this preference.";
    return;
  }

  const itinerary = [];

  for (let i = 0; i < days; i++) {
    const first = selected[(i * 2) % selected.length];
    const second = selected[(i * 2 + 1) % selected.length];

    itinerary.push({
      day: i + 1,
      places: [first, second]
    });
  }

  lastItinerary = {
    days,
    type,
    itinerary,
    created: new Date().toISOString()
  };

  saveStored("uk_itinerary", lastItinerary);

  result.innerHTML = `
    <h4>Your ${days}-Day Kashi Journey</h4>
    ${itinerary.map(day => `
      <div style="margin-bottom:17px">
        <strong style="color:#c5a15d">Day ${day.day}</strong>
        <ul>
          ${day.places.map(place => `
            <li>
              ${place.name}
              <a style="color:#c5a15d"
                target="_blank" rel="noopener"
                href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.map)}">
                Map ↗
              </a>
            </li>
          `).join("")}
        </ul>
      </div>
    `).join("")}
    <p>Suggested places only. Check opening times and travel distances before setting out.</p>
  `;
}

document.getElementById("generateTrip").addEventListener("click", generateItinerary);

// ==========================================
// BUDGET CALCULATOR
// ==========================================

function calculateBudget() {
  const travellers = Math.max(1, Number(document.getElementById("travellers").value) || 1);
  const days = Number(document.getElementById("tripDays").value);
  const hotel = Math.max(0, Number(document.getElementById("hotelCost").value) || 0);
  const food = Math.max(0, Number(document.getElementById("foodCost").value) || 0);
  const transport = Math.max(0, Number(document.getElementById("transportCost").value) || 0);
  const other = Math.max(0, Number(document.getElementById("otherCost").value) || 0);

  const total =
    (hotel * Math.max(0, days - 1)) +
    (food * travellers * days) +
    (transport * days) +
    other;

  document.getElementById("budgetTotal").textContent =
    total.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    });

  return total;
}

document.getElementById("calculateBudget").addEventListener("click", calculateBudget);
document.getElementById("tripDays").addEventListener("change", calculateBudget);

// ==========================================
// AUDIO GUIDE - BROWSER SPEECH
// ==========================================

function speak(text) {
  if (!("speechSynthesis" in window)) {
    alert("Speech is not supported by this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const message = new SpeechSynthesisUtterance(text);
  message.lang = document.getElementById("audioLanguage").value;
  message.rate = 0.9;

  window.speechSynthesis.speak(message);
}

document.getElementById("playAudio").addEventListener("click", () => {
  const language = document.getElementById("audioLanguage").value;

  const story = language === "hi-IN"
    ? "काशी भारत के सबसे ऐतिहासिक और सांस्कृतिक शहरों में से एक है। गंगा के किनारे बसा यह शहर अपने घाटों, मंदिरों, संगीत और परंपराओं के लिए प्रसिद्ध है।"
    : "Welcome to Kashi, also known as Varanasi and Banaras. Along the sacred Ganga, discover ancient traditions, historic ghats, temples, music and the vibrant life of this remarkable city.";

  speak(story);
});

document.getElementById("stopAudio").addEventListener("click", () => {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
});

// ==========================================
// TRAVEL ASSISTANT - LOCAL DEMO
// ==========================================

const chatMessages = document.getElementById("chatMessages");

function addChatMessage(message, type) {
  const div = document.createElement("div");
  div.className = `chat-message ${type}`;
  div.textContent = message;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAssistantReply(question) {
  const q = question.toLowerCase();

  if (q.includes("food") || q.includes("eat")) {
    return "Try exploring Kachori Sabzi, Tamatar Chaat, Malaiyyo (seasonal), Banarasi Paan and local lassi. Check current availability locally.";
  }
  if (q.includes("ghat")) {
    return "You can explore Assi Ghat, Dashashwamedh Ghat, Tulsi Ghat and Manikarnika Ghat. Each has its own history and character.";
  }
  if (q.includes("one day") || q.includes("trip")) {
    return "For a short visit, consider an early visit to Assi Ghat, a temple visit, exploring the old city, local food and an evening at the Ganga riverfront. Check local timings before travelling.";
  }
  if (q.includes("temple")) {
    return "Kashi Vishwanath Temple is one of the city's major spiritual landmarks. Verify current entry and visitor guidelines before visiting.";
  }
  if (q.includes("sarnath")) {
    return "Sarnath is an important Buddhist heritage destination associated with Buddha's first sermon. Consider allowing enough time for its monuments and museum.";
  }
  if (q.includes("budget") || q.includes("cost")) {
    return "Use the Trip Budget Calculator on this page. Enter your own hotel, food and transport estimates for a more useful calculation.";
  }
  if (q.includes("weather")) {
    return "I don't have live weather access in this demo. Please check a reliable weather service before your journey.";
  }

  return "I can help with basic information about Kashi's ghats, temples, food and trip planning. For current timings, prices and travel advisories, please verify with official or local sources.";
}

function sendChat(question) {
  const cleaned = question.trim();
  if (!cleaned) return;

  addChatMessage(cleaned, "user");
  const reply = getAssistantReply(cleaned);

  setTimeout(() => {
    addChatMessage(reply, "bot");
  }, 250);
}

document.getElementById("chatForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("chatInput");
  sendChat(input.value);
  input.value = "";
});

document.querySelectorAll(".chat-suggestions button").forEach(button => {
  button.addEventListener("click", () => {
    sendChat(button.dataset.question);
  });
});

// ==========================================
// ENGLISH / HINDI LANGUAGE SWITCHER
// ==========================================

const translations = {
  en: {
    home: "Home",
    explore: "Explore",
    experiences: "Experiences",
    planner: "Plan a Trip",
    gallery: "Gallery",
    discoverCta: "Discover Kashi ↗"
  },
  hi: {
    home: "होम",
    explore: "घूमें",
    experiences: "अनुभव",
    planner: "यात्रा योजना",
    gallery: "गैलरी",
    discoverCta: "काशी जानें ↗"
  }
};

function updateLanguage() {
  document.documentElement.lang = currentLanguage === "hi" ? "hi" : "en";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[currentLanguage][key]) {
      element.innerHTML = translations[currentLanguage][key];
    }
  });

  document.getElementById("languageToggle").textContent =
    currentLanguage === "en" ? "हिंदी" : "English";

  saveStored("uk_language", currentLanguage);
}

document.getElementById("languageToggle").addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "hi" : "en";
  updateLanguage();
});

// ==========================================
// EXPORT PERSONAL TRAVEL GUIDE
// ==========================================

function exportGuide() {
  const savedPlaces = destinations.filter(place => favourites.includes(place.id));

  const data = {
    title: "My Unseen Kashi Travel Guide",
    exportedAt: new Date().toISOString(),
    savedDestinations: savedPlaces,
    itinerary: lastItinerary
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "my-unseen-kashi-guide.json";
  link.click();

  URL.revokeObjectURL(url);
}

document.getElementById("exportGuide").addEventListener("click", exportGuide);

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ==========================================
// BACK TO TOP
// ==========================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 500);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ==========================================
// INITIALIZATION
// ==========================================

function initializeWebsite() {
  document.getElementById("year").textContent = new Date().getFullYear();

  renderDestinations();
  renderFood();
  renderMapList();
  renderFavourites();
  updateLanguage();
  calculateBudget();

  if (lastItinerary) {
    document.getElementById("tripDays").value = lastItinerary.days;
  }
}

initializeWebsite();
