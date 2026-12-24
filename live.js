"use strict";

/* ==========================================
   KASHI LIVE — INTERACTIVE MAP, NEARBY, TRIP PLANNER,
   DISTANCE CALCULATOR, SUNRISE/SUNSET, WEATHER,
   CROWD INFO & PARKING GUIDE
========================================== */

const VARANASI_CENTER = { lat: 25.3109, lng: 83.0107 };
const GODOWLIA = { lat: 25.3080, lng: 83.0072 };
const IST_OFFSET_MIN = 330;
const ROAD_FACTOR = 1.35;

// Coordinates for all curated places [latitude, longitude]
const placeCoords = {
  1: [25.3174, 83.0062],
  2: [25.3320, 82.9720],
  3: [25.2947, 82.9982],
  4: [25.3117, 83.0149],
  5: [25.3038, 83.0062],
  6: [25.3115, 83.0122],
  7: [25.2820, 82.9210],
  8: [25.3272, 83.0215],
  9: [25.3690, 83.0170],
  10: [25.3069, 83.0104],
  11: [25.2880, 83.0067],
  12: [25.3143, 83.0250],
  13: [25.3252, 83.0255],
  14: [25.2903, 83.0066],
  15: [25.3110, 83.0138],
  16: [25.2958, 83.0076],
  17: [25.2940, 83.0340],
  18: [25.3798, 83.0250],
  19: [25.2965, 83.0038],
  20: [25.3220, 83.0268],
  21: [25.2985, 83.0068],
  22: [25.3093, 83.0112],
  23: [25.3132, 83.0078],
  24: [25.2687, 82.9962],
  25: [25.1273, 82.8797],
  26: [25.3092, 83.0092],
  27: [25.3082, 83.0058],
  28: [25.3063, 83.0092],
  29: [25.2680, 82.9920],
  30: [25.3098, 83.0098],
  31: [25.2730, 82.9845],
  32: [25.3109, 83.0107],
  33: [25.3085, 83.0152],
  34: [25.2836, 82.9958],
  35: [25.2846, 82.9992],
  36: [25.2696, 82.9926],
  37: [25.3152, 83.0068],
  38: [25.3112, 83.0114],
  39: [25.2977, 83.0008],
  40: [25.2872, 82.9978],
  41: [25.3720, 82.9760],
  42: [25.2928, 83.0012],
  43: [25.3202, 83.0010],
  44: [25.3118, 83.0100],
  45: [25.3058, 83.0042],
  46: [25.2752, 83.0392],
  47: [25.3025, 83.0094],
  48: [25.3092, 83.0128],
  49: [25.3120, 83.0068],
  50: [25.3160, 83.0042],
  51: [25.2988, 83.0096],
  52: [25.2680, 83.0245],
  53: [25.3600, 83.0680],
  54: [25.3118, 83.0152],
  55: [25.3045, 83.0092],
  56: [25.2930, 82.9560],
  57: [25.3116, 83.0101],
  58: [25.3062, 83.0109],
  59: [25.3012, 83.0058],
  60: [25.3708, 83.0238],
  61: [25.3786, 83.0262],
  62: [25.3242, 83.0392],
  63: [25.2955, 83.0070],
  64: [25.3116, 83.0150],
  65: [25.3290, 82.9830],
  66: [25.2912, 83.0022],
  67: [25.3120, 83.0138],
  68: [25.2696, 82.9930]
};

destinations.forEach(place => {
  const c = placeCoords[place.id];
  if (c) {
    place.lat = c[0];
    place.lng = c[1];
  }
});

// ==========================================
// PARKING LOCATIONS (MAJOR PUBLIC PARKING AREAS)
// ==========================================

const parkingSpots = [
  {
    id: "p1",
    name: "Godowlia Multi-Level Parking",
    nameHi: "गोदौलिया मल्टी-लेवल पार्किंग",
    type: "Multi-level car parking",
    typeHi: "मल्टी-लेवल कार पार्किंग",
    lat: 25.3076, lng: 83.0049,
    note: "Closest parking for Kashi Vishwanath Corridor, Dashashwamedh Ghat and Godowlia market. Best choice for cars.",
    noteHi: "काशी विश्वनाथ कॉरिडोर, दशाश्वमेध घाट और गोदौलिया बाजार के लिए सबसे नज़दीक। कारों के लिए सबसे अच्छा विकल्प।"
  },
  {
    id: "p2",
    name: "Maidagin City Parking",
    nameHi: "मैदागिन सिटी पार्किंग",
    type: "City parking",
    typeHi: "सिटी पार्किंग",
    lat: 25.3119, lng: 83.0081,
    note: "Near Maidagin crossing. A short walk to Vishwanath Gali, Chowk and Phool Gali.",
    noteHi: "मैदागिन चौक के पास। विश्वनाथ गली, चौक और फूल गली तक थोड़ी पैदल दूरी।"
  },
  {
    id: "p3",
    name: "Ganga Mahal / Dashashwamedh Parking",
    nameHi: "गंगा महल / दशाश्वमेध पार्किंग",
    type: "Surface parking",
    typeHi: "सतह पार्किंग",
    lat: 25.3062, lng: 83.0084,
    note: "Convenient for evening Ganga Aarti at Dashashwamedh Ghat. Arrive early on festival days.",
    noteHi: "दशाश्वमेध घाट की संध्या गंगा आरती के लिए सुविधाजनक। त्योहारों पर जल्दी पहुँचें।"
  },
  {
    id: "p4",
    name: "Assi Ghat Parking",
    nameHi: "अस्सी घाट पार्किंग",
    type: "Surface parking",
    typeHi: "सतह पार्किंग",
    lat: 25.2892, lng: 83.0052,
    note: "For Subah-e-Banaras at Assi Ghat, Tulsi Ghat and the southern ghats.",
    noteHi: "अस्सी घाट की सुबह-ए-बनारस, तुलसी घाट और दक्षिणी घाटों के लिए।"
  },
  {
    id: "p5",
    name: "BHU Lanka Parking",
    nameHi: "बीएचयू लंका पार्किंग",
    type: "Surface parking",
    typeHi: "सतह पार्किंग",
    lat: 25.2685, lng: 82.9925,
    note: "For BHU campus, New Vishwanath Temple (VT), Bharat Kala Bhavan and Lanka food stops.",
    noteHi: "बीएचयू परिसर, नया विश्वनाथ मंदिर (वीटी), भारत कला भवन और लंका के खाने के ठिकानों के लिए।"
  },
  {
    id: "p6",
    name: "Varanasi Junction (Cantt) Parking",
    nameHi: "वाराणसी जंक्शन (कैंट) पार्किंग",
    type: "Station parking",
    typeHi: "स्टेशन पार्किंग",
    lat: 25.3202, lng: 82.9868,
    note: "For rail arrivals. Take an auto or e-rickshaw to the old city, or park here for Cantonment sights.",
    noteHi: "रेल से आने वालों के लिए। पुराने शहर के लिए ऑटो या ई-रिक्शा लें, या कैंट के लिए यहाँ पार्क करें।"
  },
  {
    id: "p7",
    name: "Sarnath Parking",
    nameHi: "सारनाथ पार्किंग",
    type: "Surface parking",
    typeHi: "सतह पार्किंग",
    lat: 25.3782, lng: 83.0228,
    note: "For Dhamek Stupa, Chaukhandi Stupa, Sarnath Museum and the Jain Temple.",
    noteHi: "धमेख स्तूप, चौखंडी स्तूप, सारनाथ संग्रहालय और जैन मंदिर के लिए।"
  },
  {
    id: "p8",
    name: "Ravindrapuri / Ravindralaya Parking",
    nameHi: "रवींद्रपुरी / रवींद्रालय पार्किंग",
    type: "Surface parking",
    typeHi: "सतह पार्किंग",
    lat: 25.2992, lng: 83.0028,
    note: "For Sankat Mochan, Durga Kund, Tulsi Manas Temple and Bhelupur.",
    noteHi: "संकट मोचन, दुर्गा कुंड, तुलसी मानस मंदिर और भेलूपुर के लिए।"
  },
  {
    id: "p9",
    name: "Sigra / Vidyapeeth Crossing Parking",
    nameHi: "सिगरा / विद्यापीठ क्रॉसिंग पार्किंग",
    type: "City parking",
    typeHi: "सिटी पार्किंग",
    lat: 25.3140, lng: 82.9845,
    note: "For Sigra market, hospitals and hotels in central Varanasi.",
    noteHi: "सिगरा बाजार, अस्पताल और मध्य वाराणसी के होटलों के लिए।"
  },
  {
    id: "p10",
    name: "Ramnagar Fort Parking",
    nameHi: "रामनगर किला पार्किंग",
    type: "Surface parking",
    typeHi: "सतह पार्किंग",
    lat: 25.2690, lng: 83.0238,
    note: "For Ramnagar Fort, Vyasa Kashi Temple and Sumera Devi Temple.",
    noteHi: "रामनगर किला, व्यास काशी मंदिर और सुमेरा देवी मंदिर के लिए।"
  },
  {
    id: "p11",
    name: "Kashi (Manduadih) Station Parking",
    nameHi: "काशी (मंडुआडीह) स्टेशन पार्किंग",
    type: "Station parking",
    typeHi: "स्टेशन पार्किंग",
    lat: 25.3290, lng: 82.9960,
    note: "For Manduadih railway station and the northern city hotels.",
    noteHi: "मंडुआडीह रेलवे स्टेशन और उत्तरी शहर के होटलों के लिए।"
  }
];

// ==========================================
// VERIFIED TYPICAL CROWD PATTERNS
// Only places with a fixed, known daily pattern (darshan/aarti hours) are rated.
// ==========================================

const crowdSpots = [
  {
    id: 32,
    slots: [
      { from: 0, to: 3, level: "low" },
      { from: 3, to: 6, level: "moderate" },
      { from: 6, to: 11, level: "high" },
      { from: 11, to: 16, level: "high" },
      { from: 16, to: 19, level: "high" },
      { from: 19, to: 22, level: "veryhigh" },
      { from: 22, to: 24, level: "moderate" }
    ],
    dayRules: [{ days: [1], from: 4, to: 22, level: "veryhigh" }],
    quiet: { en: "3:00 – 6:00 AM", hi: "सुबह 3:00 – 6:00" },
    note: {
      en: "Mondays and festival days are much busier. Early morning darshan has shorter queues.",
      hi: "सोमवार और त्योहारों पर भीड़ बहुत अधिक रहती है। सुबह जल्दी दर्शन में कम कतार लगती है।"
    }
  },
  {
    id: 44,
    slots: [
      { from: 0, to: 4, level: "low" },
      { from: 4, to: 11, level: "high" },
      { from: 11, to: 19, level: "moderate" },
      { from: 19, to: 23, level: "high" },
      { from: 23, to: 24, level: "low" }
    ],
    quiet: { en: "7:00 – 11:00 PM", hi: "शाम 7:00 – रात 11:00" },
    note: {
      en: "Opens 4:00 – 11:30 AM and 7:00 – 11:00 PM. Crowds follow Vishwanath darshan timings.",
      hi: "सुबह 4:00 – 11:30 और शाम 7:00 – 11:00 तक खुला रहता है। भीड़ विश्वनाथ दर्शन के समय के अनुसार रहती है।"
    }
  },
  {
    id: 33,
    slots: [
      { from: 0, to: 5, level: "low" },
      { from: 5, to: 13, level: "high" },
      { from: 13, to: 16, level: "low" },
      { from: 16, to: 22, level: "high" },
      { from: 22, to: 24, level: "low" }
    ],
    dayRules: [{ days: [0], from: 5, to: 13, level: "veryhigh" }],
    quiet: { en: "1:30 – 4:30 PM", hi: "दोपहर 1:30 – शाम 4:30" },
    note: {
      en: "Closed 1:30 – 4:30 PM. Sundays, Ashtami and festival days are busiest.",
      hi: "दोपहर 1:30 – 4:30 तक बंद रहता है। रविवार, अष्टमी और त्योहारों पर सबसे अधिक भीड़ होती है।"
    }
  },
  {
    id: 10,
    slots: [
      { from: 0, to: 6, level: "low" },
      { from: 6, to: 17, level: "moderate" },
      { from: 17, to: 21, level: "veryhigh" },
      { from: 21, to: 24, level: "moderate" }
    ],
    quiet: { en: "6:00 – 11:00 AM", hi: "सुबह 6:00 – 11:00" },
    note: {
      en: "Evening Ganga Aarti is the peak hour. Arrive 45 minutes early for steps seating, or watch from a boat.",
      hi: "संध्या गंगा आरती के समय सबसे अधिक भीड़ होती है। सीढ़ियों पर जगह के लिए 45 मिनट पहले पहुँचें या नाव से देखें।"
    }
  },
  {
    id: 11,
    slots: [
      { from: 0, to: 4, level: "low" },
      { from: 4, to: 8, level: "high" },
      { from: 8, to: 17, level: "moderate" },
      { from: 17, to: 22, level: "moderate" },
      { from: 22, to: 24, level: "low" }
    ],
    quiet: { en: "10:00 AM – 4:00 PM", hi: "सुबह 10:00 – शाम 4:00" },
    note: {
      en: "Subah-e-Banaras sunrise programme draws the biggest crowd. Evenings are calmer.",
      hi: "सुबह-ए-बनारस कार्यक्रम में सबसे अधिक भीड़ होती है। शाम को माहौल शांत रहता है।"
    }
  },
  {
    id: 67,
    slots: [
      { from: 0, to: 5, level: "moderate" },
      { from: 5, to: 21, level: "high" },
      { from: 21, to: 24, level: "moderate" }
    ],
    quiet: { en: "Before 7:00 AM", hi: "सुबह 7:00 से पहले" },
    note: {
      en: "An active, sacred cremation ghat. Observe silently from a distance and do not take photos.",
      hi: "यह सक्रिय और पवन श्मशान घाट है। दूर से शांत भाव से दर्शन करें और फोटो न लें।"
    }
  },
  {
    id: 34,
    slots: [
      { from: 0, to: 5, level: "low" },
      { from: 5, to: 12, level: "high" },
      { from: 12, to: 16, level: "moderate" },
      { from: 16, to: 22, level: "high" },
      { from: 22, to: 24, level: "low" }
    ],
    dayRules: [{ days: [2, 6], from: 5, to: 22, level: "veryhigh" }],
    quiet: { en: "12:00 – 4:00 PM", hi: "दोपहर 12:00 – शाम 4:00" },
    note: {
      en: "Tuesdays and Saturdays are the busiest days. Mornings on other days are calmer.",
      hi: "मंगलवार और शनिवार को सबसे अधिक भीड़ होती है। बाकी दिनों की सुबह कम भीड़ रहती है।"
    }
  },
  {
    id: 35,
    slots: [
      { from: 0, to: 5, level: "low" },
      { from: 5, to: 11, level: "high" },
      { from: 11, to: 16, level: "moderate" },
      { from: 16, to: 22, level: "high" },
      { from: 22, to: 24, level: "low" }
    ],
    dayRules: [{ days: [0, 2], from: 5, to: 12, level: "veryhigh" }],
    quiet: { en: "12:00 – 4:00 PM", hi: "दोपहर 12:00 – शाम 4:00" },
    note: {
      en: "Tuesdays and Sundays draw big crowds. Navratri is the busiest period of the year.",
      hi: "मंगलवार और रविवार को अधिक भीड़ रहती है। नवरात्रि में साल की सबसे अधिक भीड़ होती है।"
    }
  },
  {
    id: 36,
    slots: [
      { from: 0, to: 4, level: "low" },
      { from: 4, to: 7, level: "moderate" },
      { from: 7, to: 11, level: "high" },
      { from: 11, to: 16, level: "moderate" },
      { from: 16, to: 19, level: "high" },
      { from: 19, to: 24, level: "low" }
    ],
    quiet: { en: "1:00 – 4:00 PM", hi: "दोपहर 1:00 – शाम 4:00" },
    note: {
      en: "BHU campus temple. Mornings and evenings have the most visitors; afternoons are peaceful.",
      hi: "बीएचयू परिसर का मंदिर। सुबह और शाम को अधिक भीड़ रहती है, दोपहर शांत रहती है।"
    }
  },
  {
    id: 18,
    slots: [
      { from: 0, to: 8, level: "low" },
      { from: 8, to: 12, level: "moderate" },
      { from: 12, to: 16, level: "moderate" },
      { from: 16, to: 18, level: "low" },
      { from: 18, to: 24, level: "low" }
    ],
    quiet: { en: "After 4:00 PM", hi: "शाम 4:00 के बाद" },
    note: {
      en: "Stupa area is open all day. The Archaeological Museum is closed on Fridays.",
      hi: "स्तूप क्षेत्र पूरे दिन खुला है। पुरातत्व संग्रहालय शुक्रवार को बंद रहता है।"
    }
  },
  {
    id: 12,
    slots: [
      { from: 0, to: 9, level: "low" },
      { from: 9, to: 17, level: "moderate" },
      { from: 17, to: 22, level: "high" },
      { from: 22, to: 24, level: "moderate" }
    ],
    quiet: { en: "8:00 AM – 12:00 PM", hi: "सुबह 8:00 – दोपहर 12:00" },
    note: {
      en: "Evenings and weekends bring big crowds for the riverfront promenade and food court.",
      hi: "शाम और सप्ताहांत में रिवरफ्रंट प्रोमेनेड और फूड कोर्ट पर अधिक भीड़ होती है।"
    }
  }
];

// ==========================================
// SMART TRIP PLANNER POOLS (1, 2 OR 3 DAYS)
// ==========================================

const plannerPools = {
  all: {
    titles: [
      { en: "Old Kashi & the Ghats", hi: "पुरानी काशी और घाट" },
      { en: "South Kashi, BHU & Local Flavours", hi: "दक्षिण काशी, बीएचयू और स्थानीय स्वाद" },
      { en: "Sarnath, Heritage & Riverfront", hi: "सारनाथ, विरासत और गंगा तट" }
    ],
    days: [
      [11, 51, 26, 32, 44, 10],
      [34, 35, 40, 24, 29, 36],
      [18, 60, 19, 21, 22, 12]
    ]
  },
  spiritual: {
    titles: [
      { en: "Jyotirlinga & Ganga Aarti", hi: "ज्योतिर्लिंग और गंगा आरती" },
      { en: "Shakti, Hanuman & Kashi Temples", hi: "शक्ति, हनुमान और काशी मंदिर" },
      { en: "Northern Kashi & Sacred Riverfront", hi: "उत्तरी काशी और पावन गंगा तट" }
    ],
    days: [
      [11, 32, 44, 33, 38, 10],
      [51, 34, 35, 40, 36, 6],
      [57, 67, 54, 64, 8, 12]
    ]
  },
  heritage: {
    titles: [
      { en: "Sarnath & Buddhist Circuit", hi: "सारनाथ और बौद्ध परिपथ" },
      { en: "Old Lanes, Museums & Stepwells", hi: "पुरानी गलियाँ, संग्रहालय और कुंड" },
      { en: "Forts & Riverside Heritage", hi: "किले और नदी तट की विरासत" }
    ],
    days: [
      [18, 60, 61, 41, 19, 22],
      [45, 23, 49, 21, 59, 24],
      [15, 16, 12, 46, 52, 25]
    ]
  },
  food: {
    titles: [
      { en: "Old City Breakfast & Chaat Trail", hi: "पुराने शहर का नाश्ता और चाट" },
      { en: "Assi, Lanka & BHU Food Trail", hi: "अस्सी, लंका और बीएचयू स्वाद यात्रा" },
      { en: "Heritage & Riverfront Food Stops", hi: "विरासत और गंगा तट के स्वाद" }
    ],
    days: [
      [30, 26, 32, 28, 27, 10],
      [11, 34, 29, 36, 68, 31],
      [22, 12, 18, 60]
    ]
  }
};

// ==========================================
// LIVE PAGE TRANSLATIONS (ENGLISH + HINDI)
// ==========================================

const liveT = {
  en: {
    liveEyebrow: "KASHI LIVE • MAP, WEATHER & TRIP TOOLS",
    liveTitle: "Plan Kashi in <em>real time</em>",
    liveDesc: "One map for every temple, ghat and attraction. Find places near you, build a 1–3 day plan, check the weather, sunrise, sunset, crowd levels and parking.",
    tabMap: "Map",
    tabNearby: "Nearby",
    tabPlanner: "Trip Planner",
    tabDistance: "Distance",
    tabWeather: "Weather & Sun",
    tabCrowd: "Crowd Info",
    tabParking: "Parking",

    mapHint: "Tap a pin for details. Use the chips to filter the map. Scroll to zoom after you click the map.",
    mapSearchPlaceholder: "Search a place or parking on the map...",
    mapAll: "All",
    mapParking: "Parking",
    mapOffline: "The map library could not load. Check your internet connection, or browse all places in the catalog.",
    mapFallbackBtn: "Open Catalog ↗",
    popupTrailAdd: "+ Add to Trail",
    popupTrailAdded: "✓ In My Trail",
    popupDirections: "Directions ↗",
    crowdLabel: "Typical crowd",
    mapLegend: "Pins show places by category. Blue pins are parking areas.",

    nearbyDesc: "Allow location access to see the temples, ghats, food stops and parking areas closest to you. Distances are measured in a straight line from your position.",
    nearbyBtn: "Use my location",
    nearbyFallbackBtn: "Use Godowlia as my location",
    nearbyShowMapBtn: "Show nearest place on map",
    nearbyPlacesTitle: "Places near you",
    nearbyParkingTitle: "Parking near you",
    nearbyLocating: "Finding your location...",
    nearbyDenied: "Location permission was denied. You can still use Godowlia as your starting point.",
    nearbyUnsupported: "This browser does not support location access. Use the Godowlia option instead.",
    nearbyTimeout: "Location request timed out. Try again, or use the Godowlia option.",
    nearbyLocated: "Location found",
    nearbyFallbackStatus: "Using Godowlia crossing as your location.",
    nearbyFar: "You are about {km} km from Varanasi, so these are the nearest places from your position.",
    youAreHere: "You are here",
    accuracyLabel: "Accuracy",

    plannerDaysLabel: "Trip length",
    plannerDay1: "1 Day",
    plannerDay2: "2 Days",
    plannerDay3: "3 Days",
    plannerThemeLabel: "Travel style",
    themeAll: "Balanced",
    themeSpiritual: "Spiritual",
    themeHeritage: "Heritage",
    themeFood: "Food & Local",
    plannerNote: "Each day is ordered by geography and typical opening hours. You can load any day into My Trail, open it on Google Maps, or send the full plan on WhatsApp. Timings can change on festivals.",
    plannerDay: "Day {n}",
    plannerStops: "{n} stops",
    plannerTravel: "≈ {distance} travel",
    plannerLoadBtn: "Load Day {n} into My Trail",
    plannerMapBtn: "Open Day {n} on Maps ↗",
    plannerWaBtn: "Send Full Plan on WhatsApp ↗",
    plannerWaIntro: "Namaste Unseen Kashi! I made this plan with Kashi Live Trip Planner:",
    plannerWaOutro: "Please tell me the best timings, travel tips and local guide options for this plan.",
    plannerSamePlace: "Same place selected. Pick two different places.",
    slotSunrise: "Sunrise",
    slotMorning: "Morning",
    slotMidday: "Midday",
    slotAfternoon: "Afternoon",
    slotEvening: "Evening",
    slotNight: "Night",
    fromPrev: "{km} from previous stop",
    trailLoaded: "✓ Loaded into My Trail",
    showOnMap: "Map",

    distFrom: "From",
    distTo: "To",
    distCalcBtn: "Calculate distance",
    distSwapBtn: "Swap ⇄",
    distStraight: "Straight-line distance",
    distRoadEst: "Estimated road distance",
    distWalk: "Walk",
    distAuto: "Auto / e-rickshaw",
    distCab: "Cab",
    distDirections: "Open Directions on Maps ↗",
    distSamePlace: "Please choose two different places.",
    distEstimateNote: "Road distance is a rough estimate for Varanasi lanes. Travel times use average city speeds and real traffic can be slower.",
    distLabel: "Distance",
    fromYou: "from you",
    fromGodowlia: "from Godowlia",

    weatherNowLabel: "Current weather",
    weatherFeels: "Feels like",
    weatherHumidity: "Humidity",
    weatherWind: "Wind",
    weatherHighLow: "Today high / low",
    weatherUpdated: "Updated",
    weatherSunLabel: "Sunrise & Sunset today",
    weatherSunrise: "Sunrise",
    weatherSunset: "Sunset",
    weatherDayLength: "Day length",
    weatherForecastLabel: "Next 3 days",
    weatherToday: "Today",
    weatherTomorrow: "Tomorrow",
    weatherRainChance: "Rain chance",
    weatherLoading: "Loading Varanasi weather...",
    weatherError: "Weather data could not load. Check your internet connection and try again.",
    retry: "Try again",
    weatherSource: "Weather and sunrise/sunset data come from Open-Meteo. All times are India Standard Time (IST).",
    wClear: "Clear sky",
    wMainlyClear: "Mainly clear",
    wPartly: "Partly cloudy",
    wOvercast: "Overcast",
    wFog: "Fog",
    wDrizzle: "Drizzle",
    wRain: "Rain",
    wSnow: "Snow",
    wShowers: "Rain showers",
    wSnowShowers: "Snow showers",
    wThunder: "Thunderstorm",

    crowdIntro: "Typical crowd levels are shown only for places with a fixed, known daily pattern (temple darshan hours and aarti timings). Places without a reliable pattern are not rated.",
    crowdClock: "Typical crowd at {time} IST, {day}",
    crowdQuiet: "Quieter window",
    crowdNote: "These are pattern-based estimates, not live counts. Festivals, Mondays and weekends change the actual crowd.",
    crowdLevelLow: "Low",
    crowdLevelModerate: "Moderate",
    crowdLevelHigh: "High",
    crowdLevelVeryHigh: "Very high",

    parkingIntro: "Major public parking areas near the main temples, ghats and landmarks. Distances are shown from your location when available, otherwise from Godowlia crossing. Check charges and closing time at the spot.",
    parkingNote: "Cars cannot enter the narrow lanes near Godowlia. Park here and continue on foot, by e-rickshaw or by boat."
  },
  hi: {
    liveEyebrow: "काशी लाइव • नक्शा, मौसम और यात्रा साधन",
    liveTitle: "काशी की योजना बनाएँ, <em>लाइव</em>",
    liveDesc: "सभी मंदिर, घाट और प्रमुख स्थान एक ही नक्शे पर। अपने पास के स्थान खोजें, 1–3 दिन का प्लान बनाएँ, और मौसम, सूर्योदय, सूर्यास्त, भीड़ व पार्किंग की जानकारी लें।",
    tabMap: "नक्शा",
    tabNearby: "आस-पास",
    tabPlanner: "ट्रिप प्लानर",
    tabDistance: "दूरी",
    tabWeather: "मौसम व सूर्य",
    tabCrowd: "भीड़ जानकारी",
    tabParking: "पार्किंग",

    mapHint: "जानकारी के लिए पिन पर टैप करें। नक्शा छानने के लिए ऊपर के बटन दबाएँ। ज़ूम के लिए नक्शे पर क्लिक करके स्क्रॉल करें।",
    mapSearchPlaceholder: "नक्शे पर स्थान या पार्किंग खोजें...",
    mapAll: "सभी",
    mapParking: "पार्किंग",
    mapOffline: "नक्शा लोड नहीं हो सका। इंटरनेट जाँचें, या कैटलॉग में सभी स्थान देखें।",
    mapFallbackBtn: "कैटलॉग खोलें ↗",
    popupTrailAdd: "+ ट्रेल में जोड़ें",
    popupTrailAdded: "✓ ट्रेल में है",
    popupDirections: "रास्ता देखें ↗",
    crowdLabel: "सामान्य भीड़",
    mapLegend: "पिन श्रेणी के अनुसार स्थान दिखाते हैं। नीले पिन पार्किंग हैं।",

    nearbyDesc: "अपने आस-पास के मंदिर, घाट, खाने के ठिकाने और पार्किंग देखने के लिए लोकेशन की अनुमति दें। दूरी आपकी जगह से सीधी रेखा में नापी जाती है।",
    nearbyBtn: "मेरी लोकेशन उपयोग करें",
    nearbyFallbackBtn: "गोदौलिया को मेरी लोकेशन मानें",
    nearbyShowMapBtn: "नक्शे पर सबसे नज़दीकी स्थान दिखाएँ",
    nearbyPlacesTitle: "आपके पास के स्थान",
    nearbyParkingTitle: "आपके पास की पार्किंग",
    nearbyLocating: "आपकी लोकेशन खोजी जा रही है...",
    nearbyDenied: "लोकेशन की अनुमति नहीं मिली। आप गोदौलिया को शुरुआती जगह मानकर आगे बढ़ सकते हैं।",
    nearbyUnsupported: "यह ब्राउज़र लोकेशन सपोर्ट नहीं करता। गोदौलिया विकल्प चुनें।",
    nearbyTimeout: "लोकेशन अनुरोध का समय खत्म हो गया। फिर कोशिश करें या गोदौलिया विकल्प चुनें।",
    nearbyLocated: "लोकेशन मिल गई",
    nearbyFallbackStatus: "गोदौलिया चौक को आपकी लोकेशन माना गया है।",
    nearbyFar: "आप वाराणसी से लगभग {km} किमी दूर हैं, इसलिए ये आपकी जगह से सबसे नज़दीकी स्थान हैं।",
    youAreHere: "आप यहाँ हैं",
    accuracyLabel: "सटीकता",

    plannerDaysLabel: "यात्रा की अवधि",
    plannerDay1: "1 दिन",
    plannerDay2: "2 दिन",
    plannerDay3: "3 दिन",
    plannerThemeLabel: "यात्रा शैली",
    themeAll: "संतुलित",
    themeSpiritual: "आध्यात्मिक",
    themeHeritage: "विरासत",
    themeFood: "खान-पान",
    plannerNote: "हर दिन के स्थान दूरी और खुलने के समय के अनुसार क्रम में हैं। किसी भी दिन को मेरी ट्रेल में जोड़ें, गूगल मैप्स पर खोलें, या पूरा प्लान व्हाट्सऐप पर भेजें। त्योहारों पर समय बदल सकता है।",
    plannerDay: "दिन {n}",
    plannerStops: "{n} स्थान",
    plannerTravel: "≈ {distance} यात्रा",
    plannerLoadBtn: "दिन {n} मेरी ट्रेल में जोड़ें",
    plannerMapBtn: "दिन {n} मैप्स पर खोलें ↗",
    plannerWaBtn: "पूरा प्लान व्हाट्सऐप पर भेजें ↗",
    plannerWaIntro: "नमस्ते अनसीन काशी! मैंने काशी लाइव ट्रिप प्लानर से यह प्लान बनाया है:",
    plannerWaOutro: "कृपया इस प्लान के लिए सही समय, यात्रा सुझाव और लोकल गाइड की जानकारी दें।",
    plannerSamePlace: "एक ही स्थान चुना गया है। दो अलग स्थान चुनें।",
    slotSunrise: "सूर्योदय",
    slotMorning: "सुबह",
    slotMidday: "दोपहर",
    slotAfternoon: "दोपहर बाद",
    slotEvening: "शाम",
    slotNight: "रात",
    fromPrev: "पिछले स्थान से {km}",
    trailLoaded: "✓ ट्रेल में जुड़ गया",
    showOnMap: "नक्शा",

    distFrom: "कहाँ से",
    distTo: "कहाँ तक",
    distCalcBtn: "दूरी निकालें",
    distSwapBtn: "बदलें ⇄",
    distStraight: "सीधी दूरी",
    distRoadEst: "अनुमानित सड़क दूरी",
    distWalk: "पैदल",
    distAuto: "ऑटो / ई-रिक्शा",
    distCab: "टैक्सी",
    distDirections: "गूगल मैप्स पर रास्ता खोलें ↗",
    distSamePlace: "कृपया दो अलग स्थान चुनें।",
    distEstimateNote: "सड़क दूरी वाराणसी की गलियों के लिए मोटा अनुमान है। समय औसत शहरी गति पर आधारित है; असली ट्रैफिक में देर हो सकती है।",
    distLabel: "दूरी",
    fromYou: "आपसे",
    fromGodowlia: "गोदौलिया से",

    weatherNowLabel: "अभी का मौसम",
    weatherFeels: "महसूस होता है",
    weatherHumidity: "नमी",
    weatherWind: "हवा",
    weatherHighLow: "आज अधिकतम / न्यूनतम",
    weatherUpdated: "अपडेट",
    weatherSunLabel: "आज सूर्योदय और सूर्यास्त",
    weatherSunrise: "सूर्योदय",
    weatherSunset: "सूर्यास्त",
    weatherDayLength: "दिन की लंबाई",
    weatherForecastLabel: "अगले 3 दिन",
    weatherToday: "आज",
    weatherTomorrow: "कल",
    weatherRainChance: "बारिश की संभावना",
    weatherLoading: "वाराणसी का मौसम लोड हो रहा है...",
    weatherError: "मौसम की जानकारी लोड नहीं हो सकी। इंटरनेट जाँचकर फिर कोशिश करें।",
    retry: "फिर कोशिश करें",
    weatherSource: "मौसम और सूर्योदय/सूर्यास्त डेटा Open-Meteo से है। सभी समय भारतीय मानक समय (IST) में हैं।",
    wClear: "साफ आसमान",
    wMainlyClear: "मुख्यतः साफ",
    wPartly: "कुछ बादल",
    wOvercast: "बादल छाए",
    wFog: "कोहरा",
    wDrizzle: "हल्की बूँदें",
    wRain: "बारिश",
    wSnow: "बर्फबारी",
    wShowers: "बारिश की बौछारें",
    wSnowShowers: "बर्फ की बौछारें",
    wThunder: "आंधी-तूफान",

    crowdIntro: "सामान्य भीड़ का स्तर केवल उन्हीं स्थानों के लिए दिखाया जाता है जहाँ दैनिक समय-सारिणी निश्चित है (मंदिर दर्शन समय और आरती समय)। जिन स्थानों का भरोसेमंद पैटर्न नहीं है, उन्हें रेटिंग नहीं दी गई है।",
    crowdClock: "{time} IST, {day} पर सामान्य भीड़",
    crowdQuiet: "कम भीड़ का समय",
    crowdNote: "ये केवल अनुमानित पैटर्न हैं, लाइव गिनती नहीं। त्योहार, सोमवार और सप्ताहांत पर असली भीड़ बदल जाती है।",
    crowdLevelLow: "कम",
    crowdLevelModerate: "मध्यम",
    crowdLevelHigh: "अधिक",
    crowdLevelVeryHigh: "बहुत अधिक",

    parkingIntro: "प्रमुख मंदिरों, घाटों और ऐतिहासिक स्थलों के पास मुख्य सार्वजनिक पार्किंग। लोकेशन उपलब्ध हो तो दूरी आपसे दिखाई जाती है, वरना गोदौलिया चौक से। शुल्क और बंद होने का समय वहीं जाँचें।",
    parkingNote: "गोदौलिया के पास संकरी गलियों में कारें नहीं जा सकतीं। यहाँ पार्क करें और आगे पैदल, ई-रिक्शा या नाव से जाएँ।"
  }
};

// ==========================================
// HELPERS
// ==========================================

let liveMap = null;
let liveMarkerLayer = null;
let liveMarkers = {};
let mapFitted = false;
let activeMapFilter = "all";
let mapListQuery = "";
let userLocation = null;
let userMarker = null;
let distanceState = { from: 11, to: 32 };
let plannerState = { days: 1, theme: "all" };
let weatherLoaded = false;
let weatherLoading = false;
let weatherCache = null;

function isHi() {
  return currentLanguage === "hi";
}

function lt(key, vars) {
  let text = liveT[currentLanguage]?.[key] || liveT.en[key] || key;
  if (vars) {
    Object.keys(vars).forEach(k => {
      text = text.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]);
    });
  }
  return text;
}

function getIstNow() {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + IST_OFFSET_MIN * 60000);
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = deg => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatKm(km) {
  if (km < 1) return `${Math.max(50, Math.round((km * 1000) / 10) * 10)} m`;
  if (km < 10) return `${km.toFixed(1)} km`;
  return `${Math.round(km)} km`;
}

function formatDuration(minutes) {
  const m = Math.max(1, Math.round(minutes));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return rem ? `${h} h ${rem} min` : `${h} h`;
}

function formatIstFromIso(iso) {
  // Open-Meteo returns local IST wall time, e.g. "2026-12-21T06:39"
  const match = /T(\d{2}):(\d{2})/.exec(iso || "");
  if (!match) return iso || "—";
  const h = Number(match[1]);
  const m = Number(match[2]);
  const suffix = h >= 12 ? "PM" : "AM";
  const hh = h % 12 || 12;
  return `${hh}:${String(m).padStart(2, "0")} ${suffix}`;
}

function formatClock(date) {
  const h = date.getHours();
  const m = date.getMinutes();
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function catColor(cat) {
  return {
    Temple: "#e09145",
    Ghat: "#3fa7b5",
    Heritage: "#c9695a",
    Food: "#7fbf6a",
    Parking: "#8b93e8"
  }[cat] || "#e09145";
}

function dirUrlTo(lat, lng) {
  const dest = `${lat},${lng}`;
  if (userLocation && userLocation.source === "gps") {
    return `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${dest}`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${dest}`;
}

function buildRouteUrl(stops) {
  if (!stops.length) return "#";
  if (stops.length === 1) {
    return `https://www.google.com/maps/dir/?api=1&destination=${stops[0].lat},${stops[0].lng}`;
  }
  const origin = `${stops[0].lat},${stops[0].lng}`;
  const destination = `${stops[stops.length - 1].lat},${stops[stops.length - 1].lng}`;
  const middle = stops.slice(1, -1).map(p => `${p.lat},${p.lng}`).join("%7C");
  let url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`;
  if (middle) url += `&waypoints=${middle}`;
  return url;
}

// ==========================================
// TABS
// ==========================================

const LIVE_TABS = ["map", "nearby", "planner", "distance", "weather", "crowd", "parking"];

function activateLiveTab(name) {
  if (!LIVE_TABS.includes(name)) name = "map";
  document.querySelectorAll("[data-live-tab]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.liveTab === name);
    btn.setAttribute("aria-selected", String(btn.dataset.liveTab === name));
  });
  document.querySelectorAll(".live-panel").forEach(panel => {
    panel.classList.toggle("active", panel.id === "panel-" + name);
  });
  if (name === "map" && liveMap) {
    setTimeout(() => liveMap.invalidateSize(), 60);
  }
  if (name === "weather" && !weatherLoaded && !weatherLoading) {
    loadWeather();
  }
  if (name === "crowd") renderCrowd();
  if (name === "parking") renderParking();
  if (name === "planner") renderPlanner();
  if (name === "distance") {
    populateDistanceSelects();
    renderDistanceResult();
  }
  if (name === "nearby" && userLocation) renderNearbyResults();
}

function initLiveTabs() {
  const tabs = document.querySelectorAll("[data-live-tab]");
  if (!tabs.length) return;
  tabs.forEach(btn => {
    btn.addEventListener("click", () => activateLiveTab(btn.dataset.liveTab));
  });
  const hash = (window.location.hash || "").replace("#", "");
  activateLiveTab(LIVE_TABS.includes(hash) ? hash : "map");
}

// ==========================================
// INTERACTIVE MAP (LEAFLET + OPENSTREETMAP)
// ==========================================

function getMapItems() {
  const items = [];
  destinations.forEach(p => {
    if (p.lat) {
      items.push({ key: "place-" + p.id, kind: "place", id: p.id, cat: p.category, lat: p.lat, lng: p.lng });
    }
  });
  parkingSpots.forEach(p => {
    items.push({ key: "park-" + p.id, kind: "parking", id: p.id, cat: "Parking", lat: p.lat, lng: p.lng });
  });
  return items;
}

function getItemName(item) {
  if (item.kind === "parking") {
    const p = parkingSpots.find(x => x.id === item.id);
    return p ? (isHi() ? p.nameHi : p.name) : "";
  }
  const place = destinations.find(p => p.id === item.id);
  return place ? getPlaceName(place) : "";
}

function getItemMeta(item) {
  if (item.kind === "parking") {
    const p = parkingSpots.find(x => x.id === item.id);
    return p ? (isHi() ? p.typeHi : p.type) : "";
  }
  const place = destinations.find(p => p.id === item.id);
  return place ? `${getCategoryLabel(place.category)} · ◷ ${place.time}` : "";
}

function mapCatLabel(cat) {
  if (cat === "all") return lt("mapAll");
  if (cat === "Parking") return lt("mapParking");
  return getCategoryLabel(cat);
}

function renderMapChips() {
  const wrap = document.getElementById("mapFilterChips");
  if (!wrap) return;
  const cats = ["all", "Temple", "Ghat", "Heritage", "Food", "Parking"];
  wrap.innerHTML = cats.map(cat => `
    <button type="button" class="live-chip ${activeMapFilter === cat ? "active" : ""}" data-map-filter="${cat}">
      ${cat !== "all" ? `<span class="live-dot" style="--pin:${catColor(cat)}"></span>` : ""}${mapCatLabel(cat)}
    </button>
  `).join("");
}

function popupHtml(item) {
  if (item.kind === "parking") {
    const p = parkingSpots.find(x => x.id === item.id);
    if (!p) return "";
    const ref = userLocation || GODOWLIA;
    const dist = haversineKm(ref.lat, ref.lng, p.lat, p.lng);
    return `
      <div class="map-popup">
        <span class="map-popup-tag" style="--pin:${catColor("Parking")}">${lt("mapParking")}</span>
        <strong>${isHi() ? p.nameHi : p.name}</strong>
        <p>${isHi() ? p.noteHi : p.note}</p>
        <p class="map-popup-meta">${lt("distLabel")}: ${formatKm(dist)} ${userLocation ? lt("fromYou") : lt("fromGodowlia")}</p>
        <div class="map-popup-actions">
          <a href="${dirUrlTo(p.lat, p.lng)}" target="_blank" rel="noopener">${lt("popupDirections")}</a>
        </div>
      </div>`;
  }

  const place = destinations.find(d => d.id === item.id);
  if (!place) return "";
  const added = favourites.includes(place.id);
  const crowd = getCrowdFor(place.id);
  return `
    <div class="map-popup">
      <span class="map-popup-tag" style="--pin:${catColor(place.category)}">${getCategoryLabel(place.category)}</span>
      <strong>${getPlaceName(place)}</strong>
      <p class="map-popup-meta">◷ ${place.time}</p>
      ${crowd ? `<p class="map-popup-meta"><span class="crowd-badge ${crowd.level}">${lt("crowdLabel")}: ${crowdLabel(crowd.level)}</span></p>` : ""}
      <div class="map-popup-actions">
        <button type="button" class="${added ? "added" : ""}" data-popup-fav="${place.id}">${added ? lt("popupTrailAdded") : lt("popupTrailAdd")}</button>
        <a href="${dirUrlTo(place.lat, place.lng)}" target="_blank" rel="noopener">${lt("popupDirections")}</a>
      </div>
    </div>`;
}

function renderMapMarkers(refit = false) {
  if (!liveMap || !liveMarkerLayer) return;
  liveMarkerLayer.clearLayers();
  liveMarkers = {};
  const items = getMapItems().filter(it => activeMapFilter === "all" || it.cat === activeMapFilter);

  items.forEach(item => {
    const marker = L.circleMarker([item.lat, item.lng], {
      radius: item.cat === "Parking" ? 7 : 8,
      color: "#1a1412",
      weight: 2,
      fillColor: catColor(item.cat),
      fillOpacity: 0.95
    });
    marker.bindPopup(popupHtml(item), { maxWidth: 280, minWidth: 210, autoPanPadding: [20, 20] });
    marker.addTo(liveMarkerLayer);
    liveMarkers[item.key] = marker;
  });

  if (items.length && (!mapFitted || refit)) {
    liveMap.fitBounds(liveMarkerLayer.getBounds(), { padding: [24, 24] });
    mapFitted = true;
  }
}

function matchesItemQuery(item, query) {
  if (!query) return true;
  const name = getItemName(item).toLowerCase();
  if (name.includes(query)) return true;
  if (item.kind === "parking") {
    const p = parkingSpots.find(x => x.id === item.id);
    return Boolean(p && (`${p.name} ${p.type} ${p.note}`.toLowerCase().includes(query)));
  }
  const place = destinations.find(p => p.id === item.id);
  if (!place) return false;
  return `${place.name} ${place.nameHi || ""} ${place.description} ${place.descHi || ""} ${place.map} ${place.category}`.toLowerCase().includes(query);
}

function renderMapList() {
  const list = document.getElementById("liveMapList");
  if (!list) return;
  const query = mapListQuery.trim().toLowerCase();
  const items = getMapItems().filter(it =>
    (activeMapFilter === "all" || it.cat === activeMapFilter) && matchesItemQuery(it, query)
  );

  if (!items.length) {
    list.innerHTML = `<p class="empty-state">${t("noPlacesFound")}</p>`;
    return;
  }

  list.innerHTML = items.map(item => {
    const dist = userLocation
      ? ` · ${formatKm(haversineKm(userLocation.lat, userLocation.lng, item.lat, item.lng))}`
      : "";
    return `
      <button type="button" class="live-row" data-map-focus="${item.key}">
        <span class="live-dot" style="--pin:${catColor(item.cat)}"></span>
        <span class="live-row-main">
          <strong>${getItemName(item)}</strong>
          <small>${getItemMeta(item)}${dist}</small>
        </span>
        <span class="live-row-arrow" aria-hidden="true">›</span>
      </button>`;
  }).join("");
}

function updateUserMarker() {
  if (!liveMap || !userLocation) return;
  if (userMarker) liveMap.removeLayer(userMarker);
  userMarker = L.circleMarker([userLocation.lat, userLocation.lng], {
    radius: 9,
    color: "#ffffff",
    weight: 3,
    fillColor: "#3d8bfd",
    fillOpacity: 1
  }).bindPopup(`
    <div class="map-popup">
      <strong>${lt("youAreHere")}</strong>
      ${userLocation.accuracy ? `<p class="map-popup-meta">${lt("accuracyLabel")}: ±${Math.round(userLocation.accuracy)} m</p>` : ""}
    </div>
  `).addTo(liveMap);
}

function initLiveMap() {
  const el = document.getElementById("liveMap");
  if (!el) return;
  if (typeof L === "undefined") {
    el.innerHTML = `
      <div class="live-map-fallback">
        <p>${lt("mapOffline")}</p>
        <a class="btn btn-outline" href="catalog.html?category=all">${lt("mapFallbackBtn")}</a>
      </div>`;
    return;
  }

  liveMap = L.map(el, {
    scrollWheelZoom: false,
    minZoom: 10,
    zoomControl: true
  }).setView([VARANASI_CENTER.lat, VARANASI_CENTER.lng], 13);

  // Esri World Dark Gray Canvas (no API key needed) with a labels overlay
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 18,
    attribution: 'Tiles &copy; <a href="https://www.esri.com/en-us/home" target="_blank" rel="noopener">Esri</a> — HERE, Garmin, &copy; OpenStreetMap contributors'
  }).addTo(liveMap);
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 18,
    opacity: 0.9
  }).addTo(liveMap);

  liveMap.on("click", () => liveMap.scrollWheelZoom.enable());
  liveMap.on("mouseout", () => liveMap.scrollWheelZoom.disable());

  liveMarkerLayer = L.featureGroup().addTo(liveMap);

  // Leaflet popups stop event bubbling, so bind the trail button directly.
  liveMap.on("popupopen", e => {
    const root = e.popup.getElement();
    if (!root) return;
    root.querySelectorAll("[data-popup-fav]").forEach(btn => {
      btn.addEventListener("click", ev => {
        ev.preventDefault();
        ev.stopPropagation();
        toggleFavourite(Number(btn.dataset.popupFav));
        refreshTrailUI();
      });
    });
  });

  renderMapMarkers();
  if (userLocation) updateUserMarker();
}

function showOnMap(key) {
  activateLiveTab("map");
  setTimeout(() => {
    if (!liveMap) return;
    liveMap.invalidateSize();
    const item = getMapItems().find(it => it.key === key);
    if (!item) return;
    if (activeMapFilter !== "all" && item.cat !== activeMapFilter) {
      activeMapFilter = "all";
      renderMapChips();
      renderMapMarkers();
      renderMapList();
    }
    let marker = liveMarkers[key];
    if (!marker) {
      renderMapMarkers();
      marker = liveMarkers[key];
    }
    liveMap.setView([item.lat, item.lng], Math.max(liveMap.getZoom(), 15), { animate: true });
    if (marker) marker.openPopup();
  }, 140);
}

function showPairOnMap(idA, idB) {
  activateLiveTab("map");
  setTimeout(() => {
    if (!liveMap) return;
    liveMap.invalidateSize();
    if (activeMapFilter !== "all") {
      activeMapFilter = "all";
      renderMapChips();
      renderMapMarkers();
      renderMapList();
    }
    const a = getMapItems().find(it => it.key === "place-" + idA);
    const b = getMapItems().find(it => it.key === "place-" + idB);
    if (!a || !b) return;
    const markerA = liveMarkers[a.key];
    const markerB = liveMarkers[b.key];
    if (markerA && markerB) {
      liveMap.fitBounds(L.latLngBounds([[a.lat, a.lng], [b.lat, b.lng]]), { padding: [50, 50] });
      markerA.openPopup();
    }
  }, 140);
}

// ==========================================
// NEARBY PLACES (GEOLOCATION)
// ==========================================

function setNearbyStatus(text) {
  const el = document.getElementById("nearbyStatus");
  if (el) el.textContent = text || "";
}

function requestUserLocation() {
  setNearbyStatus(lt("nearbyLocating"));
  if (!navigator.geolocation) {
    setNearbyStatus(lt("nearbyUnsupported"));
    return;
  }
  navigator.geolocation.getCurrentPosition(
    pos => {
      userLocation = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        accuracy: pos.coords.accuracy,
        source: "gps"
      };
      updateUserMarker();
      renderNearbyResults();
      renderMapList();
      renderParking();
      refreshTrailUI();
    },
    err => {
      const msg = err && err.code === 1 ? lt("nearbyDenied") : lt("nearbyTimeout");
      setNearbyStatus(msg);
    },
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
  );
}

function useFallbackLocation() {
  userLocation = { lat: GODOWLIA.lat, lng: GODOWLIA.lng, accuracy: null, source: "godowlia" };
  updateUserMarker();
  renderNearbyResults();
  renderMapList();
  renderParking();
  refreshTrailUI();
}

function renderNearbyResults() {
  const card = document.getElementById("nearbyResultsCard");
  const placesEl = document.getElementById("nearbyPlacesList");
  const parkEl = document.getElementById("nearbyParkingList");
  if (!card || !placesEl || !parkEl) return;
  if (!userLocation) {
    card.hidden = true;
    return;
  }

  const nearPlaces = destinations
    .filter(p => p.lat)
    .map(p => ({ p, d: haversineKm(userLocation.lat, userLocation.lng, p.lat, p.lng) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 8);

  const nearParking = parkingSpots
    .map(p => ({ p, d: haversineKm(userLocation.lat, userLocation.lng, p.lat, p.lng) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 3);

  let status = userLocation.source === "gps"
    ? `${lt("nearbyLocated")}${userLocation.accuracy ? ` (±${Math.round(userLocation.accuracy)} m)` : ""}.`
    : lt("nearbyFallbackStatus");
  const farKm = haversineKm(userLocation.lat, userLocation.lng, VARANASI_CENTER.lat, VARANASI_CENTER.lng);
  if (farKm > 80) status += " " + lt("nearbyFar", { km: Math.round(farKm) });
  setNearbyStatus(status);

  placesEl.innerHTML = nearPlaces.map(({ p, d }, i) => {
    const added = favourites.includes(p.id);
    return `
      <article class="live-item">
        <img class="live-thumb" src="${getPlaceThumb(p)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='images/default-kashi.jpg';">
        <div class="live-item-body">
          <div class="live-item-top">
            <strong>${i + 1}. ${getPlaceName(p)}</strong>
            <span class="live-dist">${formatKm(d)}</span>
          </div>
          <small>${getCategoryLabel(p.category)} · ◷ ${p.time}</small>
          <div class="live-item-actions">
            <button type="button" class="live-mini-btn" data-map-focus="place-${p.id}">${lt("showOnMap")}</button>
            <button type="button" class="live-mini-btn ${added ? "added" : ""}" data-live-fav="${p.id}">${added ? lt("popupTrailAdded") : lt("popupTrailAdd")}</button>
          </div>
        </div>
      </article>`;
  }).join("");

  parkEl.innerHTML = nearParking.map(({ p, d }) => `
    <article class="live-item parking-item">
      <span class="parking-badge" aria-hidden="true">P</span>
      <div class="live-item-body">
        <div class="live-item-top">
          <strong>${isHi() ? p.nameHi : p.name}</strong>
          <span class="live-dist">${formatKm(d)}</span>
        </div>
        <small>${isHi() ? p.typeHi : p.type}</small>
        <div class="live-item-actions">
          <button type="button" class="live-mini-btn" data-map-focus="park-${p.id}">${lt("showOnMap")}</button>
          <a class="live-mini-btn" href="${dirUrlTo(p.lat, p.lng)}" target="_blank" rel="noopener">${lt("popupDirections")}</a>
        </div>
      </div>
    </article>`).join("");

  card.hidden = false;
}

// ==========================================
// SMART TRIP PLANNER
// ==========================================

const SLOT_KEYS = {
  6: ["slotSunrise", "slotMorning", "slotMidday", "slotAfternoon", "slotEvening", "slotNight"],
  5: ["slotSunrise", "slotMorning", "slotAfternoon", "slotAfternoon", "slotEvening"],
  4: ["slotMorning", "slotMidday", "slotAfternoon", "slotEvening"],
  3: ["slotMorning", "slotAfternoon", "slotEvening"],
  2: ["slotMorning", "slotEvening"],
  1: ["slotMorning"]
};

function getPlannerDay(dayIndex) {
  const pool = plannerPools[plannerState.theme] || plannerPools.all;
  const ids = pool.days[dayIndex] || [];
  const stops = ids.map(id => destinations.find(p => p.id === id)).filter(Boolean);
  return { title: pool.titles[dayIndex] || { en: `Day ${dayIndex + 1}`, hi: `दिन ${dayIndex + 1}` }, stops };
}

function updatePlannerChips() {
  document.querySelectorAll("[data-plan-days]").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.planDays) === plannerState.days);
    btn.textContent = lt("plannerDay" + btn.dataset.planDays);
  });
  document.querySelectorAll("[data-plan-theme]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.planTheme === plannerState.theme);
    const key = { all: "themeAll", spiritual: "themeSpiritual", heritage: "themeHeritage", food: "themeFood" }[btn.dataset.planTheme];
    btn.textContent = lt(key);
  });
}

function renderPlanner() {
  const out = document.getElementById("plannerOutput");
  if (!out) return;
  updatePlannerChips();

  let html = "";
  for (let day = 0; day < plannerState.days; day++) {
    const { title, stops } = getPlannerDay(day);
    if (!stops.length) continue;
    const slots = SLOT_KEYS[stops.length] || stops.map((_, i) => (i === 0 ? "slotMorning" : i === stops.length - 1 ? "slotEvening" : "slotAfternoon"));

    let travelKm = 0;
    const gaps = stops.map((p, i) => {
      if (i === 0) return 0;
      const straight = haversineKm(stops[i - 1].lat, stops[i - 1].lng, p.lat, p.lng);
      const road = Math.max(straight * ROAD_FACTOR, straight + 0.3);
      travelKm += road;
      return road;
    });

    const stopsHtml = stops.map((p, i) => {
      const added = favourites.includes(p.id);
      return `
        <li class="planner-stop">
          <span class="planner-num">${i + 1}</span>
          <div class="planner-stop-body">
            <span class="planner-slot">${lt(slots[i] || "slotMorning")}</span>
            <h4>${getPlaceName(p)}</h4>
            <p class="planner-stop-meta">${getCategoryLabel(p.category)} · ◷ ${p.time}</p>
            ${i > 0 ? `<p class="planner-gap">↦ ${lt("fromPrev", { km: formatKm(gaps[i]) })}</p>` : ""}
            <div class="live-item-actions">
              <a class="live-mini-btn" href="${dirUrlTo(p.lat, p.lng)}" target="_blank" rel="noopener">${lt("popupDirections")}</a>
              <button type="button" class="live-mini-btn ${added ? "added" : ""}" data-live-fav="${p.id}">${added ? lt("popupTrailAdded") : lt("popupTrailAdd")}</button>
            </div>
          </div>
        </li>`;
    }).join("");

    html += `
      <article class="planner-day">
        <div class="planner-day-head">
          <div>
            <span class="eyebrow">${lt("plannerDay", { n: day + 1 })}</span>
            <h3>${isHi() ? title.hi : title.en}</h3>
          </div>
          <span class="planner-meta">${lt("plannerStops", { n: stops.length })} · ${lt("plannerTravel", { distance: formatKm(travelKm) })}</span>
        </div>
        <ol class="planner-stops">${stopsHtml}</ol>
        <div class="live-btn-row">
          <button type="button" class="btn btn-gold" data-plan-load="${day}">${lt("plannerLoadBtn", { n: day + 1 })}</button>
          <a class="btn btn-outline" href="${buildRouteUrl(stops)}" target="_blank" rel="noopener">${lt("plannerMapBtn", { n: day + 1 })}</a>
        </div>
      </article>`;
  }

  out.innerHTML = html;
  const actions = document.getElementById("plannerActions");
  if (actions) actions.hidden = !html;
}

function sendPlannerOnWhatsApp() {
  let message = `${lt("plannerWaIntro")}\n\n`;
  for (let day = 0; day < plannerState.days; day++) {
    const { title, stops } = getPlannerDay(day);
    if (!stops.length) continue;
    message += `${lt("plannerDay", { n: day + 1 })} — ${isHi() ? title.hi : title.en}\n`;
    stops.forEach((p, i) => {
      message += `${i + 1}. ${getPlaceName(p)}\n`;
    });
    message += "\n";
  }
  message += lt("plannerWaOutro");
  window.open(getWhatsAppLink(message), "_blank", "noopener");
}

// ==========================================
// DISTANCE CALCULATOR
// ==========================================

function populateDistanceSelects() {
  const fromSel = document.getElementById("distFrom");
  const toSel = document.getElementById("distTo");
  if (!fromSel || !toSel) return;

  const groups = ["Temple", "Ghat", "Heritage", "Food"];
  const options = groups.map(cat => {
    const items = destinations
      .filter(p => p.category === cat && p.lat)
      .slice()
      .sort((a, b) => getPlaceName(a).localeCompare(getPlaceName(b)))
      .map(p => `<option value="${p.id}">${getPlaceName(p)}</option>`)
      .join("");
    return `<optgroup label="${getCategoryLabel(cat)}">${items}</optgroup>`;
  }).join("");

  fromSel.innerHTML = options;
  toSel.innerHTML = options;
  fromSel.value = String(distanceState.from);
  toSel.value = String(distanceState.to);
}

function renderDistanceResult() {
  const box = document.getElementById("distResult");
  if (!box) return;
  const a = destinations.find(p => p.id === distanceState.from);
  const b = destinations.find(p => p.id === distanceState.to);
  if (!a || !b) {
    box.hidden = true;
    return;
  }
  box.hidden = false;

  if (a.id === b.id) {
    box.innerHTML = `<p class="live-status">${lt("distSamePlace")}</p>`;
    return;
  }

  const straight = haversineKm(a.lat, a.lng, b.lat, b.lng);
  const road = Math.max(straight * ROAD_FACTOR, straight + 0.3);
  const walkMin = straight <= 4 ? (road / 4.5) * 60 : null;
  const autoMin = (road / 18) * 60;
  const cabMin = (road / 25) * 60;
  const url = `https://www.google.com/maps/dir/?api=1&origin=${a.lat},${a.lng}&destination=${b.lat},${b.lng}`;

  box.innerHTML = `
    <div class="dist-head">
      <div>
        <span class="eyebrow">${lt("distStraight")}</span>
        <div class="dist-big">${formatKm(straight)}</div>
      </div>
      <div>
        <span class="eyebrow">${lt("distRoadEst")}</span>
        <div class="dist-sub">≈ ${formatKm(road)}</div>
      </div>
    </div>
    <p class="dist-route">${getPlaceName(a)} → ${getPlaceName(b)}</p>
    <div class="dist-modes">
      ${walkMin !== null ? `<div class="dist-mode"><strong>${formatDuration(walkMin)}</strong><span>${lt("distWalk")}</span></div>` : ""}
      <div class="dist-mode"><strong>${formatDuration(autoMin)}</strong><span>${lt("distAuto")}</span></div>
      <div class="dist-mode"><strong>${formatDuration(cabMin)}</strong><span>${lt("distCab")}</span></div>
    </div>
    <p class="live-note">${lt("distEstimateNote")}</p>
    <div class="live-btn-row">
      <a class="btn btn-gold" href="${url}" target="_blank" rel="noopener">${lt("distDirections")}</a>
      <button type="button" class="btn btn-outline" data-map-focus-pair="${a.id},${b.id}">${lt("showOnMap")}</button>
    </div>`;
}

// ==========================================
// WEATHER + SUNRISE & SUNSET (OPEN-METEO, NO KEY)
// ==========================================

function weatherInfo(code) {
  if (code === 0) return { kind: "clear", key: "wClear" };
  if (code === 1) return { kind: "mainlyClear", key: "wMainlyClear" };
  if (code === 2) return { kind: "partly", key: "wPartly" };
  if (code === 3) return { kind: "overcast", key: "wOvercast" };
  if (code === 45 || code === 48) return { kind: "fog", key: "wFog" };
  if (code >= 51 && code <= 57) return { kind: "drizzle", key: "wDrizzle" };
  if (code >= 61 && code <= 67) return { kind: "rain", key: "wRain" };
  if (code >= 71 && code <= 77) return { kind: "snow", key: "wSnow" };
  if (code >= 80 && code <= 82) return { kind: "drizzle", key: "wShowers" };
  if (code === 85 || code === 86) return { kind: "snow", key: "wSnowShowers" };
  if (code >= 95) return { kind: "thunder", key: "wThunder" };
  return { kind: "partly", key: "wPartly" };
}

function weatherSvg(kind) {
  const open = '<svg class="weather-svg" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  const cloud = '<path d="M8.5 20.5h14a4.6 4.6 0 0 0 .55-9.16A6.9 6.9 0 0 0 9 9.5a5.2 5.2 0 0 0-.5 11Z" fill="rgba(247,239,228,0.10)"/>';
  const sun = '<circle cx="16" cy="16" r="5.5" fill="#f3b574" stroke="#f3b574"/><path stroke="#f3b574" d="M16 4.5v2.4M16 25.1v2.4M4.5 16h2.4M25.1 16h2.4M7.9 7.9l1.7 1.7M22.4 22.4l1.7 1.7M24.1 7.9l-1.7 1.7M9.6 22.4l-1.7 1.7"/>';
  switch (kind) {
    case "clear":
      return open + sun + "</svg>";
    case "mainlyClear":
      return open + '<circle cx="12" cy="12" r="4.2" fill="#f3b574" stroke="#f3b574"/><path stroke="#f3b574" d="M12 5v1.5M5 12h1.5M7.1 7.1l1.1 1.1M16.9 7.1l-1.1 1.1"/>' + cloud + "</svg>";
    case "partly":
      return open + '<circle cx="12" cy="12" r="4.2" fill="#f3b574" stroke="#f3b574"/><path stroke="#f3b574" d="M12 5v1.5M5 12h1.5M7.1 7.1l1.1 1.1M16.9 7.1l-1.1 1.1"/>' + cloud + "</svg>";
    case "overcast":
      return open + '<path d="M11 22.5h13a4.4 4.4 0 0 0 .5-8.76A6.5 6.5 0 0 0 11.6 12.5a5 5 0 0 0-.6 10Z" fill="rgba(247,239,228,0.10)"/><path d="M7 16.5h11a3.6 3.6 0 0 0 .4-7.2A5.3 5.3 0 0 0 8.2 8.2 4 4 0 0 0 7 16.5Z" fill="rgba(247,239,228,0.16)"/></svg>';
    case "fog":
      return open + cloud + '<path d="M6 24h20M8.5 27.5h15M10 31h12"/></svg>';
    case "drizzle":
      return open + cloud + '<path stroke="#7cc4e8" d="M11.5 23.5v1.8M16.5 23.5v1.8M21.5 23.5v1.8M13.5 27.5v1.4M18.5 27.5v1.4"/></svg>';
    case "rain":
      return open + cloud + '<path stroke="#7cc4e8" d="M11.5 23.5l-1 4M16.5 23.5l-1 4M21.5 23.5l-1 4"/></svg>';
    case "snow":
      return open + cloud + '<path stroke="#cfe8ff" d="M12 25v4M10 26.2l4 1.6M14 26.2l-4 1.6M21 25v4M19 26.2l4 1.6M23 26.2l-4 1.6"/></svg>';
    case "thunder":
      return open + cloud + '<path stroke="#f3b574" d="M17 21.5l-3 4.5h3.6l-1.8 4.5"/></svg>';
    default:
      return open + cloud + "</svg>";
  }
}

async function loadWeather() {
  const wrap = document.getElementById("weatherWrap");
  if (!wrap) return;
  if (weatherLoading) return;
  weatherLoading = true;
  if (!weatherCache) {
    wrap.innerHTML = `<article class="live-card weather-loading"><p>${lt("weatherLoading")}</p></article>`;
  }
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=25.3176&longitude=82.9739" +
    "&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m" +
    "&daily=sunrise,sunset,temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max" +
    "&timezone=Asia%2FKolkata&forecast_days=3";
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Weather HTTP " + res.status);
    const data = await res.json();
    if (!data || !data.current || !data.daily) throw new Error("Weather data missing");
    weatherCache = data;
    weatherLoaded = true;
    renderWeather(data);
  } catch (error) {
    weatherCache = null;
    weatherLoaded = false;
    wrap.innerHTML = `
      <article class="live-card">
        <p class="live-status">${lt("weatherError")}</p>
        <div class="live-btn-row">
          <button type="button" class="btn btn-gold" id="weatherRetryBtn">${lt("retry")}</button>
        </div>
      </article>`;
  } finally {
    weatherLoading = false;
  }
}

function renderWeather(data) {
  const wrap = document.getElementById("weatherWrap");
  if (!wrap) return;
  const cur = data.current;
  const daily = data.daily;
  const info = weatherInfo(cur.weather_code);
  const rise = daily.sunrise[0];
  const set = daily.sunset[0];
  const dayMin = Math.max(0, Math.round((Date.parse(set) - Date.parse(rise)) / 60000));
  const dayLength = `${Math.floor(dayMin / 60)} h ${dayMin % 60} min`;
  const weekdayFmt = new Intl.DateTimeFormat(isHi() ? "hi-IN" : "en-IN", { weekday: "short" });

  const forecastHtml = [0, 1, 2].map(i => {
    const fInfo = weatherInfo(daily.weather_code[i]);
    const dateObj = new Date(`${daily.sunrise[i].slice(0, 10)}T00:00:00`);
    const label = i === 0 ? lt("weatherToday") : i === 1 ? lt("weatherTomorrow") : weekdayFmt.format(dateObj);
    const rain = daily.precipitation_probability_max?.[i];
    return `
      <div class="forecast-day">
        <span class="forecast-name">${label}</span>
        <span class="forecast-icon">${weatherSvg(fInfo.kind)}</span>
        <span class="forecast-temp"><strong>${Math.round(daily.temperature_2m_max[i])}°</strong> / ${Math.round(daily.temperature_2m_min[i])}°</span>
        <small>${lt(fInfo.key)}</small>
        ${rain !== null && rain !== undefined ? `<small class="forecast-rain">💧 ${rain}%</small>` : ""}
      </div>`;
  }).join("");

  wrap.innerHTML = `
    <article class="live-card weather-now">
      <div class="eyebrow">${lt("weatherNowLabel")} · VARANASI</div>
      <div class="weather-main">
        <span class="weather-icon">${weatherSvg(info.kind)}</span>
        <div>
          <div class="weather-temp">${Math.round(cur.temperature_2m)}°C</div>
          <div class="weather-cond">${lt(info.key)}</div>
        </div>
      </div>
      <div class="weather-facts">
        <span>${lt("weatherFeels")}: <strong>${Math.round(cur.apparent_temperature)}°C</strong></span>
        <span>${lt("weatherHumidity")}: <strong>${cur.relative_humidity_2m}%</strong></span>
        <span>${lt("weatherWind")}: <strong>${Math.round(cur.wind_speed_10m)} km/h</strong></span>
        <span>${lt("weatherHighLow")}: <strong>${Math.round(daily.temperature_2m_max[0])}° / ${Math.round(daily.temperature_2m_min[0])}°</strong></span>
      </div>
      <p class="weather-updated">${lt("weatherUpdated")}: ${formatIstFromIso(cur.time)} IST</p>
    </article>

    <article class="live-card weather-sun">
      <div class="eyebrow">${lt("weatherSunLabel")}</div>
      <div class="sun-row">
        <div class="sun-item">
          <span class="sun-icon" aria-hidden="true">🌅</span>
          <small>${lt("weatherSunrise")}</small>
          <strong>${formatIstFromIso(rise)}</strong>
        </div>
        <div class="sun-item">
          <span class="sun-icon" aria-hidden="true">🌇</span>
          <small>${lt("weatherSunset")}</small>
          <strong>${formatIstFromIso(set)}</strong>
        </div>
      </div>
      <p class="sun-daylength">${lt("weatherDayLength")}: <strong>${dayLength}</strong></p>
    </article>

    <article class="live-card weather-forecast">
      <div class="eyebrow">${lt("weatherForecastLabel")}</div>
      <div class="forecast-row">${forecastHtml}</div>
    </article>`;
}

// ==========================================
// CROWD INFORMATION
// ==========================================

const CROWD_RANK = { low: 1, moderate: 2, high: 3, veryhigh: 4 };

function crowdLevelKey(level) {
  return {
    low: "crowdLevelLow",
    moderate: "crowdLevelModerate",
    high: "crowdLevelHigh",
    veryhigh: "crowdLevelVeryHigh"
  }[level] || "crowdLevelModerate";
}

function crowdLabel(level) {
  return lt(crowdLevelKey(level));
}

function crowdLevelNow(spot, date = getIstNow()) {
  const hour = date.getHours() + date.getMinutes() / 60;
  const day = date.getDay();
  let level = null;
  if (spot.dayRules) {
    const rule = spot.dayRules.find(r => r.days.includes(day) && hour >= r.from && hour < r.to);
    if (rule) level = rule.level;
  }
  if (!level) {
    const slot = spot.slots.find(s => hour >= s.from && hour < s.to);
    level = slot ? slot.level : "low";
  }
  return level;
}

function getCrowdFor(id, date = getIstNow()) {
  const spot = crowdSpots.find(s => s.id === id);
  if (!spot) return null;
  return { level: crowdLevelNow(spot, date), spot };
}

function renderCrowd() {
  const listEl = document.getElementById("crowdList");
  const clockEl = document.getElementById("crowdClock");
  if (!listEl) return;
  const now = getIstNow();
  const weekday = new Intl.DateTimeFormat(isHi() ? "hi-IN" : "en-IN", { weekday: "long" }).format(now);
  if (clockEl) clockEl.textContent = lt("crowdClock", { time: formatClock(now), day: weekday });

  const rows = crowdSpots
    .map(spot => ({ spot, level: crowdLevelNow(spot, now), place: destinations.find(p => p.id === spot.id) }))
    .filter(row => row.place)
    .sort((a, b) => (CROWD_RANK[b.level] || 0) - (CROWD_RANK[a.level] || 0));

  listEl.innerHTML = rows.map(({ spot, level, place }) => {
    const added = favourites.includes(place.id);
    return `
      <article class="live-card crowd-card">
        <div class="crowd-head">
          <div>
            <span class="eyebrow">${getCategoryLabel(place.category)}</span>
            <h3>${getPlaceName(place)}</h3>
          </div>
          <span class="crowd-badge ${level}"><i></i>${crowdLabel(level)}</span>
        </div>
        <p class="crowd-meta">◷ ${place.time}</p>
        <p class="crowd-quiet"><strong>${lt("crowdQuiet")}:</strong> ${isHi() ? spot.quiet.hi : spot.quiet.en}</p>
        <p class="crowd-note">${isHi() ? spot.note.hi : spot.note.en}</p>
        <div class="live-item-actions">
          <button type="button" class="live-mini-btn" data-map-focus="place-${place.id}">${lt("showOnMap")}</button>
          <button type="button" class="live-mini-btn ${added ? "added" : ""}" data-live-fav="${place.id}">${added ? lt("popupTrailAdded") : lt("popupTrailAdd")}</button>
        </div>
      </article>`;
  }).join("");
}

// ==========================================
// PARKING GUIDE
// ==========================================

function renderParking() {
  const el = document.getElementById("parkingList");
  if (!el) return;
  const ref = userLocation || GODOWLIA;
  const rows = parkingSpots
    .map(p => ({ p, d: haversineKm(ref.lat, ref.lng, p.lat, p.lng) }))
    .sort((a, b) => a.d - b.d);

  el.innerHTML = rows.map(({ p, d }) => `
    <article class="live-item parking-item">
      <span class="parking-badge" aria-hidden="true">P</span>
      <div class="live-item-body">
        <div class="live-item-top">
          <strong>${isHi() ? p.nameHi : p.name}</strong>
          <span class="live-dist">${formatKm(d)}</span>
        </div>
        <small>${isHi() ? p.typeHi : p.type} · ${lt("distLabel")} ${userLocation ? lt("fromYou") : lt("fromGodowlia")}</small>
        <p class="parking-note">${isHi() ? p.noteHi : p.note}</p>
        <div class="live-item-actions">
          <button type="button" class="live-mini-btn" data-map-focus="park-${p.id}">${lt("showOnMap")}</button>
          <a class="live-mini-btn" href="${dirUrlTo(p.lat, p.lng)}" target="_blank" rel="noopener">${lt("popupDirections")}</a>
        </div>
      </div>
    </article>`).join("");
}

// ==========================================
// TRAIL SYNC & LANGUAGE REFRESH
// ==========================================

function refreshTrailUI() {
  document.querySelectorAll("[data-live-fav]").forEach(btn => {
    const id = Number(btn.dataset.liveFav);
    const added = favourites.includes(id);
    btn.classList.toggle("added", added);
    btn.textContent = added ? lt("popupTrailAdded") : lt("popupTrailAdd");
  });
  document.querySelectorAll("[data-popup-fav]").forEach(btn => {
    const id = Number(btn.dataset.popupFav);
    const added = favourites.includes(id);
    btn.classList.toggle("added", added);
    btn.textContent = added ? lt("popupTrailAdded") : lt("popupTrailAdd");
  });
}

function applyLiveLanguage() {
  document.querySelectorAll("[data-live-i18n]").forEach(el => {
    const value = lt(el.dataset.liveI18n);
    if (value) el.textContent = value;
  });
  document.querySelectorAll("[data-live-html]").forEach(el => {
    const value = lt(el.dataset.liveHtml);
    if (value) el.innerHTML = value;
  });
  document.querySelectorAll("[data-live-i18n-placeholder]").forEach(el => {
    const value = lt(el.dataset.liveI18nPlaceholder);
    if (value) el.placeholder = value;
  });

  renderMapChips();
  renderMapList();
  if (liveMap) {
    renderMapMarkers();
    if (userLocation) updateUserMarker();
  }
  renderNearbyResults();
  renderPlanner();
  populateDistanceSelects();
  renderDistanceResult();
  if (weatherCache) renderWeather(weatherCache);
  else if (!weatherLoaded && !weatherLoading) {
    const wrap = document.getElementById("weatherWrap");
    if (wrap && !wrap.querySelector(".weather-now") && !wrap.querySelector(".live-status")) {
      wrap.innerHTML = `<article class="live-card weather-loading"><p>${lt("weatherLoading")}</p></article>`;
    }
  }
  renderCrowd();
  renderParking();
  refreshTrailUI();
}

// ==========================================
// EVENTS & INITIALIZATION
// ==========================================

function initLiveEvents() {
  document.addEventListener("click", event => {
    const favBtn = event.target.closest("[data-live-fav]");
    if (favBtn) {
      toggleFavourite(Number(favBtn.dataset.liveFav));
      refreshTrailUI();
      return;
    }

    const focusBtn = event.target.closest("[data-map-focus]");
    if (focusBtn) {
      showOnMap(focusBtn.dataset.mapFocus);
      return;
    }

    const pairBtn = event.target.closest("[data-map-focus-pair]");
    if (pairBtn) {
      const [idA, idB] = pairBtn.dataset.mapFocusPair.split(",").map(Number);
      showPairOnMap(idA, idB);
      return;
    }

    const filterBtn = event.target.closest("[data-map-filter]");
    if (filterBtn) {
      activeMapFilter = filterBtn.dataset.mapFilter;
      renderMapChips();
      renderMapMarkers(true);
      renderMapList();
      return;
    }

    const daysBtn = event.target.closest("[data-plan-days]");
    if (daysBtn) {
      plannerState.days = Number(daysBtn.dataset.planDays) || 1;
      renderPlanner();
      return;
    }

    const themeBtn = event.target.closest("[data-plan-theme]");
    if (themeBtn) {
      plannerState.theme = themeBtn.dataset.planTheme || "all";
      renderPlanner();
      return;
    }

    const loadDayBtn = event.target.closest("[data-plan-load]");
    if (loadDayBtn) {
      const dayIndex = Number(loadDayBtn.dataset.planLoad);
      const { stops } = getPlannerDay(dayIndex);
      favourites = stops.map(p => p.id);
      saveStored("uk_favourites", favourites);
      if (typeof syncTrailUrl === "function") syncTrailUrl();
      renderFavourites();
      refreshTrailUI();
      loadDayBtn.textContent = lt("trailLoaded");
      setTimeout(() => {
        if (document.body.contains(loadDayBtn)) {
          loadDayBtn.textContent = lt("plannerLoadBtn", { n: dayIndex + 1 });
        }
      }, 1600);
      return;
    }

    if (event.target.closest("#plannerWaBtn")) {
      sendPlannerOnWhatsApp();
      return;
    }

    if (event.target.closest("#distCalcBtn")) {
      const fromSel = document.getElementById("distFrom");
      const toSel = document.getElementById("distTo");
      if (fromSel && toSel) {
        distanceState.from = Number(fromSel.value);
        distanceState.to = Number(toSel.value);
      }
      renderDistanceResult();
      return;
    }

    if (event.target.closest("#distSwapBtn")) {
      distanceState = { from: distanceState.to, to: distanceState.from };
      populateDistanceSelects();
      renderDistanceResult();
      return;
    }

    if (event.target.closest("#nearbyLocateBtn")) {
      requestUserLocation();
      return;
    }

    if (event.target.closest("#nearbyFallbackBtn")) {
      useFallbackLocation();
      return;
    }

    if (event.target.closest("#nearbyShowMapBtn")) {
      if (!userLocation) {
        setNearbyStatus(lt("nearbyDesc"));
        return;
      }
      const nearest = destinations
        .filter(p => p.lat)
        .map(p => ({ p, d: haversineKm(userLocation.lat, userLocation.lng, p.lat, p.lng) }))
        .sort((a, b) => a.d - b.d)[0];
      if (nearest) showOnMap("place-" + nearest.p.id);
      return;
    }

    if (event.target.closest("#weatherRetryBtn")) {
      loadWeather();
    }
  });

  document.getElementById("distFrom")?.addEventListener("change", e => {
    distanceState.from = Number(e.target.value);
    renderDistanceResult();
  });
  document.getElementById("distTo")?.addEventListener("change", e => {
    distanceState.to = Number(e.target.value);
    renderDistanceResult();
  });
  document.getElementById("liveMapSearch")?.addEventListener("input", e => {
    mapListQuery = e.target.value;
    renderMapList();
  });

  document.addEventListener("uk:language", applyLiveLanguage);
}

function applyThemeLive() {
  try {
    const mode = JSON.parse(localStorage.getItem("uk_theme") || '"light"');
    const isDark = mode === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = isDark ? "☀️" : "🌙";
  } catch (e) {}
}
function toggleThemeLive() {
  const isDark = document.documentElement.classList.toggle("dark");
  try { localStorage.setItem("uk_theme", JSON.stringify(isDark ? "dark" : "light")); } catch (e) {}
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = isDark ? "☀️" : "🌙";
}

function initLivePage() {
  if (!document.getElementById("panel-map")) return;
  applyThemeLive();
  document.getElementById("themeToggle")?.addEventListener("click", toggleThemeLive);
  initLiveTabs();
  applyLiveLanguage();
  initLiveMap();
  initLiveEvents();
  populateDistanceSelects();
  renderPlanner();
  renderCrowd();
  renderParking();
  // Load weather in the background so the Weather tab opens with data ready.
  loadWeather();
}

initLivePage();
