# ॐ Unseen Kashi — Beyond the Ghats

A bilingual (English & हिंदी) static travel guide and custom trail planner for **Varanasi (Banaras / Kashi)**. Designed with a warm *Saffron Dusk & Espresso* heritage theme, Unseen Kashi helps visitors discover 66+ curated temples, ghats, heritage landmarks, and iconic street food spots—and plan their custom city trail directly on WhatsApp.

---

## ✨ Key Features

* **Compact Category-First Homepage (`index.html`)** — Streamlined 6-section layout featuring 4 visual catalog cards (**Temples**, **Ghats**, **Heritage**, and **Food & Flavours**) that redirect to a dedicated directory page.
* **Reusable Filterable Catalog (`catalog.html`)** — Browse all **66 curated destinations** by category or live search, complete with visiting hours, Google Maps links, audio descriptions, and one-tap trail saving.
* **Full English / हिंदी Bilingual Support** — Instant one-click toggle in the header translates the entire interface, all 66 destination names and descriptions, and all 84 ghats across both pages (saved in `localStorage`).
* **All 84 Sacred Ghats (South to North)** — Compact pop-up modal listing every ghat in serial order from **Assi Ghat** to **Adi Keshav Ghat**, with live search, zone info, timings, map links, and WhatsApp inquiry.
* **Personal Kashi Trail + WhatsApp Integration** — Visitors can add stops from any category to **My Trail** (synced across pages via `localStorage`), export their saved guide as a `.json` file, or send their selected itinerary straight to WhatsApp with a pre-filled message.
* **Quick Header WhatsApp Button** — Persistent WhatsApp logo button in the sticky navigation bar for instant trip inquiries.
* **Built-in Audio Guide** — Browser-native text-to-speech (`Web Speech API`) for listening to Kashi's story and individual place descriptions in English or Hindi.
* **Fully Responsive Design** — Clean mobile navigation drawer, floating WhatsApp trail bar, and adaptive grids for desktop, tablet, and mobile.

---

## 📁 Project Structure

```text
Unseen-Kashi/
├── index.html      # Main landing page (Hero, 4 Categories, 84 Ghats Modal, My Trail, Gallery, About, Contact)
├── catalog.html    # Dynamic category & search directory for all 66 destinations
├── style.css       # Saffron Dusk & Espresso responsive theme + modal & header styling
├── script.js       # 66 destinations data, 84 ghats data, full EN/HI translations, Trail & WhatsApp logic
├── images/         # Local photography (hero-bg.jpg, default-kashi.jpg, place-1.jpg ... place-66.jpg)
└── README.md       # Project documentation
