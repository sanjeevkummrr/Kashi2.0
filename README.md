# ॐ Unseen Kashi — Beyond the Ghats

**Unseen Kashi** is a bilingual (English & हिंदी) interactive travel guide and local trail planner for Varanasi, India. Built with pure HTML, CSS, and Vanilla JavaScript, it helps travelers explore ancient temples, all 84 sacred ghats, heritage lanes, and authentic Banarasi street food—and seamlessly plan their trip via WhatsApp.

🌐 **Live Demo:** [sanjeevkummrr.github.io/Kashi2.0](https://sanjeevkummrr.github.io/Kashi2.0/)

---

## ✨ Key Features

- **68 Curated Destinations Across 4 Categories**
  - **Temples (38):** Jyotirlinga, Shakti Peethas, Panchakroshi shrines, and hidden Shiva, Ganesh, and Devi temples.
  - **Featured Ghats (9):** Dashashwamedh, Assi, Namo, Manikarnika, Rajghat, Tulsi, Scindia, Jain Ghat, and the Eastern Sandbanks.
  - **Heritage & Hidden Lanes (14):** Sarnath, Lolark Kund, Banarasi silk weaving lanes, Man Mandir Observatory, Kabir Math, and historic landmarks.
  - **Food & Flavours (7):** Ram Bhandar Kachori-Sabzi, Kashi Chat Bhandar Tamatar Chaat, Blue Lassi, Seasonal Malaiyo, Baati Chokha & Paan, and BHU VT Cold Coffee.
- **Interactive 84 Ghats Sequence (South to North)**
  - Compact pop-out directory listing all 84 ghats in serial order from **Assi Ghat** to **Adi Keshav Ghat**.
  - Live search filter and detail modals with zone info, best visiting times, Google Maps links, and direct trail/WhatsApp actions.
- **Full Bilingual Support (English ↔ हिंदी)**
  - One-click language toggle in the header that translates the entire interface, place names, descriptions, categories, and ghat modals—persisted via `localStorage`.
- **Personal Kashi Trail & WhatsApp Trip Planner**
  - Add or remove stops from any category to build a custom itinerary.
  - Floating trail bar with one-click **WhatsApp consultation** pre-filled with your selected stops, plus an **Export Guide (JSON)** option.
- **Built-in Audio Guide**
  - Uses the browser's Web Speech API to narrate Kashi's story and individual place descriptions in both English (`en-IN`) and Hindi (`hi-IN`).
- **Responsive Saffron Dusk & Espresso UI**
  - Clean multi-page layout (`index.html` + `catalog.html`) with live keyword search, category pills, and mobile navigation.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3 (Custom Properties, Grid, Flexbox), Vanilla JavaScript (ES6+)
- **Typography:** Google Fonts (`Cormorant Garamond` & `DM Sans`)
- **APIs & Storage:** Web Speech API (`speechSynthesis`), `localStorage`, Google Maps Search URLs, WhatsApp Click-to-Chat (`wa.me`)
- **Hosting:** GitHub Pages

---

## 📁 Project Structure

```text
Unseen-Kashi/
├── index.html          # Landing page (Hero, Categories, 84 Ghats Modal, Trail, Gallery, About, Contact)
├── catalog.html        # Dedicated searchable & filterable directory page
├── style.css           # Saffron Dusk & Espresso theme and responsive styles
├── script.js           # Destinations data, 84 ghats data, i18n translations, trail & modal logic
├── images/             # Local photography assets
│   ├── hero-bg.jpg
│   ├── about-kashi.jpg
│   ├── default-kashi.jpg
│   └── place-1.jpg ... place-68.jpg
└── README.md

🚀 Running Locally
No build tools or dependencies required.

Clone the repository:

Bash
git clone [https://github.com/sanjeevkummrr/Unseen-Kashi.git](https://github.com/sanjeevkummrr/Unseen-Kashi.git)
cd Unseen-Kashi
Open in VS Code:

Install the Live Server extension.

Right-click index.html and select Open with Live Server (runs on http://127.0.0.1:5500/).

📸 Photography Credits
Selected heritage and riverfront photographs are credited to Wikimedia Commons contributors (linked in the website footer). All place cards use locally stored images inside the images/ directory with a fallback to images/default-kashi.jpg.

👤 Author
Sanjeev Kumar

Made with ♥ for Kashi · हर हर महादेव
