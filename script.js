
"use strict";

// ==========================================
// UNSEEN KASHI - MAIN JAVASCRIPT
// ==========================================


const destinations = [
  {
    id: 1,
    name: "Kashi Vishwanath Temple",
    category: "Temple",
    description: "One of the most revered Shiva temples in the heart of Varanasi.",
    time: "Morning visit",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/82/Kashi_Vishwanath_Corridor_Gate.jpg",
    map: "Kashi Vishwanath Temple Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 2,
    name: "Assi Ghat",
    category: "Ghat",
    description: "A popular riverside destination known for its peaceful morning atmosphere.",
    time: "Early morning",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Boats_at_sunrise_Ganges_River_Varanasi_Uttar_Pradesh_Schwiki.jpg/1280px-Boats_at_sunrise_Ganges_River_Varanasi_Uttar_Pradesh_Schwiki.jpg",
    map: "Assi Ghat Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 3,
    name: "Dashashwamedh Ghat",
    category: "Ghat",
    description: "A historic riverfront destination associated with the famous Ganga Aarti.",
    time: "Evening",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Ganga_Arati_at_Dasaswamedh_ghat%2C_Varanasi.jpg/960px-Ganga_Arati_at_Dasaswamedh_ghat%2C_Varanasi.jpg",
    map: "Dashashwamedh Ghat Varanasi",
    tags: ["spiritual", "mixed"]
  },
  {
    id: 4,
    name: "Sarnath",
    category: "Heritage",
    description: "An important Buddhist destination associated with Buddha's first sermon.",
    time: "Daytime",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Dhamek_Stupa_Sarnath_2025.jpg/1920px-Dhamek_Stupa_Sarnath_2025.jpg",
    map: "Dhamek Stupa Sarnath Varanasi",
    tags: ["culture", "mixed"]
  },
  {
    id: 5,
    name: "Manikarnika Ghat",
    category: "Ghat",
    description: "A historically and spiritually significant cremation ghat on the Ganga.",
    time: "Daytime",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Manikarnika_Ghat%2C_Varanasi%2C_Uttar_Pradesh.jpg/960px-Manikarnika_Ghat%2C_Varanasi%2C_Uttar_Pradesh.jpg",
    map: "Manikarnika Ghat Varanasi",
    tags: ["spiritual", "culture"]
  },
  {
    id: 6,
    name: "Old Kashi Lanes",
    category: "Heritage",
    description: "Discover the character of the old city's traditional streets and architecture.",
    time: "Daytime",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/A_lane_leading_to_Meera_Ghat%2C_in_Varanasi.jpg/1920px-A_lane_leading_to_Meera_Ghat%2C_in_Varanasi.jpg",
    map: "Meera Ghat Varanasi",
    tags: ["culture", "mixed"]
  }
];



const foods = [
  {
    name: "Kachori Sabzi",
    description: "A popular North Indian breakfast of crisp kachoris and spicy potato curry.",
    type: "Breakfast",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Kachori_Sabzi.JPG/960px-Kachori_Sabzi.JPG"
  },
  {
    name: "Tamatar Chaat",
    description: "A flavourful Banarasi street-food speciality.",
    type: "Street Food",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Malaiyyo",
    description: "A delicate seasonal milk-based dessert traditionally enjoyed in winter.",
    type: "Seasonal Dessert",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Maliyo%2C_Varanasi.jpg/1280px-Maliyo%2C_Varanasi.jpg"
  },
  {
    name: "Banarasi Paan",
    description: "A famous part of the city's food culture.",
    type: "Local Tradition",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80"
  }
];

function renderFood() {
  const grid = document.getElementById("foodGrid");

  grid.innerHTML = foods.map(food => `
    <article class="food-card-item">
      <img
        src="${food.image}"
        alt="${food.name}"
        loading="lazy"
        onerror="this.style.display='none'"
      >
      <span>${food.type.toUpperCase()}</span>
      <h3>${food.name}</h3>
      <p>${food.description}</p>
    </article>
  `).join("");
}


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
// DESTINATION RENDERING
// ==========================================

const destinationGrid = document.getElementById("destinationGrid");

function renderDestinations(list = destinations) {
  destinationGrid.innerHTML = "";

  if (!list.length) {
    destinationGrid.innerHTML =
      '<p class="empty-state">No destinations found. Try another search.</p>';
    return;
  }

  list.forEach(place => {
    const isFavourite = favourites.includes(place.id);

    const card = document.createElement("article");
    card.className = "destination-card";

    card.innerHTML = `
      <div class="destination-image"
        style="background-image:url('${place.image}')">
        <span class="destination-tag">${place.category}</span>
        <button class="fav-btn ${isFavourite ? "active" : ""}"
          data-fav="${place.id}"
          aria-label="Save ${place.name}">
          ${isFavourite ? "♥" : "♡"}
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
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.map)}"
            target="_blank" rel="noopener">
            View Location ↗
          </a>
          <button data-audio="${place.id}">Listen to story ♫</button>
        </div>
      </div>
    `;

    destinationGrid.appendChild(card);
  });
}

function filterDestinations() {
  const query = document.getElementById("searchInput").value
    .trim().toLowerCase();

  const category = document.getElementById("categoryFilter").value;

  const filtered = destinations.filter(place => {
    const matchesQuery =
      place.name.toLowerCase().includes(query) ||
      place.description.toLowerCase().includes(query) ||
      place.category.toLowerCase().includes(query);

    const matchesCategory =
      category === "all" || place.category === category;

    return matchesQuery && matchesCategory;
  });

  renderDestinations(filtered);
}

document.getElementById("searchInput")
  .addEventListener("input", filterDestinations);

document.getElementById("categoryFilter")
  .addEventListener("change", filterDestinations);

// ==========================================
// FAVOURITES
// ==========================================

function toggleFavourite(id) {
  if (favourites.includes(id)) {
    favourites = favourites.filter(item => item !== id);
  } else {
    favourites.push(id);
  }

  saveStored("uk_favourites", favourites);
  renderDestinations();
  renderFavourites();
}

function renderFavourites() {
  const container = document.getElementById("favouritesList");

  const savedPlaces = destinations.filter(place =>
    favourites.includes(place.id)
  );

  if (!savedPlaces.length) {
    container.innerHTML =
      '<p class="empty-state">Your saved places will appear here. Use the ♡ button on any destination.</p>';
    return;
  }

  container.innerHTML = savedPlaces.map(place => `
    <div class="favourite-chip">
      ${place.name}
      <button data-remove="${place.id}" aria-label="Remove ${place.name}"
        style="background:none;border:0;color:#e77b73;margin-left:8px">
        ×
      </button>
    </div>
  `).join("");
}

// Event delegation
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
    const place = destinations.find(p =>
      p.id === Number(audioButton.dataset.audio)
    );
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

  const selected = destinations.filter(place =>
    place.tags.includes(type)
  );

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

document.getElementById("generateTrip")
  .addEventListener("click", generateItinerary);

// ==========================================
// BUDGET CALCULATOR
// ==========================================

function calculateBudget() {
  const travellers = Math.max(1,
    Number(document.getElementById("travellers").value) || 1);

  const days = Number(document.getElementById("tripDays").value);

  const hotel = Math.max(0,
    Number(document.getElementById("hotelCost").value) || 0);

  const food = Math.max(0,
    Number(document.getElementById("foodCost").value) || 0);

  const transport = Math.max(0,
    Number(document.getElementById("transportCost").value) || 0);

  const other = Math.max(0,
    Number(document.getElementById("otherCost").value) || 0);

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

document.getElementById("calculateBudget")
  .addEventListener("click", calculateBudget);

document.getElementById("tripDays")
  .addEventListener("change", calculateBudget);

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

document.getElementById("playAudio")
  .addEventListener("click", () => {
    const language = document.getElementById("audioLanguage").value;

    const story = language === "hi-IN"
      ? "काशी भारत के सबसे ऐतिहासिक और सांस्कृतिक शहरों में से एक है। गंगा के किनारे बसा यह शहर अपने घाटों, मंदिरों, संगीत और परंपराओं के लिए प्रसिद्ध है।"
      : "Welcome to Kashi, also known as Varanasi and Banaras. Along the sacred Ganga, discover ancient traditions, historic ghats, temples, music and the vibrant life of this remarkable city.";

    speak(story);
  });

document.getElementById("stopAudio")
  .addEventListener("click", () => {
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

document.getElementById("chatForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    const input = document.getElementById("chatInput");
    sendChat(input.value);
    input.value = "";
  });

document.querySelectorAll(".chat-suggestions button")
  .forEach(button => {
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
    gallery: "Gallery"
  },
  hi: {
    home: "होम",
    explore: "घूमें",
    experiences: "अनुभव",
    planner: "यात्रा की योजना",
    gallery: "गैलरी"
  }
};

function updateLanguage() {
  document.documentElement.lang =
    currentLanguage === "hi" ? "hi" : "en";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    element.textContent = translations[currentLanguage][key];
  });

  document.getElementById("languageToggle").textContent =
    currentLanguage === "en" ? "हिंदी" : "English";

  saveStored("uk_language", currentLanguage);
}

document.getElementById("languageToggle")
  .addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "hi" : "en";
    updateLanguage();
  });

// ==========================================
// EXPORT PERSONAL TRAVEL GUIDE
// ==========================================

function exportGuide() {
  const savedPlaces = destinations.filter(place =>
    favourites.includes(place.id)
  );

  const data = {
    title: "My Unseen Kashi Travel Guide",
    exportedAt: new Date().toISOString(),
    savedDestinations: savedPlaces,
    itinerary: lastItinerary
  };

  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "my-unseen-kashi-guide.json";
  link.click();

  URL.revokeObjectURL(url);
}

document.getElementById("exportGuide")
  .addEventListener("click", exportGuide);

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
  document.getElementById("year").textContent =
    new Date().getFullYear();

  renderDestinations();
  renderFood();
  renderMapList();
  renderFavourites();
  updateLanguage();
  calculateBudget();

  if (lastItinerary) {
    document.getElementById("tripDays").value = lastItinerary.days;
  }

  console.log("Unseen Kashi initialized successfully.");
}

initializeWebsite();
