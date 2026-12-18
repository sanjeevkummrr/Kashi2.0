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
  },
  {
    id: 32,
    name: "Shri Kashi Vishwanath Temple",
    category: "Temple",
    description: "One of the twelve sacred Jyotirlingas of Lord Shiva, standing at the spiritual heart of Varanasi beside the grand Kashi Vishwanath Corridor.",
    time: "3:00 AM – 11:00 PM (Mangala Aarti: 3:00 AM)",
    image: "images/place-32.jpg",
    map: "Shri Kashi Vishwanath Temple, Lahori Tola, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 33,
    name: "Shri Kaal Bhairav Temple",
    category: "Temple",
    description: "Revered as the 'Kotwal of Kashi' (guardian deity of the city). Devotees traditionally seek his blessings upon arriving in Varanasi.",
    time: "5:00 AM – 1:30 PM & 4:30 PM – 9:30 PM",
    image: "images/place-33.jpg",
    map: "Shri Kaal Bhairav Temple, Visheshwarganj, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 34,
    name: "Shri Sankat Mochan Hanuman Temple",
    category: "Temple",
    description: "Founded by poet-saint Goswami Tulsidas along the Assi stream, dedicated to Lord Hanuman as the reliever of troubles.",
    time: "5:00 AM – 10:00 PM",
    image: "images/place-34.jpg",
    map: "Sankat Mochan Hanuman Temple, Saket Nagar, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 35,
    name: "Shri Durga Temple (Durga Kund)",
    category: "Temple",
    description: "An iconic 18th-century red-ochre Nagara-style temple built by Rani Bhavani beside a historic rectangular stone water tank.",
    time: "5:00 AM – 11:00 PM",
    image: "images/place-35.jpg",
    map: "Durga Kund Mandir, Durgakund, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 36,
    name: "Vishwanath Temple, BHU (New VT)",
    category: "Temple",
    description: "A towering white marble Shiva temple inside the Banaras Hindu University campus, featuring one of India's tallest temple shikhars.",
    time: "4:00 AM – 11:00 AM, 12:00 PM – 7:00 PM",
    image: "images/place-36.jpg",
    map: "Shri Vishwanath Mandir, BHU Campus, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 37,
    name: "Gurudham Temple",
    category: "Temple",
    description: "An extraordinary 19th-century octagonal stone temple built in 1814 by Maharaja Jai Narayan Ghoshal, tucked away near Kamachha.",
    time: "6:00 AM – 8:00 PM",
    image: "images/place-37.jpg",
    map: "Gurudham Temple, Gurudham Colony, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 38,
    name: "Vishalakshi Devi Temple",
    category: "Temple",
    description: "One of the revered 51 Shakti Peethas, located near Meer Ghat and built in striking South Indian architectural style.",
    time: "4:30 AM – 11:00 AM & 5:00 PM – 10:00 PM",
    image: "images/place-38.jpg",
    map: "Shri Vishalakshi Mata Shaktipeeth Temple, Meer Ghat, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 39,
    name: "Baba Kinaram Ashram (Krim Kund)",
    category: "Temple",
    description: "The historic spiritual headquarters of the Aghor tradition in Ravindrapuri, featuring the sacred Krim Kund and serene meditation grounds.",
    time: "6:00 AM – 8:00 PM",
    image: "images/place-39.jpg",
    map: "Baba Kinaram Sthal Krim Kund, Ravindrapuri, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 40,
    name: "Tulsi Manas Temple",
    category: "Temple",
    description: "A white marble temple dedicated to Lord Rama with verses and scenes from the Ramcharitmanas engraved across its interior walls.",
    time: "5:30 AM – 12:00 PM & 3:30 PM – 9:00 PM",
    image: "images/place-40.jpg",
    map: "Tulsi Manas Mandir, Durgakund, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 41,
    name: "Shri Guru Ravidas Janm Sthan Mandir",
    category: "Temple",
    description: "A grand, peaceful temple complex in Seer Goverdhanpur marking the birthplace of 15th-century Bhakti saint Guru Ravidas.",
    time: "6:00 AM – 9:00 PM",
    image: "images/place-41.jpg",
    map: "Shri Guru Ravidas Janam Asthan Mandir, Seer Goverdhanpur, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 42,
    name: "Batuk Bhairav Temple",
    category: "Temple",
    description: "A revered ancient shrine in Kamachha dedicated to the youthful form of Lord Bhairav, known for its intense devotional energy.",
    time: "5:00 AM – 1:30 PM & 4:30 PM – 9:30 PM",
    image: "images/place-42.jpg",
    map: "Batuk Bhairav Mandir, Kamachha, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 43,
    name: "Laat Bhairav Temple",
    category: "Temple",
    description: "An ancient Bhairav shrine near Kashi Station centered around a historic stone pillar (Laat) steeped in Kashi folklore.",
    time: "6:00 AM – 8:30 PM",
    image: "images/place-43.jpg",
    map: "Laat Bhairav Mandir, Jalalipura / Kashi Station Road, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 44,
    name: "Annapurna Bhavani Temple",
    category: "Temple",
    description: "Located right beside Kashi Vishwanath, dedicated to Goddess Annapurna—the divine provider of food and nourishment in Kashi.",
    time: "4:00 AM – 11:30 AM & 7:00 PM – 11:00 PM",
    image: "images/place-44.jpg",
    map: "Shri Annapurna Mandir, Vishwanath Gali, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 45,
    name: "Bharat Mata Temple",
    category: "Heritage",
    description: "Inaugurated by Mahatma Gandhi in 1936, this unique temple houses a detailed relief map of undivided India carved out of Makrana marble.",
    time: "9:30 AM – 8:00 PM",
    image: "images/place-45.jpg",
    map: "Bharat Mata Mandir, Mahatma Gandhi Kashi Vidyapith Road, Varanasi",
    tags: ["culture", "mixed"]
  },
  {
    id: 46,
    name: "Sumera Devi Temple",
    category: "Temple",
    description: "An ancient, serene Shakti temple on the Ramnagar side surrounded by rural calm, known for its traditional stone architecture.",
    time: "6:00 AM – 8:00 PM",
    image: "images/place-46.jpg",
    map: "Sumeru Devi Temple, Ramnagar, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 47,
    name: "Trilochan Mahadev Temple",
    category: "Temple",
    description: "One of Kashi's oldest Shiva shrines above Trilochan Ghat, worshipped as the three-eyed form of Lord Shiva.",
    time: "5:30 AM – 9:30 PM",
    image: "images/place-47.jpg",
    map: "Trilochan Mahadev Temple, Trilochan Ghat, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 48,
    name: "Sankatha Devi Temple",
    category: "Temple",
    description: "A historic riverside temple above Sankatha Ghat dedicated to Goddess Sankatha, believed to remove obstacles and hardships.",
    time: "5:00 AM – 10:00 PM",
    image: "images/place-48.jpg",
    map: "Sankatha Mata Mandir, Scindia Ghat / Sankatha Ghat, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 49,
    name: "Panchakroshi Temple",
    category: "Temple",
    description: "Located in the old city near Chauk, this unique shrine features reliefs of all key temples along the sacred Panchakroshi Yatra.",
    time: "6:00 AM – 9:00 PM",
    image: "images/place-49.jpg",
    map: "Panchakroshi Temple, Thatheri Bazar / Chowk, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 50,
    name: "Kirittivasheshvara Temple",
    category: "Temple",
    description: "A revered ancient Shiva shrine in Daranagar mentioned in the Kashi Khanda, linked to the legend of Lord Shiva and Gajasura.",
    time: "6:00 AM – 9:00 PM",
    image: "images/place-50.jpg",
    map: "Krittivaseshwar Mahadev Mandir, Daranagar, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 51,
    name: "Gauri Kedareshwar Temple",
    category: "Temple",
    description: "One of Kashi's most sacred Shiva temples sitting right above Kedar Ghat, recognizable by its red-and-white South Indian style stripes.",
    time: "4:00 AM – 11:00 PM",
    image: "images/place-51.jpg",
    map: "Shri Kedareshwar Mahadev Mandir, Kedar Ghat, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 52,
    name: "Vyasa Kashi Temple",
    category: "Temple",
    description: "Located across the river inside the Ramnagar Fort complex, associated with Sage Ved Vyasa establishing his own Kashi on the eastern bank.",
    time: "6:00 AM – 8:00 PM",
    image: "images/place-52.jpg",
    map: "Vyas Kashi Temple, Ramnagar Fort, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 53,
    name: "Markandey Mahadev Temple",
    category: "Temple",
    description: "A revered ancient Shiva temple at Kaithi where the Gomti meets the Ganga, linked to Sage Markandeya's victory over death.",
    time: "5:00 AM – 9:00 PM",
    image: "images/place-53.jpg",
    map: "Markandey Mahadev Mandir, Kaithi (Ghazipur Road), Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 54,
    name: "Bindu Madhav Temple",
    category: "Temple",
    description: "One of the five most sacred Vishnu shrines in Kashi, perched quietly above Panchaganga Ghat with heritage stonework.",
    time: "6:00 AM – 12:00 PM & 4:00 PM – 8:30 PM",
    image: "images/place-54.jpg",
    map: "Bindu Madhav Temple, Panchaganga Ghat, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 55,
    name: "Beni Madhav Temple",
    category: "Temple",
    description: "Part of the sacred Panchaganga Vishnu heritage above Venimadhav Ghat, offering tranquil glimpses of old Banaras.",
    time: "6:00 AM – 8:00 PM",
    image: "images/place-55.jpg",
    map: "Veni Madhav Temple, Panchaganga Ghat, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 56,
    name: "Dehli Vinayak Temple",
    category: "Temple",
    description: "A key guardian Ganesh temple along the Panchakroshi pilgrimage route on the western outskirts of Varanasi.",
    time: "6:00 AM – 8:30 PM",
    image: "images/place-56.jpg",
    map: "Dehli Vinayak Temple, Kotwa / Panchkoshi Road, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 57,
    name: "Dhundiraj Ganesh Temple",
    category: "Temple",
    description: "An ancient, highly revered Ganesh shrine tucked in the lanes near Kashi Vishwanath, traditionally visited before entering the main temple.",
    time: "5:00 AM – 10:00 PM",
    image: "images/place-57.jpg",
    map: "Dhundiraj Ganesh Mandir, Vishwanath Gali, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 58,
    name: "Shitala Mata Mandir",
    category: "Temple",
    description: "A historic riverside temple beside Dashashwamedh Ghat dedicated to Goddess Shitala, visited daily by locals and newlyweds.",
    time: "5:00 AM – 10:00 PM",
    image: "images/place-58.jpg",
    map: "Sheetla Mata Mandir, Dashashwamedh / Sheetla Ghat, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 59,
    name: "Lakshmi Kund",
    category: "Heritage",
    description: "An ancient sacred water tank and Mahalakshmi temple complex in Luxa, famous for the 16-day Sorahiya Mela celebrations.",
    time: "6:00 AM – 9:00 PM",
    image: "images/place-59.jpg",
    map: "Lakshmi Kund, Luxa, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 60,
    name: "Chaukhandi Stupa",
    category: "Heritage",
    description: "A terraced Gupta-period Buddhist stupa topped with a Mughal-era octagonal tower, marking where Buddha reunited with his first five disciples.",
    time: "6:00 AM – 6:00 PM",
    image: "images/place-60.jpg",
    map: "Chaukhandi Stupa, Sarnath, Varanasi",
    tags: ["culture", "mixed"]
  },
  {
    id: 61,
    name: "Sarnath Jain Temple",
    category: "Temple",
    description: "A serene Digambara Jain temple right beside Dhamek Stupa marking the birthplace of the 11th Jain Tirthankara, Shreyansanatha.",
    time: "6:00 AM – 7:00 PM",
    image: "images/place-61.jpg",
    map: "Shri Digambar Jain Temple, Sarnath, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 62,
    name: "Chandrawati Jain Temple",
    category: "Temple",
    description: "A tranquil riverside Jain pilgrimage site on the outskirts of Varanasi marking the birthplace of the 8th Tirthankara, Chandraprabha.",
    time: "6:00 AM – 8:00 PM",
    image: "images/place-62.jpg",
    map: "Chandrapuri / Chandrawati Jain Temple, Kaithi Road, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 63,
    name: "Bhadaini Jain Temple",
    category: "Temple",
    description: "Located near Jain Ghat in Bhadaini, honoring the birthplace of the 7th Jain Tirthankara Suparshvanatha with striking temple spires.",
    time: "6:00 AM – 8:00 PM",
    image: "images/place-63.jpg",
    map: "Bhadaini Jain Temple, Jain Ghat, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  },
  {
    id: 64,
    name: "Alamgir Mosque (Beni Madhav Ka Darera)",
    category: "Heritage",
    description: "A 17th-century landmark overlooking Panchaganga Ghat, blending Indo-Islamic domes with traditional Banarasi riverfront masonry.",
    time: "6:00 AM – 7:00 PM (Check prayer timings)",
    image: "images/place-64.jpg",
    map: "Alamgir Mosque, Panchaganga Ghat, Varanasi",
    tags: ["culture", "mixed"]
  },
  {
    id: 65,
    name: "Catholic Church (St. Mary's Cathedral)",
    category: "Heritage",
    description: "A peaceful, architecturally distinctive cathedral in Varanasi Cantonment blending Indian motifs with Christian heritage.",
    time: "7:00 AM – 7:00 PM",
    image: "images/place-65.jpg",
    map: "St. Mary's Cathedral, Varanasi Cantonment, Varanasi",
    tags: ["culture", "mixed"]
  },
  {
    id: 66,
    name: "Sri Guru Nanak Dev Ji Gurudwara",
    category: "Heritage",
    description: "Historic Gurudwara Gurubagh in Kamachha commemorating Guru Nanak Dev Ji's visit to Kashi, known for its calm atmosphere and langar.",
    time: "5:00 AM – 9:00 PM",
    image: "images/place-66.jpg",
    map: "Gurudwara Shri Guru Bagh, Kamachha, Varanasi",
    tags: ["spiritual", "culture", "mixed"]
  }
];

// Famous places ko sabse top par dikhane ke liye priority order (ID ke hisaab se)
const famousOrder = [
  32, // Shri Kashi Vishwanath Temple
  33, // Shri Kaal Bhairav Temple
  10, // Dashashwamedh Ghat
  11, // Assi Ghat (Subah-e-Banaras)
  34, // Shri Sankat Mochan Hanuman Temple
  44, // Annapurna Bhavani Temple
  35, // Shri Durga Temple (Durga Kund)
  36, // Vishwanath Temple, BHU (New VT)
  40, // Tulsi Manas Temple
  18, // Sarnath (Dhamek Stupa & Mulagandha Kuti Vihar)
  12, // Namo Ghat (Khidkiya Ghat)
  7,  // Swarved Mahamandir Dham
  38, // Vishalakshi Devi Temple
  51, // Gauri Kedareshwar Temple
  45, // Bharat Mata Temple
  4,  // Ratneshwar Mahadev Mandir
  6,  // Nepali Temple (Kathwala Mandir)
  41, // Shri Guru Ravidas Janm Sthan Mandir
  26, // Ram Bhandar (Kachori Sabzi & Jalebi)
  27  // Kashi Chat Bhandar (Tamatar Chaat)
];

destinations.sort((a, b) => {
  const indexA = famousOrder.indexOf(a.id);
  const indexB = famousOrder.indexOf(b.id);
  if (indexA === -1 && indexB === -1) return 0;
  if (indexA === -1) return 1;
  if (indexB === -1) return -1;
  return indexA - indexB;
});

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

let mapCategory = "all";

function renderMapList() {
  const tabs = document.getElementById("mapTabs");
  const list = document.getElementById("mapList");
  if (!tabs || !list) return;

  const categories = [
    { key: "all", label: "All" },
    { key: "Temple", label: "Temples" },
    { key: "Ghat", label: "Ghats" },
    { key: "Heritage", label: "Heritage" },
    { key: "Food", label: "Food" }
  ];

  tabs.innerHTML = categories.map(c => {
    const count = c.key === "all"
      ? destinations.length
      : destinations.filter(p => p.category === c.key).length;
    return `<button type="button" class="map-tab ${mapCategory === c.key ? "active" : ""}" data-map-cat="${c.key}">${c.label} <small>${count}</small></button>`;
  }).join("");

  const shown = mapCategory === "all"
    ? destinations
    : destinations.filter(p => p.category === mapCategory);

  list.innerHTML = shown.map(place => `
    <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.map)}"
      target="_blank" rel="noopener">
      <span style="color:#c5a15d">⌖</span>
      ${place.name} ↗
    </a>
  `).join("");
  list.scrollTop = 0;
}

document.addEventListener("click", event => {
  const tab = event.target.closest("[data-map-cat]");
  if (tab) {
    mapCategory = tab.dataset.mapCat;
    renderMapList();
  }
});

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
    return "Budget depends on your stay, food and transport choices. Add places to your Trail and ask us on WhatsApp for a personalised estimate.";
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
    gallery: "Gallery",
    discoverCta: "Discover Kashi ↗"
  },
  hi: {
    home: "होम",
    explore: "घूमें",
    experiences: "अनुभव",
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
    savedDestinations: savedPlaces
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
// SERIAL GHAT SEQUENCE (SOUTH TO NORTH) & POP-UP
// ==========================================

// ==========================================
// ALL 84 GHATS IN SERIAL ORDER (SOUTH TO NORTH)
// ==========================================

const all84Ghats = [
  { name: "Assi Ghat", zone: "South Zone", desc: "Where River Assi meets the Ganga; famous for Subah-e-Banaras sunrise aarti and morning yoga.", time: "5:00 AM – 7:00 AM & 6:30 PM", destId: 11 },
  { name: "Ganga Mahal Ghat", zone: "South Zone", desc: "Built in the 19th century by the Maharaja of Benares adjacent to Assi Ghat.", time: "Morning & Evening" },
  { name: "Rewa Ghat", zone: "South Zone", desc: "Named after the historic estate of Rewa (Madhya Pradesh), featuring stone palace steps.", time: "Morning & Sunset" },
  { name: "Tulsi Ghat", zone: "South Zone", desc: "Named after poet-saint Goswami Tulsidas who lived here and composed parts of Ramcharitmanas.", time: "5:30 AM – 8:00 AM", destId: 14 },
  { name: "Bhadaini Ghat", zone: "South Zone", desc: "Associated with the ancient Surya (Sun) shrine and waterworks heritage of Kashi.", time: "Morning" },
  { name: "Janaki Ghat", zone: "South Zone", desc: "Built in 1870 by Maharani Kunwar of Sursand; known for its riverside shrines.", time: "Morning & Evening" },
  { name: "Mata Anandamai Ghat", zone: "South Zone", desc: "Named after saint Sri Anandamayi Ma, adjoining her peaceful riverside ashram.", time: "6:00 AM – 7:00 PM" },
  { name: "Vachcharaja Ghat", zone: "South Zone", desc: "Quiet stone ghat traditionally associated with the Jain community of Varanasi.", time: "Morning" },
  { name: "Jain Ghat", zone: "South Zone", desc: "Birthplace of the 7th Jain Tirthankara Suparshvanatha, crowned by white-and-red temple spires.", time: "6:00 AM – 8:30 AM", destId: 16 },
  { name: "Nishadraj Ghat", zone: "South Zone", desc: "Named after Nishadraj, the legendary boatman devotee from the Ramayana; hub of local boatmen.", time: "Morning", destId: 16 },
  { name: "Prabhu Ghat", zone: "South Zone", desc: "Built in the early 20th century by Babu Nirmal Kumar of Bengal.", time: "Morning" },
  { name: "Panchkota Ghat", zone: "South Zone", desc: "Constructed in the late 19th century by the Raja of Panchkot (Bengal).", time: "Morning" },
  { name: "Chet Singh Ghat", zone: "South Zone", desc: "Fortress-like riverside palace where Maharaja Chet Singh fought British forces in 1781.", time: "Morning & Sunset" },
  { name: "Niranjani Ghat", zone: "South Zone", desc: "Associated with the Niranjani Akhara of Naga sadhus, built in 1897.", time: "Morning" },
  { name: "Mahanirvani Ghat", zone: "South Zone", desc: "Linked to the Mahanirvani Akhara; visited by devotees for quiet morning baths.", time: "Morning" },
  { name: "Shivala Ghat", zone: "South Zone", desc: "Built by Raja Balwant Singh; features historic royal architecture and Shiva temples.", time: "Morning & Sunset" },
  { name: "Gularia Ghat", zone: "South Zone", desc: "Named after a large gular (fig) tree that once stood on its embankment.", time: "Morning" },
  { name: "Dandi Ghat", zone: "South Zone", desc: "Traditionally used by Dandi sanyasis (ascetics carrying ceremonial staffs).", time: "Morning" },
  { name: "Hanuman Ghat", zone: "South Zone", desc: "Originally Rameswaram Ghat; associated with Saint Vallabhacharya and South Indian heritage.", time: "6:00 AM – 8:00 PM" },
  { name: "Prachin Hanuman Ghat", zone: "South Zone", desc: "Houses an ancient Hanuman shrine revered by local wrestlers and devotees.", time: "Morning & Evening" },
  { name: "Karnataka State Ghat", zone: "South Zone", desc: "Built by the Mysore royal state in the early 20th century for pilgrims from Karnataka.", time: "Morning" },
  { name: "Harishchandra Ghat", zone: "South-Central Zone", desc: "One of Kashi's two sacred cremation ghats, named after truthful King Harishchandra.", time: "24 Hours (Respectful visit)" },
  { name: "Lali Ghat", zone: "South-Central Zone", desc: "Built in 1778; known for traditional akharas (wrestling grounds) and narrow lane access.", time: "Morning" },
  { name: "Vijayanagaram Ghat", zone: "South-Central Zone", desc: "Constructed in 1890 by the Maharaja of Vijayanagaram with distinctive South Indian stonework.", time: "Morning" },
  { name: "Kedar Ghat", zone: "South-Central Zone", desc: "Home to the famous Gauri Kund and Kedareshwar Temple, painted in iconic red-and-white stripes.", time: "5:30 AM – 9:00 PM" },
  { name: "Chaowki Ghat", zone: "South-Central Zone", desc: "Known for its sacred peepal tree sheltering ancient stone Naga (serpent) idols.", time: "Morning" },
  { name: "Ksemesvara Ghat", zone: "South-Central Zone", desc: "Named after Lord Ksemesvara; also historically known as Somesvara Ghat.", time: "Morning" },
  { name: "Mansarovar Ghat", zone: "South-Central Zone", desc: "Built by Raja Man Singh of Amber; named after the sacred Mansarovar Lake.", time: "Morning" },
  { name: "Narad Ghat", zone: "South-Central Zone", desc: "Named after Sage Narada; local folklore says couples bathing here face playful quarrels.", time: "Morning" },
  { name: "Raja Ghat", zone: "South-Central Zone", desc: "Built by Bajirao Peshwa I in the 18th century; features grand Maratha architecture.", time: "Morning & Sunset" },
  { name: "Khori Ghat", zone: "South-Central Zone", desc: "Also known as Ganga Mahal (II) Ghat, tucked between Raja and Pandey Ghats.", time: "Morning" },
  { name: "Pandey Ghat", zone: "South-Central Zone", desc: "Named after famous wrestler Babua Pandey; lively morning akhara and riverfront.", time: "Morning" },
  { name: "Sarveshwara Ghat", zone: "South-Central Zone", desc: "Small, peaceful ghat named after the Sarveshwara Shiva shrine above its steps.", time: "Morning" },
  { name: "Digpatia Ghat", zone: "South-Central Zone", desc: "Built in 1830 by the Raja of Digpatia (Bengal) with an ornate riverside palace.", time: "Morning" },
  { name: "Chausathi Ghat", zone: "Central Zone", desc: "Home to the ancient temple of 64 Yoginis; famous for vibrant Holi celebrations.", time: "6:00 AM – 8:00 PM" },
  { name: "Rana Mahal Ghat", zone: "Central Zone", desc: "Built in 1670 by Rana Jagat Singh of Udaipur in classic Rajasthani palace style.", time: "Morning & Sunset" },
  { name: "Darbhanga Ghat", zone: "Central Zone", desc: "Famous for its towering sandstone palace built by the royal family of Darbhanga.", time: "Morning & Sunset" },
  { name: "Munshi Ghat", zone: "Central Zone", desc: "Built in 1912 by Sridhara Narayana Munshi, finance minister of the Darbhanga estate.", time: "Morning & Sunset" },
  { name: "Ahilyabai Ghat", zone: "Central Zone", desc: "Rebuilt in 1778 by Queen Ahilyabai Holkar of Indore, who also rebuilt Kashi Vishwanath.", time: "Morning & Evening" },
  { name: "Sheetla Ghat", zone: "Central Zone", desc: "Adjacent to Dashashwamedh; houses the sacred Sheetla Mata shrine visited by newlyweds.", time: "Morning & Evening" },
  { name: "Dashashwamedh Ghat", zone: "Central Zone • Main Ghat", desc: "Kashi's oldest and liveliest ghat, world-famous for the grand evening Agni Pooja Ganga Aarti.", time: "Evening Aarti: 6:00 / 7:00 PM", destId: 10 },
  { name: "Prayag Ghat", zone: "Central Zone", desc: "Represents the spiritual merit of Prayagraj right within Kashi; adjoins Dashashwamedh.", time: "Morning & Evening" },
  { name: "Rajendra Prasad Ghat", zone: "Central Zone", desc: "Named in 1979 after India's first President, Dr. Rajendra Prasad; features a stone horse pillar.", time: "Morning & Evening" },
  { name: "Man Mandir Ghat", zone: "Central Zone", desc: "Built by Raja Man Singh in 1600; houses Sawai Jai Singh's 18th-century rooftop astronomical observatory.", time: "8:30 AM – 5:00 PM", destId: 22 },
  { name: "Tripura Bhairavi Ghat", zone: "Central Zone", desc: "Named after Goddess Tripura Bhairavi, one of the ten Mahavidyas worshipped above the ghat.", time: "Morning & Evening" },
  { name: "Meer Ghat", zone: "Central Zone", desc: "Known for the Dharmakup (sacred well) and Vishalakshi Shakti Peeth temple nearby.", time: "6:00 AM – 8:00 PM" },
  { name: "Phuta / Naya Ghat", zone: "Central Zone", desc: "Originally Yajnesvara Ghat; reconstructed in the 19th century as Naya (New) Ghat.", time: "Morning" },
  { name: "Nepali Ghat", zone: "Central Zone", desc: "Connected to the historic Nepali heritage presence along the central riverfront.", time: "Morning" },
  { name: "Lalita Ghat", zone: "Central Zone", desc: "Gateway to Kashi Vishwanath Corridor and home to the 19th-century wooden Nepali Temple.", time: "6:00 AM – 8:00 PM", destId: 6 },
  { name: "Bauli / Amroha Ghat", zone: "Central Zone", desc: "Named after a deep stepwell (bauli) built on its upper terrace in the 18th century.", time: "Morning" },
  { name: "Jalashayi Ghat", zone: "Central Zone", desc: "Situated right beside Manikarnika; historically used for sacred rituals before cremation.", time: "Morning" },
  { name: "Khirki Ghat", zone: "Central Zone", desc: "Named for its window-like architectural openings overlooking the sacred cremation ground.", time: "Morning" },
  { name: "Manikarnika Ghat", zone: "Central Zone", desc: "The primary Mahashamshana (sacred cremation ghat) of Kashi, believed to grant moksha.", time: "24 Hours (Observe respectfully)" },
  { name: "Bajirao Ghat", zone: "Central Zone", desc: "Built by Peshwa Bajirao II; houses the Dattatreya shrine.", time: "Morning" },
  { name: "Scindia Ghat", zone: "Central Zone", desc: "Famous for the tilted, half-submerged Ratneshwar Mahadev temple and massive stone walls.", time: "4:30 PM – 6:30 PM", destId: 15 },
  { name: "Sankatha Ghat", zone: "Central-North Zone", desc: "Leads directly to the revered Sankatha Devi temple; popular on Fridays.", time: "6:00 AM – 8:00 PM" },
  { name: "Ganga Mahal (II) Ghat", zone: "Central-North Zone", desc: "Historic riverfront embankment adjoining Sankatha and Bhonsale Ghats.", time: "Morning" },
  { name: "Bhonsale Ghat", zone: "Central-North Zone", desc: "Built in 1795 by the Bhonsale royal family of Nagpur with ornate stone windows.", time: "Morning" },
  { name: "Naya Ghat (North)", zone: "Central-North Zone", desc: "Rebuilt after riverbank erosion; connects Bhonsale Ghat to Ganesh Ghat.", time: "Morning" },
  { name: "Ganesh Ghat", zone: "Central-North Zone", desc: "Also known as Agnishwar Ghat; named after the ancient Ganesha temple above it.", time: "Morning" },
  { name: "Mehta Ghat", zone: "Central-North Zone", desc: "Built in the early 20th century by V.S. Mehta; features clean, wide steps.", time: "Morning" },
  { name: "Ram Ghat", zone: "Central-North Zone", desc: "Built by the Raja of Jaipur; houses shrines dedicated to Lord Rama and Hanuman.", time: "Morning" },
  { name: "Jatara Ghat", zone: "Central-North Zone", desc: "Built in 1766 by Madho Rao Peshwa; peaceful stretch away from heavy tourist crowds.", time: "Morning" },
  { name: "Raja Gwalior Ghat", zone: "Central-North Zone", desc: "Constructed by the Scindia rulers of Gwalior in the 19th century.", time: "Morning" },
  { name: "Mangala Gauri Ghat", zone: "Central-North Zone", desc: "Steps leading up to the ancient Mangala Gauri temple (one of Kashi's Gauri shrines).", time: "6:00 AM – 8:00 PM" },
  { name: "Venimadhav Ghat", zone: "Central-North Zone", desc: "Part of the sacred Panchaganga complex, dedicated to Lord Vishnu as Venimadhav.", time: "Morning" },
  { name: "Panchaganga Ghat", zone: "Central-North Zone", desc: "Believed to be the secret confluence of five sacred rivers; famous for Kartik month lamps.", time: "5:30 AM – 8:00 PM" },
  { name: "Durga Ghat", zone: "North-Central Zone", desc: "Built in 1772 by Narayana Dikshit; offers sweeping views of the crescent bend of the Ganga.", time: "Morning & Sunset" },
  { name: "Brahma Ghat", zone: "North-Central Zone", desc: "Associated with Lord Brahma and traditional Vedic learning monasteries above the steps.", time: "Morning" },
  { name: "Bundi Parkota Ghat", zone: "North-Central Zone", desc: "Built in 1580 by Surjan Hada, the ruler of Bundi (Rajasthan), with fort-like walls.", time: "Morning" },
  { name: "Sheetla Ghat (North)", zone: "North-Central Zone", desc: "Northern shrine dedicated to Goddess Sheetla along the quiet old-city stretch.", time: "Morning" },
  { name: "Lal Ghat", zone: "North-Central Zone", desc: "Known for historic brick-and-stone masonry overlooking the tranquil northern river curve.", time: "Morning" },
  { name: "Hanumangarhi Ghat", zone: "North Zone", desc: "Connected to the Hanumangarhi monastic order; serene river views.", time: "Morning" },
  { name: "Gaya Ghat", zone: "North Zone", desc: "Associated with ancestral rituals (Pind Daan) traditionally linked to Gaya.", time: "Morning" },
  { name: "Badri Narayan Ghat", zone: "North Zone", desc: "Dedicated to Lord Badrinath; peaceful embankment lined with old neem and peepal trees.", time: "Morning" },
  { name: "Trilochan Ghat", zone: "North Zone", desc: "Named after the ancient Trilochan Mahadev temple nearby; features two stone turrets in the river.", time: "6:00 AM – 8:00 PM" },
  { name: "Gola Ghat", zone: "North Zone", desc: "Historically served as a major river port and grain storage (gola) point in old Banaras.", time: "Morning" },
  { name: "Nandeshwar Ghat", zone: "North Zone", desc: "Named after Nandi, the sacred bull of Lord Shiva; quiet local neighbourhood ghat.", time: "Morning" },
  { name: "Sakka Ghat", zone: "North Zone", desc: "Constructed in the late 18th century; offers unobstructed sunrise views across the Ganga.", time: "Morning" },
  { name: "Telianala Ghat", zone: "North Zone", desc: "Marks the historic stream channel meeting the river in northern Varanasi.", time: "Morning" },
  { name: "Naya / Phuta Ghat (North)", zone: "North Zone", desc: "Peaceful northern embankment near Prahlad Ghat.", time: "Morning" },
  { name: "Prahlad Ghat", zone: "North Zone", desc: "Named after devotee Prahlad; wide, breezy steps popular with morning walkers.", time: "6:00 AM – 9:00 AM" },
  { name: "Rani Ghat", zone: "North Zone", desc: "Built by Queen Baija Bai of Gwalior; stands just south of Rajghat.", time: "Morning" },
  { name: "Rajghat & Namo Ghat", zone: "North End • Malviya Bridge", desc: "Historic northern gateway beneath Malviya Bridge, adjoining modern Namo Ghat's Namaste sculptures.", time: "6:00 AM – 9:00 PM", destId: 12 },
  { name: "Adi Keshav Ghat", zone: "North End • Varuna Sangam", desc: "The 84th and northernmost ghat where the Varuna meets the Ganga; home to Kashi's oldest Vishnu temple.", time: "6:00 AM – 8:00 PM", destId: 8 }
];

function renderGhatTimeline(filterText = "") {
  const container = document.getElementById("ghatTimeline");
  if (!container) return;

  const query = filterText.trim().toLowerCase();

  const html = all84Ghats
    .map((ghat, idx) => ({ ...ghat, num: String(idx + 1).padStart(2, "0"), originalIdx: idx }))
    .filter(g => g.name.toLowerCase().includes(query) || g.zone.toLowerCase().includes(query))
    .map((ghat, i, arr) => `
      <button type="button" class="ghat-pill" data-ghat-index="${ghat.originalIdx}">
        <span>${ghat.num}.</span> ${ghat.name}
      </button>${i < arr.length - 1 ? '<span class="ghat-arrow">→</span>' : ''}
    `)
    .join("");

  container.innerHTML = html || '<p class="empty-state">Is naam ka koi ghat nahi mila.</p>';
}

document.getElementById("ghatSearchInput")?.addEventListener("input", (e) => {
  renderGhatTimeline(e.target.value);
});

function openGhatModal(index) {
  const ghat = all84Ghats[index];
  const modal = document.getElementById("ghatModal");
  if (!ghat || !modal) return;

  const stepNum = String(index + 1).padStart(2, "0");
  document.getElementById("modalOrder").textContent = `GHAT #${stepNum} OF ${all84Ghats.length} • SOUTH TO NORTH`;
  document.getElementById("modalTitle").textContent = ghat.name;
  document.getElementById("modalZone").textContent = ghat.zone;
  document.getElementById("modalDesc").textContent = ghat.desc;
  document.getElementById("modalBestTime").textContent = `◷ Best Time: ${ghat.time}`;

  const addBtn = document.getElementById("modalAddTrail");
  if (ghat.destId) {
    addBtn.style.display = "inline-flex";
    const isAdded = favourites.includes(ghat.destId);
    addBtn.textContent = isAdded ? "✓ Added in Trail" : "+ Add to My Trail";
    addBtn.onclick = () => {
      toggleFavourite(ghat.destId);
      addBtn.textContent = favourites.includes(ghat.destId) ? "✓ Added in Trail" : "+ Add to My Trail";
    };
  } else {
    // Jin ghats ka card upar Explore mein nahi hai, unke liye seedha WhatsApp enquiry button
    addBtn.style.display = "inline-flex";
    addBtn.textContent = "Ask on WhatsApp ↗";
    addBtn.onclick = () => {
      const msg = `Namaste Unseen Kashi! Mujhe Ghat #${stepNum} (${ghat.name}) aur aas-paas ke ghats ke baare mein jaankari chahiye.`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    };
  }

  document.getElementById("modalMapLink").href =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ghat.name + ", Varanasi")}`;

  modal.classList.add("open");
}

function openGhatListModal() {
  const modal = document.getElementById("ghatListModal");
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const search = document.getElementById("ghatSearchInput");
  if (search) { search.value = ""; renderGhatTimeline(); }
}

function closeGhatListModal() {
  const modal = document.getElementById("ghatListModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function closeGhatDetailModal() {
  document.getElementById("ghatModal")?.classList.remove("open");
}

document.getElementById("openGhatListBtn")?.addEventListener("click", openGhatListModal);
document.getElementById("closeGhatListModal")?.addEventListener("click", closeGhatListModal);

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const detail = document.getElementById("ghatModal");
  if (detail?.classList.contains("open")) closeGhatDetailModal();
  else closeGhatListModal();
});

document.addEventListener("click", (e) => {
  if (e.target.id === "ghatListModal") closeGhatListModal();
  const stepCard = e.target.closest("[data-ghat-index]");
  if (stepCard) {
    openGhatModal(Number(stepCard.dataset.ghatIndex));
  }
  if (e.target.id === "closeGhatModal" || e.target.id === "ghatModal") {
    document.getElementById("ghatModal")?.classList.remove("open");
  }
});


// ==========================================
// INITIALIZATION
// ==========================================

function initializeWebsite() {
  document.getElementById("year").textContent = new Date().getFullYear();

  renderDestinations();
  renderGhatTimeline(); 
  renderFood();
  renderMapList();
  renderFavourites();
  updateLanguage();
}

initializeWebsite();
