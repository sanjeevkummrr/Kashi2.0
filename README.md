ॐ Unseen Kashi — The Soul of Varanasi

Beyond the Ghats. Discover the Soul of Kashi.

🔗 Live Preview: https://sanjeevkummrr.github.io/Unseen-Kashi/

Unseen Kashi is a responsive, culturally rich web application designed to help travelers explore the hidden temples, sacred ghats, heritage alleys, and iconic street food of Varanasi (Banaras/Kashi). Users can curate their own custom sightseeing trail and directly inquire about timings, routes, and guided tours via WhatsApp.

✨ Key Features

Curated Kashi Explorer: Browse 30+ temples, ghats, heritage landmarks, and iconic food spots with live search and category filtering (Temple, Ghat, Heritage, Food).

Build Your Kashi Trail & WhatsApp Redirect:

Click + Add to Trail on any destination card to save places to your personal itinerary (localStorage persisted).

Real-time floating trail bar tracks selected spots.

One-click Ask Time & Plan on WhatsApp generates a formatted WhatsApp message listing all selected destinations to inquire about total travel duration, optimal routing, and guided tour availability.

Trip Planner & Budget Calculator: Generate multi-day itineraries based on travel preferences (Spiritual, Culture, Food, Mixed) and estimate trip costs in INR (₹).

Bilingual Support (English & हिंदी): Instant toggle between English and Hindi UI labels.

Interactive Audio Guide: Built-in Web Speech API narration in English (en-IN) and Hindi (hi-IN) for destination stories.

Offline Guide Export: Download your saved trail and generated itinerary as a .json file for offline access.

🛠️ Tech Stack

Frontend: Semantic HTML5, Custom CSS3 (CSS Variables, Flexbox, Grid, Responsive Media Queries)

Scripting: Vanilla JavaScript (ES6+, localStorage, Web Speech API, WhatsApp Deep Linking)

Typography: Google Fonts (Cormorant Garamond & DM Sans)

📂 Project Structure

Unseen-Kashi/
├── index.html       # Main landing page, Trail section & Floating WhatsApp bar
├── style.css        # Dark charcoal, ivory & antique gold heritage theme
├── script.js        # Destination data, Trail state management, WhatsApp URL builder & planner logic
├── images/          # Local destination and food photography assets
└── README.md        # Project documentation


🚀 Getting Started

Clone the repository:

git clone https://github.com/sanjeevkummrr/Unseen-Kashi.git


Navigate to the project folder:

cd Unseen-Kashi


Configure your WhatsApp Number:
Open script.js and update the WHATSAPP_NUMBER constant at the top of the file with your 12-digit number (country code + 10-digit mobile number):

const WHATSAPP_NUMBER = "91XXXXXXXXXX";


Run locally:
Open index.html directly in your browser or use a live server extension (e.g., VS Code Live Server).

📸 Image Credits & Licensing

Hero, gallery, and cultural section photography sourced via Wikimedia Commons with full creator attributions linked in the website footer.

🙏 Har Har Mahadev

Made with ♥ for Kashi.
