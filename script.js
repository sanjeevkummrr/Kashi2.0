"use strict";

// Single source for the WhatsApp number: country code 91 + 10-digit Indian number.
const WHATSAPP_NUMBER = "919169203351";

// Google Sheet review storage.
// Paste your Apps Script web app URL (it ends with /exec) between the quotes.
// Setup steps are in google-apps-script.gs. Leave it empty "" to save reviews on this device only.
const REVIEWS_SHEET_URL = "https://script.google.com/macros/s/AKfycbzLHdLdNt3oXHD8Bm1zVV2b-kAER0xEeb6Lb0JkqQHoMaTU2apgow5naZ5IZGU7SoPkcg/exec";
const REVIEW_POLL_DELAY = 1500;
const REVIEW_POLL_TRIES = 5;

function getWhatsAppLink(message) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}

function getWhatsAppShareLink(message) {
  return "https://wa.me/?text=" + encodeURIComponent(message);
}

function initWhatsAppLinks() {
  document.querySelectorAll("[data-wa-msg]").forEach(link => {
    link.href = getWhatsAppLink(link.dataset.waMsg);
    link.target = "_blank";
    link.rel = "noopener";
  });
}

// ==========================================
// ALL DESTINATIONS (ENGLISH + HINDI)
// ==========================================

const destinations = [
  { id: 1, name: "Mrityunjay Mahadev Mandir", nameHi: "मृत्युंजय महादेव मंदिर", category: "Temple", description: "Dedicated to Lord Shiva as the conqueror of death. Houses an ancient sacred well (Koop) believed to possess healing properties.", descHi: "मृत्यु पर विजय पाने वाले भगवान शिव को समर्पित। यहाँ एक प्राचीन पवित्र कूप है जिसके जल को रोगनाशक माना जाता है।", time: "5:00 AM – 11:00 PM", image: "images/thumbs/place-1.webp", map: "Mrityunjay Mahadev Mandir, Daranagar, Varanasi" },
  { id: 2, name: "Kardameshwar Mahadev Mandir", nameHi: "कर्दमेश्वर महादेव मंदिर", category: "Temple", description: "One of the oldest surviving 12th-century stone temples in Varanasi and the first major halt of the sacred Panchakroshi Yatra.", descHi: "वाराणसी के सबसे प्राचीन 12वीं सदी के पाषाण मंदिरों में से एक और पवित्र पंचक्रोशी यात्रा का पहला प्रमुख पड़ाव।", time: "5:30 AM – 9:30 PM", image: "images/thumbs/place-2.webp", map: "Kardameshwar Mahadev Mandir, Kandwa, Varanasi" },
  { id: 3, name: "Tilbhandeshwar Mahadev Mandir", nameHi: "तिलभांडेश्वर महादेव मंदिर", category: "Temple", description: "An ancient, serene Shiva temple where local tradition holds that the Shivling grows by the size of one sesame seed every year.", descHi: "एक प्राचीन शांत शिव मंदिर, जहाँ मान्यता है कि शिवलिंग हर साल एक तिल के आकार के बराबर बढ़ता है।", time: "5:00 AM – 10:00 PM", image: "images/thumbs/place-3.webp", map: "Tilbhandeshwar Mahadev Mandir, Bhelupur, Varanasi" },
  { id: 4, name: "Ratneshwar Mahadev Mandir", nameHi: "रत्नेश्वर महादेव मंदिर", category: "Temple", description: "Famous for leaning at a 9-degree angle right on the riverbank, partially submerged for much of the year.", descHi: "गंगा तट पर 9 डिग्री के कोण पर झुके होने के लिए विश्व प्रसिद्ध, जो वर्ष के अधिकांश समय आंशिक रूप से जलमग्न रहता है।", time: "Viewable all day from Ghat", image: "images/thumbs/place-4.webp", map: "Ratneshwar Mahadev Mandir, Manikarnika Ghat, Varanasi" },
  { id: 5, name: "Chintamani Ganesh Mandir", nameHi: "चिंतामणि गणेश मंदिर", category: "Temple", description: "One of Kashi's oldest Ganesh shrines, historically associated with poet-saint Goswami Tulsidas.", descHi: "काशी के सबसे प्राचीन गणेश मंदिरों में से एक, जो ऐतिहासिक रूप से गोस्वामी तुलसीदास से जुड़ा है।", time: "5:30 AM – 10:00 PM", image: "images/thumbs/place-5.webp", map: "Chintamani Ganesh Mandir, Sonarpura, Varanasi" },
  { id: 6, name: "Nepali Temple (Kathwala Mandir)", nameHi: "नेपाली मंदिर (काठवाला मंदिर)", category: "Temple", description: "A 19th-century Kathmandu pagoda-style Shiva temple built from carved Himalayan wood and terracotta overlooking the Ganga.", descHi: "19वीं सदी में हिमालयी लकड़ी और टेराकोटा से बना काठमांडू पैगोडा शैली का भव्य शिव मंदिर।", time: "6:00 AM – 8:00 PM", image: "images/thumbs/place-6.webp", map: "Nepali Temple, Lalita Ghat, Varanasi" },
  { id: 7, name: "Swarved Mahamandir Dham", nameHi: "स्वर्वेद महामंदिर धाम", category: "Temple", description: "The world's largest meditation center—a 7-storey Makrana marble marvel crowned with a 125-petal lotus dome.", descHi: "विश्व का सबसे बड़ा ध्यान केंद्र—मकराना संगमरमर से बना 7 मंजिला अद्भुत मंदिर जिसमें 125 पंखुड़ियों वाला कमल गुंबद है।", time: "6:00 AM – 8:00 PM", image: "images/thumbs/place-7.webp", map: "Swarved Mahamandir Dham, Umaraha, Varanasi" },
  { id: 8, name: "Adi Keshav Mandir (Varuna-Ganga Sangam)", nameHi: "आदि केशव मंदिर (वरुणा-गंगा संगम)", category: "Temple", description: "Considered the oldest Vishnu shrine in Kashi, located peacefully right where the Varuna river meets the Ganges.", descHi: "काशी का सबसे प्राचीन विष्णु मंदिर, जो वरुणा और गंगा नदी के शांत संगम पर स्थित है।", time: "6:00 AM – 8:00 PM", image: "images/thumbs/place-8.webp", map: "Adi Keshav Mandir, Rajghat, Varanasi" },
  { id: 9, name: "Shooltankeshwar Mahadev Mandir", nameHi: "शूलटंकेश्वर महादेव मंदिर", category: "Temple", description: "A serene, historic Shiva temple right on a quiet rural bend of the Ganges where Lord Shiva rested before entering Kashi.", descHi: "गंगा के शांत तट पर स्थित ऐतिहासिक शिव मंदिर, जहाँ काशी प्रवेश से पूर्व भगवान शिव ने विश्राम किया था।", time: "5:30 AM – 8:30 PM", image: "images/thumbs/place-9.webp", map: "Shooltankeshwar Mahadev Mandir, Madhopur, Varanasi" },
  { id: 10, name: "Dashashwamedh Ghat", nameHi: "दशाश्वमेध घाट", category: "Ghat", description: "The main and oldest ghat of Kashi, famous worldwide for its grand evening Ganga Aarti performed by priests.", descHi: "काशी का सबसे प्रमुख और प्राचीन घाट, जो अपनी भव्य संध्या गंगा आरती के लिए विश्वभर में प्रसिद्ध है।", time: "Evening Aarti: 6:00 PM / 7:00 PM", image: "images/thumbs/place-10.webp", map: "Dashashwamedh Ghat, Varanasi" },
  { id: 11, name: "Assi Ghat (Subah-e-Banaras)", nameHi: "अस्सी घाट (सुबह-ए-बनारस)", category: "Ghat", description: "Where the Assi river meets the Ganga. Famous for 'Subah-e-Banaras'—a soulful sunrise ritual with Vedic chants, music, and yoga.", descHi: "जहाँ अस्सी नदी गंगा से मिलती है। वैदिक मंत्रोच्चार, शास्त्रीय संगीत और योग के साथ 'सुबह-ए-बनारस' के लिए प्रसिद्ध।", time: "Morning: 5:00 AM • Evening: 6:30 PM", image: "images/thumbs/place-11.webp", map: "Assi Ghat, Varanasi" },
  { id: 12, name: "Namo Ghat (Khidkiya Ghat)", nameHi: "नमो घाट (खिड़किया घाट)", category: "Ghat", description: "Varanasi's modern riverfront marvel famous for its giant 'Namaste' sculptures, wide promenade, and food court.", descHi: "वाराणसी का आधुनिक घाट जो अपनी विशाल 'नमस्ते' प्रतिमाओं, चौड़े पाथवे और ओपन एयर फूड कोर्ट के लिए प्रसिद्ध है।", time: "5:30 AM – 9:30 PM", image: "images/thumbs/place-12.webp", map: "Namo Ghat, Varanasi" },
  { id: 13, name: "Rajghat", nameHi: "राजघाट", category: "Ghat", description: "The historic northern gateway of Kashi, offering wide peaceful steps and panoramic views of Malviya Bridge.", descHi: "काशी का ऐतिहासिक उत्तरी प्रवेश द्वार, जहाँ से प्रतिष्ठित मालवीय ब्रिज और गंगा का सुंदर दृश्य दिखता है।", time: "Morning or Sunset", image: "images/thumbs/place-13.webp", map: "Rajghat, Varanasi" },
  { id: 14, name: "Tulsi Ghat", nameHi: "तुलसी घाट", category: "Ghat", description: "Named after poet-saint Tulsidas who lived and wrote parts of the Ramcharitmanas here.", descHi: "संत कवि गोस्वामी तुलसीदास के नाम पर स्थित शांत घाट, जहाँ उन्होंने रामचरितमानस के अंश लिखे थे।", time: "Sunrise: 5:30 AM – 7:30 AM", image: "images/thumbs/place-14.webp", map: "Tulsi Ghat, Varanasi" },
  { id: 15, name: "Scindia Ghat", nameHi: "सिंधिया घाट", category: "Ghat", description: "Known for its dramatic half-submerged Shiva temple and towering stone architecture along a quiet stretch of the river.", descHi: "गंगा में आंशिक रूप से डूबे शिव मंदिर और भव्य पाषाण वास्तुकला के लिए जाना जाने वाला शांत घाट।", time: "Morning or Sunset", image: "images/thumbs/place-15.webp", map: "Scindia Ghat, Varanasi" },
  { id: 16, name: "Jain Ghat & Nishadraj Ghat", nameHi: "जैन घाट और निषादराज घाट", category: "Ghat", description: "Birthplace of the 7th Jain Tirthankara Suparshvanatha, featuring striking temple spires rising above quiet steps.", descHi: "7वें जैन तीर्थंकर सुपार्श्वनाथ की जन्मस्थली, जहाँ शांत सीढ़ियों के ऊपर सफेद-लाल मंदिर के शिखर सुशोभित हैं।", time: "Early Morning / Afternoon", image: "images/thumbs/place-16.webp", map: "Jain Ghat, Varanasi" },
  { id: 17, name: "The Reti (Eastern Sandbanks)", nameHi: "रेती (गंगा का पूर्वी तट)", category: "Ghat", description: "The vast silver sandbank across the river offering an uninterrupted panoramic view of Kashi's ancient skyline.", descHi: "गंगा के उस पार फैला विशाल रेतीला तट, जहाँ से काशी के प्राचीन घाटों और सूर्योदय का अद्भुत दृश्य दिखता है।", time: "Sunrise: 5:30 AM – 7:30 AM", image: "images/thumbs/place-17.webp", map: "Ganga Sandbanks, Opposite Assi Ghat, Varanasi" },
  { id: 18, name: "Sarnath (Dhamek Stupa)", nameHi: "सारनाथ (धमेख स्तूप)", category: "Heritage", description: "The sacred deer park where Gautama Buddha delivered his first sermon. Features Dhamek Stupa, Ashokan Pillar ruins, and museum.", descHi: "पवित्र स्थान जहाँ भगवान बुद्ध ने अपना पहला उपदेश दिया था। यहाँ धमेख स्तूप, अशोक स्तंभ और संग्रहालय स्थित हैं।", time: "8:00 AM – 5:30 PM", image: "images/thumbs/place-18.webp", map: "Sarnath, Varanasi" },
  { id: 19, name: "Lolark Kund (Ancient Stepwell)", nameHi: "लोलार्क कुंड (प्राचीन बावड़ी)", category: "Heritage", description: "A deep, monumental stone stepwell mentioned in the Mahabharata, hidden inside quiet residential lanes.", descHi: "महाभारत में वर्णित एक गहरा और विशाल प्राचीन पाषाण कुंड, जो शांत गलियों के बीच स्थित है।", time: "6:30 AM – 9:00 AM", image: "images/thumbs/place-19.webp", map: "Lolark Kund, Bhadaini, Varanasi" },
  { id: 20, name: "Rajghat Plateau & Malviya Bridge", nameHi: "राजघाट टीला और मालवीय ब्रिज", category: "Heritage", description: "Home to the 2,500-year-old archaeological site of ancient Kashi and the historic 1887 double-decker bridge.", descHi: "2,500 वर्ष पुरानी प्राचीन काशी का पुरातात्विक स्थल और 1887 में बना ऐतिहासिक डबल-डेकर मालवीय ब्रिज।", time: "Morning or Afternoon", image: "images/thumbs/place-20.webp", map: "Rajghat Plateau, Varanasi" },
  { id: 21, name: "Madanpura & Lallapura Silk Lanes", nameHi: "मदनपुरा और लल्लापुरा की सिल्क गलियाँ", category: "Heritage", description: "Historic weaving quarters where master karigars craft authentic Banarasi zari brocade on traditional wooden looms.", descHi: "ऐतिहासिक बुनकर मोहल्ले जहाँ पारंपरिक हथकरघों पर असली बनारसी ज़री और सिल्क की साड़ियाँ बुनी जाती हैं।", time: "10:30 AM – 1:30 PM", image: "images/thumbs/place-21.webp", map: "Madanpura, Varanasi" },
  { id: 22, name: "Man Mandir Rooftop Observatory", nameHi: "मान मंदिर वेधशाला", category: "Heritage", description: "A 17th-century palace rooftop housing giant masonry astronomical sundials built by Maharaja Jai Singh II.", descHi: "17वीं सदी के महल की छत पर महाराजा जय सिंह द्वितीय द्वारा निर्मित विशाल खगोलीय वेधशाला।", time: "8:30 AM – 5:00 PM", image: "images/thumbs/place-22.webp", map: "Man Mandir Observatory, Varanasi" },
  { id: 23, name: "Kabir Math (Kabir Chaura)", nameHi: "कबीर मठ (कबीर चौरा)", category: "Heritage", description: "The peaceful monastery and former residence of 15th-century mystic poet Kabir, surrounded by heritage music lanes.", descHi: "15वीं सदी के महान संत कवि कबीर का शांत मठ और निवास स्थान, जो शास्त्रीय संगीत की गलियों से घिरा है।", time: "9:00 AM – 12:00 PM", image: "images/thumbs/place-23.webp", map: "Kabir Math, Kabir Chaura, Varanasi" },
  { id: 24, name: "Bharat Kala Bhavan Museum (BHU)", nameHi: "भारत कला भवन संग्रहालय (बीएचयू)", category: "Heritage", description: "An extraordinary university museum housing rare paintings, ancient Kashi sculptures, royal textiles, and manuscripts.", descHi: "बीएचयू परिसर में स्थित अद्भुत संग्रहालय जहाँ दुर्लभ चित्र, प्राचीन मूर्तियाँ, शाही वस्त्र और पांडुलिपियाँ संरक्षित हैं।", time: "10:30 AM – 4:30 PM", image: "images/thumbs/place-24.webp", map: "Bharat Kala Bhavan, BHU, Varanasi" },
  { id: 25, name: "Chunar Fort & Durga Khoh", nameHi: "चुनार किला और दुर्गा खोह", category: "Heritage", description: "A dramatic sandstone hilltop fort perched above a sharp bend of the Ganges, paired with an ancient rock-cut Durga shrine.", descHi: "गंगा के मोड़ पर ऊँची पहाड़ी पर स्थित ऐतिहासिक चुनार किला और पास ही प्राचीन दुर्गा खोह मंदिर।", time: "8:00 AM – 5:30 PM", image: "images/thumbs/place-25.webp", map: "Chunar Fort, Mirzapur" },
  { id: 26, name: "Ram Bhandar (Kachori Sabzi & Jalebi)", nameHi: "राम भंडार (कचौड़ी सब्ज़ी और जलेबी)", category: "Food", description: "One of Varanasi's oldest breakfast shops, famous for crisp khasta kachoris with spicy aloo sabzi and hot desi ghee jalebis.", descHi: "वाराणसी की सबसे पुरानी मशहूर दुकान—खस्ता कचौड़ी, मसालेदार आलू सब्ज़ी और गरमा-गरम देसी घी की जलेबी के लिए प्रसिद्ध।", time: "7:00 AM – 11:30 AM", image: "images/thumbs/place-26.webp", map: "Ram Bhandar, Thatheri Bazar, Varanasi" },
  { id: 27, name: "Kashi Chat Bhandar (Tamatar Chaat)", nameHi: "काशी चाट भंडार (टमाटर चाट)", category: "Food", description: "Iconic for Varanasi's signature Tamatar Chaat—tangy mashed tomatoes tempered with spices served hot in a clay kulhad.", descHi: "बनारस की पहचान टमाटर चाट के लिए प्रसिद्ध—मिट्टी के कुल्हड़ में गरमा-गरम चटपटी और स्वादिष्ट चाट।", time: "4:00 PM – 10:00 PM", image: "images/thumbs/place-27.webp", map: "Kashi Chat Bhandar, Godowlia, Varanasi" },
  { id: 28, name: "Blue Lassi Shop", nameHi: "ब्लू लस्सी शॉप", category: "Food", description: "A 90-year-old family-run shop serving thick hand-churned kulhad lassi topped with rabri and dry fruits.", descHi: "90 साल पुरानी पारंपरिक दुकान जो रबड़ी और सूखे मेवों से सजी गाढ़ी कुल्हड़ लस्सी के लिए मशहूर है।", time: "8:00 AM – 9:30 PM", image: "images/thumbs/place-28.webp", map: "Blue Lassi Shop, Kachori Gali, Varanasi" },
  { id: 29, name: "Pehelwan Lassi & Chachi Ki Kachori", nameHi: "पहलवान लस्सी और चाची की कचौड़ी", category: "Food", description: "Two iconic stops right across from each other at Lanka—famous for thick malai lassi and crispy morning kachori-sabzi.", descHi: "लंका (बीएचयू गेट के बाहर) पर आमने-सामने स्थित दो मशहूर ठिकाने—गाढ़ी मलाई लस्सी और कुरकुरी कचौड़ी के लिए प्रसिद्ध।", time: "7:30 AM – 10:00 PM", image: "images/thumbs/place-29.webp", map: "Pehelwan Lassi, Lanka, Varanasi" },
  { id: 30, name: "Seasonal Malaiyo & Launglata", nameHi: "मौसमी मलइयो और लौंगलता (चौक)", category: "Food", description: "Airy, saffron-and-cardamom milk froth prepared under winter morning dew, garnished with pistachios.", descHi: "सर्दियों की ओस में तैयार होने वाली केसर-इलायची युक्त हल्की, मखमली मलइयो और स्वादिष्ट लौंगलता।", time: "6:30 AM – 9:30 AM (Nov – Feb)", image: "images/thumbs/place-30.webp", map: "Thatheri Bazar, Chowk, Varanasi" },
  { id: 31, name: "Baati Chokha & Banarasi Paan", nameHi: "बाटी चोखा और बनारसी मीठा पान", category: "Food", description: "Rustic Purvanchali flavors—roasted wheat baati dipped in desi ghee with smoky chokha, followed by authentic Banarasi paan.", descHi: "देसी घी में डूबी बाटी, भुने बैंगन-आलू का चोखा और उसके बाद असली बनारसी मीठे पान का स्वाद।", time: "12:00 PM – 10:30 PM", image: "images/thumbs/place-31.webp", map: "Baati Chokha, Teliyabagh, Varanasi" },
  { id: 32, name: "Shri Kashi Vishwanath Temple", nameHi: "श्री काशी विश्वनाथ मंदिर", category: "Temple", description: "One of the twelve sacred Jyotirlingas of Lord Shiva, standing at the spiritual heart of Varanasi beside the grand Corridor.", descHi: "भगवान शिव के बारह ज्योतिर्लिंगों में से एक, काशी की आध्यात्मिक आत्मा और भव्य काशी विश्वनाथ कॉरिडोर का केंद्र।", time: "3:00 AM – 11:00 PM", image: "images/thumbs/place-32.webp", map: "Shri Kashi Vishwanath Temple, Varanasi" },
  { id: 33, name: "Shri Kaal Bhairav Temple", nameHi: "श्री काल भैरव मंदिर", category: "Temple", description: "Revered as the 'Kotwal of Kashi' (guardian deity of the city). Devotees traditionally seek his blessings upon arriving.", descHi: "'काशी के कोतवाल' के रूप में पूजे जाने वाले नगर रक्षक देवता, जिनके दर्शन के बिना काशी यात्रा अधूरी मानी जाती है।", time: "5:00 AM – 1:30 PM & 4:30 PM – 9:30 PM", image: "images/thumbs/place-33.webp", map: "Shri Kaal Bhairav Temple, Varanasi" },
  { id: 34, name: "Shri Sankat Mochan Hanuman Temple", nameHi: "श्री संकट मोचन हनुमान मंदिर", category: "Temple", description: "Founded by poet-saint Goswami Tulsidas along the Assi stream, dedicated to Lord Hanuman as the reliever of troubles.", descHi: "गोस्वामी तुलसीदास द्वारा स्थापित प्रसिद्ध हनुमान मंदिर, जो भक्तों के सभी संकट हरने के लिए जाना जाता है।", time: "5:00 AM – 10:00 PM", image: "images/thumbs/place-34.webp", map: "Sankat Mochan Temple, Varanasi" },
  { id: 35, name: "Shri Durga Temple (Durga Kund)", nameHi: "श्री दुर्गा मंदिर (दुर्गा कुंड)", category: "Temple", description: "An iconic 18th-century red-ochre Nagara-style temple built by Rani Bhavani beside a historic stone water tank.", descHi: "18वीं सदी में रानी भवानी द्वारा निर्मित लाल रंग का भव्य नागर शैली का मंदिर, जो ऐतिहासिक दुर्गा कुंड के किनारे स्थित है।", time: "5:00 AM – 11:00 PM", image: "images/thumbs/place-35.webp", map: "Durga Kund Mandir, Varanasi" },
  { id: 36, name: "Vishwanath Temple, BHU (New VT)", nameHi: "विश्वनाथ मंदिर, बीएचयू (नया वीटी)", category: "Temple", description: "A towering white marble Shiva temple inside the BHU campus, featuring one of India's tallest temple shikhars.", descHi: "बीएचयू परिसर के भीतर सफेद संगमरमर से बना भव्य शिव मंदिर, जिसका शिखर भारत के सबसे ऊँचे शिखरों में से एक है।", time: "4:00 AM – 7:00 PM", image: "images/thumbs/place-36.webp", map: "Shri Vishwanath Mandir, BHU, Varanasi" },
  { id: 37, name: "Gurudham Temple", nameHi: "गुरुधाम मंदिर", category: "Temple", description: "An extraordinary 19th-century octagonal stone temple built in 1814 by Maharaja Jai Narayan Ghoshal.", descHi: "1814 में महाराजा जय नारायण घोषाल द्वारा निर्मित अद्वितीय अष्टकोणीय पाषाण मंदिर।", time: "6:00 AM – 8:00 PM", image: "images/thumbs/place-37.webp", map: "Gurudham Temple, Varanasi" },
  { id: 38, name: "Vishalakshi Devi Temple", nameHi: "विशालाक्षी देवी मंदिर", category: "Temple", description: "One of the revered 51 Shakti Peethas, located near Meer Ghat and built in striking South Indian architectural style.", descHi: "51 शक्तिपीठों में से एक, मीर घाट के पास दक्षिण भारतीय वास्तुकला शैली में निर्मित पवित्र देवी मंदिर।", time: "4:30 AM – 11:00 AM & 5:00 PM – 10:00 PM", image: "images/thumbs/place-38.webp", map: "Vishalakshi Mata Temple, Varanasi" },
  { id: 39, name: "Baba Kinaram Ashram (Krim Kund)", nameHi: "बाबा कीनाराम आश्रम (क्रीं कुंड)", category: "Temple", description: "The historic spiritual headquarters of the Aghor tradition in Ravindrapuri, featuring the sacred Krim Kund.", descHi: "रवींद्रपुरी में स्थित अघोर परंपरा का प्रमुख आध्यात्मिक केंद्र और पवित्र क्रीं कुंड।", time: "6:00 AM – 8:00 PM", image: "images/thumbs/place-39.webp", map: "Baba Kinaram Sthal, Varanasi" },
  { id: 40, name: "Tulsi Manas Temple", nameHi: "तुलसी मानस मंदिर", category: "Temple", description: "A white marble temple dedicated to Lord Rama with verses from the Ramcharitmanas engraved across its interior walls.", descHi: "भगवान राम को समर्पित सफेद संगमरमर का मंदिर जिसकी दीवारों पर संपूर्ण रामचरितमानस की चौपाइयाँ उत्कीर्ण हैं।", time: "5:30 AM – 12:00 PM & 3:30 PM – 9:00 PM", image: "images/thumbs/place-40.webp", map: "Tulsi Manas Mandir, Varanasi" },
  { id: 41, name: "Shri Guru Ravidas Janm Sthan Mandir", nameHi: "श्री गुरु रविदास जन्म स्थान मंदिर", category: "Temple", description: "A grand, peaceful temple complex in Seer Goverdhanpur marking the birthplace of 15th-century Bhakti saint Guru Ravidas.", descHi: "सीर गोवर्धनपुर में स्थित 15वीं सदी के महान भक्ति संत गुरु रविदास की जन्मस्थली का भव्य और शांत मंदिर।", time: "6:00 AM – 9:00 PM", image: "images/thumbs/place-41.webp", map: "Guru Ravidas Mandir, Seer Goverdhanpur, Varanasi" },
  { id: 42, name: "Batuk Bhairav Temple", nameHi: "बटुक भैरव मंदिर", category: "Temple", description: "A revered ancient shrine in Kamachha dedicated to the youthful form of Lord Bhairav.", descHi: "कमाच्छा में स्थित भगवान भैरव के बाल रूप को समर्पित अत्यंत प्राचीन और सिद्ध मंदिर।", time: "5:00 AM – 1:30 PM & 4:30 PM – 9:30 PM", image: "images/thumbs/place-42.webp", map: "Batuk Bhairav Mandir, Kamachha, Varanasi" },
  { id: 43, name: "Laat Bhairav Temple", nameHi: "लाट भैरव मंदिर", category: "Temple", description: "An ancient Bhairav shrine near Kashi Station centered around a historic stone pillar (Laat).", descHi: "काशी स्टेशन के पास ऐतिहासिक पाषाण स्तंभ (लाट) के चारों ओर स्थित प्राचीन भैरव मंदिर।", time: "6:00 AM – 8:30 PM", image: "images/thumbs/place-43.webp", map: "Laat Bhairav Mandir, Varanasi" },
  { id: 44, name: "Annapurna Bhavani Temple", nameHi: "अन्नपूर्णा भवानी मंदिर", category: "Temple", description: "Located right beside Kashi Vishwanath, dedicated to Goddess Annapurna—the divine provider of food and nourishment.", descHi: "काशी विश्वनाथ के ठीक पास स्थित अन्न और समृद्धि की अधिष्ठात्री माता अन्नपूर्णा का पावन मंदिर।", time: "4:00 AM – 11:30 AM & 7:00 PM – 11:00 PM", image: "images/thumbs/place-44.webp", map: "Annapurna Mandir, Vishwanath Gali, Varanasi" },
  { id: 45, name: "Bharat Mata Temple", nameHi: "भारत माता मंदिर", category: "Heritage", description: "Inaugurated by Mahatma Gandhi in 1936, this unique temple houses a detailed relief map of undivided India carved in marble.", descHi: "1936 में महात्मा गांधी द्वारा उद्घाटित अनोखा मंदिर, जहाँ संगमरमर से बना अखंड भारत का उभरा हुआ मानचित्र स्थित है।", time: "9:30 AM – 8:00 PM", image: "images/thumbs/place-45.webp", map: "Bharat Mata Mandir, Varanasi" },
  { id: 46, name: "Sumera Devi Temple", nameHi: "सुमेरा देवी मंदिर", category: "Temple", description: "An ancient, serene Shakti temple on the Ramnagar side surrounded by rural calm and traditional stonework.", descHi: "रामनगर क्षेत्र में शांत ग्रामीण वातावरण के बीच स्थित प्राचीन और कलात्मक पाषाण शक्ति मंदिर।", time: "6:00 AM – 8:00 PM", image: "images/thumbs/place-46.webp", map: "Sumeru Devi Temple, Ramnagar, Varanasi" },
  { id: 47, name: "Trilochan Mahadev Temple", nameHi: "त्रिलोचन महादेव मंदिर", category: "Temple", description: "One of Kashi's oldest Shiva shrines above Trilochan Ghat, worshipped as the three-eyed form of Lord Shiva.", descHi: "त्रिलोचन घाट के ऊपर स्थित काशी के सबसे प्राचीन शिव मंदिरों में से एक, जहाँ त्रिनेत्र शिव की पूजा होती है।", time: "5:30 AM – 9:30 PM", image: "images/thumbs/place-47.webp", map: "Trilochan Mahadev Temple, Varanasi" },
  { id: 48, name: "Sankatha Devi Temple", nameHi: "संकठा देवी मंदिर", category: "Temple", description: "A historic riverside temple above Sankatha Ghat dedicated to Goddess Sankatha, remover of obstacles.", descHi: "संकठा घाट के ऊपर स्थित ऐतिहासिक मंदिर, जहाँ कष्ट और बाधाओं को दूर करने वाली माता संकठा विराजमान हैं।", time: "5:00 AM – 10:00 PM", image: "images/thumbs/place-48.webp", map: "Sankatha Mata Mandir, Varanasi" },
  { id: 49, name: "Panchakroshi Temple", nameHi: "पंचक्रोशी मंदिर", category: "Temple", description: "Located near Chowk, featuring reliefs of all key temples along the sacred Panchakroshi Yatra.", descHi: "चौक के पास स्थित अनोखा मंदिर जिसमें पवित्र पंचक्रोशी यात्रा के सभी प्रमुख मंदिरों की प्रतिकृतियाँ हैं।", time: "6:00 AM – 9:00 PM", image: "images/thumbs/place-49.webp", map: "Panchakroshi Temple, Chowk, Varanasi" },
  { id: 50, name: "Kirittivasheshvara Temple", nameHi: "कृत्तिवासेश्वर महादेव मंदिर", category: "Temple", description: "A revered ancient Shiva shrine in Daranagar mentioned in the Kashi Khanda.", descHi: "दारानगर में स्थित काशी खंड में वर्णित एक अत्यंत पूजनीय प्राचीन शिव मंदिर।", time: "6:00 AM – 9:00 PM", image: "images/thumbs/place-50.webp", map: "Krittivaseshwar Mahadev Mandir, Daranagar, Varanasi" },
  { id: 51, name: "Gauri Kedareshwar Temple", nameHi: "गौरी केदारेश्वर मंदिर", category: "Temple", description: "One of Kashi's most sacred Shiva temples sitting right above Kedar Ghat with red-and-white stripes.", descHi: "केदार घाट के ऊपर लाल-सफेद धारियों वाला अत्यंत पावन और प्राचीन शिव मंदिर।", time: "4:00 AM – 11:00 PM", image: "images/thumbs/place-51.webp", map: "Kedareshwar Mahadev Mandir, Kedar Ghat, Varanasi" },
  { id: 52, name: "Vyasa Kashi Temple", nameHi: "व्यास काशी मंदिर", category: "Temple", description: "Located inside Ramnagar Fort, associated with Sage Ved Vyasa establishing his own Kashi on the eastern bank.", descHi: "रामनगर किले के भीतर स्थित मंदिर, जो महर्षि वेद व्यास द्वारा पूर्वी तट पर काशी स्थापना की कथा से जुड़ा है।", time: "6:00 AM – 8:00 PM", image: "images/thumbs/place-52.webp", map: "Vyas Kashi Temple, Ramnagar Fort, Varanasi" },
  { id: 53, name: "Markandey Mahadev Temple", nameHi: "मार्कंडेय महादेव मंदिर", category: "Temple", description: "An ancient Shiva temple at Kaithi where the Gomti meets the Ganga, linked to Sage Markandeya.", descHi: "कैथी में गोमती और गंगा के संगम पर स्थित प्राचीन शिव मंदिर, जो ऋषि मार्कंडेय की कथा से जुड़ा है।", time: "5:00 AM – 9:00 PM", image: "images/thumbs/place-53.webp", map: "Markandey Mahadev Mandir, Kaithi, Varanasi" },
  { id: 54, name: "Bindu Madhav Temple", nameHi: "बिंदु माधव मंदिर", category: "Temple", description: "One of the five most sacred Vishnu shrines in Kashi, perched quietly above Panchaganga Ghat.", descHi: "पंचगंगा घाट के ऊपर स्थित काशी के पाँच सबसे पवित्र विष्णु मंदिरों में से एक।", time: "6:00 AM – 8:30 PM", image: "images/thumbs/place-54.webp", map: "Bindu Madhav Temple, Panchaganga Ghat, Varanasi" },
  { id: 55, name: "Beni Madhav Temple", nameHi: "बेनी माधव मंदिर", category: "Temple", description: "Part of the sacred Panchaganga Vishnu heritage above Venimadhav Ghat, offering tranquil glimpses of old Banaras.", descHi: "वेणीमाधव घाट के ऊपर स्थित शांत प्राचीन विष्णु मंदिर, जहाँ से पुराने बनारस की झलक मिलती है।", time: "6:00 AM – 8:00 PM", image: "images/thumbs/place-55.webp", map: "Veni Madhav Temple, Panchaganga Ghat, Varanasi" },
  { id: 56, name: "Dehli Vinayak Temple", nameHi: "देहली विनायक मंदिर", category: "Temple", description: "A key guardian Ganesh temple along the Panchakroshi pilgrimage route on the western outskirts.", descHi: "वाराणसी के पश्चिमी छोर पर पंचक्रोशी यात्रा मार्ग का प्रमुख रक्षक गणेश मंदिर।", time: "6:00 AM – 8:30 PM", image: "images/thumbs/place-56.webp", map: "Dehli Vinayak Temple, Varanasi" },
  { id: 57, name: "Dhundiraj Ganesh Temple", nameHi: "ढुंढिराज गणेश मंदिर", category: "Temple", description: "An ancient Ganesh shrine tucked near Kashi Vishwanath, traditionally visited before entering the main temple.", descHi: "काशी विश्वनाथ के पास स्थित प्राचीन गणेश मंदिर, जहाँ मुख्य मंदिर में प्रवेश से पहले दर्शन की परंपरा है।", time: "5:00 AM – 10:00 PM", image: "images/thumbs/place-57.webp", map: "Dhundiraj Ganesh Mandir, Varanasi" },
  { id: 58, name: "Shitala Mata Mandir", nameHi: "शीतला माता मंदिर", category: "Temple", description: "A historic riverside temple beside Dashashwamedh Ghat dedicated to Goddess Shitala.", descHi: "दशाश्वमेध घाट के बगल में स्थित ऐतिहासिक माता शीतला मंदिर, जहाँ स्थानीय लोग और नवविवाहित जोड़े आते हैं।", time: "5:00 AM – 10:00 PM", image: "images/thumbs/place-58.webp", map: "Sheetla Mata Mandir, Dashashwamedh Ghat, Varanasi" },
  { id: 59, name: "Lakshmi Kund", nameHi: "लक्ष्मी कुंड", category: "Heritage", description: "An ancient sacred water tank and Mahalakshmi temple complex in Luxa, famous for the 16-day Sorahiya Mela.", descHi: "लक्सा में स्थित प्राचीन पवित्र कुंड और महालक्ष्मी मंदिर, जो 16 दिवसीय सोरहिया मेले के लिए प्रसिद्ध है।", time: "6:00 AM – 9:00 PM", image: "images/thumbs/place-59.webp", map: "Lakshmi Kund, Luxa, Varanasi" },
  { id: 60, name: "Chaukhandi Stupa", nameHi: "चौखंडी स्तूप", category: "Heritage", description: "A terraced Gupta-period Buddhist stupa topped with a Mughal octagonal tower in Sarnath.", descHi: "सारनाथ में गुप्तकालीन बौद्ध स्तूप, जिसके शीर्ष पर मुगलकालीन अष्टकोणीय मीनार बनी है।", time: "6:00 AM – 6:00 PM", image: "images/thumbs/place-60.webp", map: "Chaukhandi Stupa, Sarnath, Varanasi" },
  { id: 61, name: "Sarnath Jain Temple", nameHi: "सारनाथ जैन मंदिर", category: "Temple", description: "A serene Digambara Jain temple beside Dhamek Stupa marking the birthplace of 11th Tirthankara Shreyansanatha.", descHi: "धमेख स्तूप के पास स्थित शांत दिगंबर जैन मंदिर, जो 11वें जैन तीर्थंकर श्रेयांसनाथ की जन्मस्थली है।", time: "6:00 AM – 7:00 PM", image: "images/thumbs/place-61.webp", map: "Digambar Jain Temple, Sarnath, Varanasi" },
  { id: 62, name: "Chandrawati Jain Temple", nameHi: "चंद्रावती जैन मंदिर", category: "Temple", description: "A tranquil riverside Jain pilgrimage site marking the birthplace of the 8th Tirthankara, Chandraprabha.", descHi: "गंगा तट के पास स्थित शांत जैन तीर्थस्थल, जो 8वें जैन तीर्थंकर चंद्रप्रभ की जन्मस्थली है।", time: "6:00 AM – 8:00 PM", image: "images/thumbs/place-62.webp", map: "Chandrawati Jain Temple, Varanasi" },
  { id: 63, name: "Bhadaini Jain Temple", nameHi: "भदैनी जैन मंदिर", category: "Temple", description: "Located near Jain Ghat in Bhadaini, honoring the birthplace of the 7th Jain Tirthankara Suparshvanatha.", descHi: "भदैनी में जैन घाट के पास स्थित 7वें जैन तीर्थंकर सुपार्श्वनाथ की जन्मस्थली का सुंदर मंदिर।", time: "6:00 AM – 8:00 PM", image: "images/thumbs/place-63.webp", map: "Bhadaini Jain Temple, Varanasi" },
  { id: 64, name: "Alamgir Mosque", nameHi: "आलमगीर मस्जिद (बेनी माधव का धरहरा)", category: "Heritage", description: "A 17th-century landmark overlooking Panchaganga Ghat, blending Indo-Islamic domes with Banarasi riverfront masonry.", descHi: "पंचगंगा घाट के ऊपर स्थित 17वीं सदी की ऐतिहासिक इमारत, जहाँ इंडो-इस्लामिक और बनारसी वास्तुकला का मेल दिखता है।", time: "6:00 AM – 7:00 PM", image: "images/thumbs/place-64.webp", map: "Alamgir Mosque, Panchaganga Ghat, Varanasi" },
  { id: 65, name: "St. Mary's Cathedral (Catholic Church)", nameHi: "सेंट मैरी कैथेड्रल (कैथोलिक चर्च)", category: "Heritage", description: "A peaceful, architecturally distinctive cathedral in Varanasi Cantonment blending Indian motifs with Christian heritage.", descHi: "वाराणसी कैंट में स्थित शांत और भव्य गिरजाघर, जिसमें भारतीय स्थापत्य कला की अनूठी झलक मिलती है।", time: "7:00 AM – 7:00 PM", image: "images/thumbs/place-65.webp", map: "St. Mary's Cathedral, Varanasi" },
  { id: 66, name: "Sri Guru Nanak Dev Ji Gurudwara", nameHi: "श्री गुरु नानक देव जी गुरुद्वारा (गुरुबाग)", category: "Heritage", description: "Historic Gurudwara Gurubagh in Kamachha commemorating Guru Nanak Dev Ji's visit to Kashi.", descHi: "कमाच्छा में स्थित ऐतिहासिक गुरुबाग गुरुद्वारा, जो गुरु नानक देव जी की काशी यात्रा की स्मृति में बना है।", time: "5:00 AM – 9:00 PM", image: "images/thumbs/place-66.webp", map: "Gurudwara Shri Guru Bagh, Kamachha, Varanasi" },
  { id: 67, name: "Manikarnika Ghat", nameHi: "मणिकर्णिका घाट", category: "Ghat", description: "The primary Mahashamshana (sacred cremation ghat) of Kashi, believed to grant moksha and standing as a timeless symbol of life and liberation.", descHi: "काशी का सबसे प्रमुख महाश्मशान, जिसे मोक्षदायिनी माना जाता है। यह जीवन और मोक्ष के शाश्वत सत्य का प्रतीक है।", time: "Open 24 Hours", image: "images/thumbs/place-67.webp", map: "Manikarnika Ghat, Varanasi" },
  { id: 68, name: "BHU VT Cold Coffee", nameHi: "बीएचयू वीटी की कोल्ड कॉफी", category: "Food", description: "Iconic thick, frothy cold coffee served right outside Vishwanath Temple (VT) inside the BHU campus—a must-try student and local favourite.", descHi: "बीएचयू परिसर में विश्वनाथ मंदिर (वीटी) के बाहर मिलने वाली मशहूर गाढ़ी और झागदार कोल्ड कॉफी, जो छात्रों और बनारसियों की पहली पसंद है।", time: "9:00 AM – 8:30 PM", image: "images/thumbs/place-68.webp", map: "Vishwanath Temple (VT) Cold Coffee, BHU, Varanasi" }
];

const famousOrder = [32, 33, 10, 11, 34, 44, 35, 36, 40, 18, 12, 67, 7, 38, 51, 45, 4, 6, 41, 26, 27];
destinations.sort((a, b) => {
  const indexA = famousOrder.indexOf(a.id);
  const indexB = famousOrder.indexOf(b.id);
  if (indexA === -1 && indexB === -1) return 0;
  if (indexA === -1) return 1;
  if (indexB === -1) return -1;
  return indexA - indexB;
});

// ==========================================
// READY-MADE CURATED TRAILS (1-CLICK LOAD)
// ==========================================

const curatedTrails = [
  {
    key: "spiritual",
    titleEn: "1-Day Spiritual Essentials",
    titleHi: "1-दिवसीय पावन दर्शन",
    timeEn: "Morning to Evening",
    timeHi: "सुबह से संध्या आरती",
    descEn: "Assi sunrise, Kashi Vishwanath, Annapurna, Kaal Bhairav, and evening Aarti at Dashashwamedh.",
    descHi: "अस्सी सूर्योदय, श्री काशी विश्वनाथ, अन्नपूर्णा, काल भैरव और दशाश्वमेध की संध्या आरती।",
    ids: [11, 32, 44, 33, 10]
  },
  {
    key: "foodWalk",
    titleEn: "Morning Ghat & Food Walk",
    titleHi: "सुबह की घाट और स्वाद यात्रा",
    timeEn: "6:00 AM – 5:00 PM",
    timeHi: "सुबह 6:00 – शाम 5:00",
    descEn: "Assi & Tulsi Ghats, Ram Bhandar kachori-jalebi, seasonal Malaiyo, Blue Lassi, and Tamatar Chaat.",
    descHi: "अस्सी व तुलसी घाट, राम भंडार कचौड़ी-जलेबी, मौसमी मलइयो, ब्लू लस्सी और टमाटर चाट।",
    ids: [11, 14, 26, 30, 28, 27]
  },
  {
    key: "heritage",
    titleEn: "Hidden Heritage & Sarnath",
    titleHi: "विरासत और सारनाथ दर्शन",
    timeEn: "Full Day",
    timeHi: "पूरा दिन",
    descEn: "Sarnath Dhamek & Chaukhandi Stupa, Lolark Kund, Madanpura silk lanes, Man Mandir, and BHU Museum.",
    descHi: "सारनाथ धमेख व चौखंडी स्तूप, लोलार्क कुंड, मदनपुरा सिल्क गलियाँ, मान मंदिर और बीएचयू संग्रहालय।",
    ids: [18, 60, 19, 21, 22, 24]
  }
];

// ==========================================
// ALL GHATS (ENGLISH + HINDI NAMES)
// ==========================================

const all84Ghats = [
  { name: "Assi Ghat", nameHi: "अस्सी घाट", zone: "South Zone", desc: "Where River Assi meets the Ganga; famous for Subah-e-Banaras sunrise aarti and morning yoga.", descHi: "जहाँ अस्सी नदी गंगा से मिलती है; सुबह-ए-बनारस आरती और योग के लिए प्रसिद्ध।", time: "5:00 AM – 7:00 AM & 6:30 PM", destId: 11 },
  { name: "Ganga Mahal Ghat", nameHi: "गंगा महल घाट", zone: "South Zone", desc: "Built in the 19th century by the Maharaja of Benares adjacent to Assi Ghat.", time: "Morning & Evening" },
  { name: "Rewa Ghat", nameHi: "रीवा घाट", zone: "South Zone", desc: "Named after the historic estate of Rewa, featuring stone palace steps.", time: "Morning & Sunset" },
  { name: "Tulsi Ghat", nameHi: "तुलसी घाट", zone: "South Zone", desc: "Named after poet-saint Goswami Tulsidas who lived and wrote Ramcharitmanas here.", descHi: "संत तुलसीदास के नाम पर प्रसिद्ध घाट जहाँ उन्होंने रामचरितमानस की रचना की।", time: "5:30 AM – 8:00 AM", destId: 14 },
  { name: "Bhadaini Ghat", nameHi: "भदैनी घाट", zone: "South Zone", desc: "Associated with the ancient Surya shrine and waterworks heritage of Kashi.", time: "Morning" },
  { name: "Janaki Ghat", nameHi: "जानकी घाट", zone: "South Zone", desc: "Built in 1870 by Maharani Kunwar of Sursand; known for its riverside shrines.", time: "Morning & Evening" },
  { name: "Mata Anandamai Ghat", nameHi: "माता आनंदमयी घाट", zone: "South Zone", desc: "Named after saint Sri Anandamayi Ma, adjoining her peaceful riverside ashram.", descHi: "संत श्री आनंदमयी माँ के नाम पर स्थित शांत घाट और आश्रम।", time: "6:00 AM – 7:00 PM" },
  { name: "Vachcharaja Ghat", nameHi: "वच्छराज घाट", zone: "South Zone", desc: "Quiet stone ghat traditionally associated with the Jain community of Varanasi.", time: "Morning" },
  { name: "Jain Ghat", nameHi: "जैन घाट", zone: "South Zone", desc: "Birthplace of the 7th Jain Tirthankara Suparshvanatha, crowned by temple spires.", descHi: "7वें जैन तीर्थंकर सुपार्श्वनाथ की जन्मस्थली।", time: "6:00 AM – 8:30 AM", destId: 16 },
  { name: "Nishadraj Ghat", nameHi: "निषादराज घाट", zone: "South Zone", desc: "Named after Nishadraj from the Ramayana; hub of local boatmen.", descHi: "रामायण के निषादराज के नाम पर स्थित घाट और नाविकों का प्रमुख केंद्र।", time: "Morning", destId: 16 },
  { name: "Prabhu Ghat", nameHi: "प्रभु घाट", zone: "South Zone", desc: "Built in the early 20th century by Babu Nirmal Kumar of Bengal.", time: "Morning" },
  { name: "Panchkota Ghat", nameHi: "पंचकोटा घाट", zone: "South Zone", desc: "Constructed in the late 19th century by the Raja of Panchkot.", time: "Morning" },
  { name: "Chet Singh Ghat", nameHi: "चेत सिंह घाट", zone: "South Zone", desc: "Fortress-like riverside palace where Maharaja Chet Singh fought British forces in 1781.", descHi: "किले जैसा भव्य घाट जहाँ 1781 में महाराजा चेत सिंह ने ब्रिटिश सेना से युद्ध किया था।", time: "Morning & Sunset" },
  { name: "Niranjani Ghat", nameHi: "निरंजनी घाट", zone: "South Zone", desc: "Associated with the Niranjani Akhara of Naga sadhus, built in 1897.", time: "Morning" },
  { name: "Mahanirvani Ghat", nameHi: "महानिर्वाणी घाट", zone: "South Zone", desc: "Linked to the Mahanirvani Akhara; visited for quiet morning baths.", time: "Morning" },
  { name: "Shivala Ghat", nameHi: "शिवाला घाट", zone: "South Zone", desc: "Built by Raja Balwant Singh; features historic royal architecture and Shiva temples.", descHi: "राजा बलवंत सिंह द्वारा निर्मित ऐतिहासिक घाट, जो अपनी शाही वास्तुकला और शिव मंदिरों के लिए प्रसिद्ध है।", time: "Morning & Sunset" },
  { name: "Gularia Ghat", nameHi: "गुलरिया घाट", zone: "South Zone", desc: "Named after a large gular tree that once stood on its embankment.", time: "Morning" },
  { name: "Dandi Ghat", nameHi: "दंडी घाट", zone: "South Zone", desc: "Traditionally used by Dandi sanyasis.", time: "Morning" },
  { name: "Hanuman Ghat", nameHi: "हनुमान घाट", zone: "South Zone", desc: "Associated with Saint Vallabhacharya and South Indian heritage.", descHi: "संत वल्लभाचार्य और दक्षिण भारतीय परंपरा से जुड़ा पावन घाट।", time: "6:00 AM – 8:00 PM" },
  { name: "Prachin Hanuman Ghat", nameHi: "प्राचीन हनुमान घाट", zone: "South Zone", desc: "Houses an ancient Hanuman shrine revered by local wrestlers and devotees.", time: "Morning & Evening" },
  { name: "Karnataka State Ghat", nameHi: "कर्नाटक स्टेट घाट", zone: "South Zone", desc: "Built by the Mysore royal state in the early 20th century.", time: "Morning" },
  { name: "Harishchandra Ghat", nameHi: "हरिश्चंद्र घाट", zone: "South-Central Zone", desc: "One of Kashi's two sacred cremation ghats, named after King Harishchandra.", descHi: "काशी के दो पवित्र श्मशान घाटों में से एक, राजा हरिश्चंद्र के नाम पर।", time: "24 Hours" },
  { name: "Lali Ghat", nameHi: "लाली घाट", zone: "South-Central Zone", desc: "Built in 1778; known for traditional akharas and narrow lane access.", time: "Morning" },
  { name: "Vijayanagaram Ghat", nameHi: "विजयनगरम घाट", zone: "South-Central Zone", desc: "Constructed in 1890 by the Maharaja of Vijayanagaram.", time: "Morning" },
  { name: "Kedar Ghat", nameHi: "केदार घाट", zone: "South-Central Zone", desc: "Home to Gauri Kund and Kedareshwar Temple, painted in red-and-white stripes.", descHi: "गौरी कुंड और लाल-सफेद धारियों वाले प्रसिद्ध केदारेश्वर मंदिर का घाट।", time: "5:30 AM – 9:00 PM" },
  { name: "Chaowki Ghat", nameHi: "चौकी घाट", zone: "South-Central Zone", desc: "Known for its sacred peepal tree sheltering ancient stone Naga idols.", time: "Morning" },
  { name: "Ksemesvara Ghat", nameHi: "क्षेमेश्वर घाट", zone: "South-Central Zone", desc: "Named after Lord Ksemesvara; also known as Somesvara Ghat.", time: "Morning" },
  { name: "Mansarovar Ghat", nameHi: "मानसरोवर घाट", zone: "South-Central Zone", desc: "Built by Raja Man Singh of Amber; named after Mansarovar Lake.", time: "Morning" },
  { name: "Narad Ghat", nameHi: "नारद घाट", zone: "South-Central Zone", desc: "Named after Sage Narada.", time: "Morning" },
  { name: "Raja Ghat", nameHi: "राजा घाट", zone: "South-Central Zone", desc: "Built by Bajirao Peshwa I in the 18th century; grand Maratha architecture.", descHi: "18वीं सदी में बाजीराव पेशवा प्रथम द्वारा निर्मित भव्य मराठा शैली का घाट।", time: "Morning & Sunset" },
  { name: "Khori Ghat", nameHi: "खोरी घाट", zone: "South-Central Zone", desc: "Tucked between Raja and Pandey Ghats.", time: "Morning" },
  { name: "Pandey Ghat", nameHi: "पांडेय घाट", zone: "South-Central Zone", desc: "Named after famous wrestler Babua Pandey; lively morning akhara.", time: "Morning" },
  { name: "Sarveshwara Ghat", nameHi: "सर्वेश्वर घाट", zone: "South-Central Zone", desc: "Small, peaceful ghat named after the Sarveshwara Shiva shrine.", time: "Morning" },
  { name: "Digpatia Ghat", nameHi: "दिगपतिया घाट", zone: "South-Central Zone", desc: "Built in 1830 by the Raja of Digpatia with an ornate riverside palace.", time: "Morning" },
  { name: "Chausathi Ghat", nameHi: "चौसट्टी घाट", zone: "Central Zone", desc: "Home to the ancient temple of 64 Yoginis; famous for Holi celebrations.", descHi: "64 योगिनियों के प्राचीन मंदिर और बनारस की पारंपरिक होली के लिए प्रसिद्ध घाट।", time: "6:00 AM – 8:00 PM" },
  { name: "Rana Mahal Ghat", nameHi: "राणा महल घाट", zone: "Central Zone", desc: "Built in 1670 by Rana Jagat Singh of Udaipur in Rajasthani palace style.", time: "Morning & Sunset" },
  { name: "Darbhanga Ghat", nameHi: "दरभंगा घाट", zone: "Central Zone", desc: "Famous for its towering sandstone palace built by the royal family of Darbhanga.", descHi: "दरभंगा के राजपरिवार द्वारा निर्मित विशाल बलुआ पत्थर के महल के लिए प्रसिद्ध।", time: "Morning & Sunset" },
  { name: "Munshi Ghat", nameHi: "मुंशी घाट", zone: "Central Zone", desc: "Built in 1912 by Sridhara Narayana Munshi of the Darbhanga estate.", time: "Morning & Sunset" },
  { name: "Ahilyabai Ghat", nameHi: "अहिल्याबाई घाट", zone: "Central Zone", desc: "Rebuilt in 1778 by Queen Ahilyabai Holkar of Indore.", descHi: "1778 में इंदौर की महारानी अहिल्याबाई होल्कर द्वारा पुनर्निर्मित ऐतिहासिक घाट।", time: "Morning & Evening" },
  { name: "Sheetla Ghat", nameHi: "शीतला घाट", zone: "Central Zone", desc: "Adjacent to Dashashwamedh; houses the sacred Sheetla Mata shrine.", descHi: "दशाश्वमेध घाट के पास स्थित प्रसिद्ध माता शीतला मंदिर का घाट।", time: "Morning & Evening" },
  { name: "Dashashwamedh Ghat", nameHi: "दशाश्वमेध घाट", zone: "Central Zone", desc: "Kashi's oldest and liveliest ghat, world-famous for the grand evening Ganga Aarti.", descHi: "काशी का सबसे प्रमुख घाट, विश्व प्रसिद्ध संध्या गंगा आरती का केंद्र।", time: "Evening Aarti: 6:00 / 7:00 PM", destId: 10 },
  { name: "Prayag Ghat", nameHi: "प्रयाग घाट", zone: "Central Zone", desc: "Represents the spiritual merit of Prayagraj right within Kashi.", time: "Morning & Evening" },
  { name: "Rajendra Prasad Ghat", nameHi: "राजेंद्र प्रसाद घाट", zone: "Central Zone", desc: "Named in 1979 after India's first President, Dr. Rajendra Prasad.", time: "Morning & Evening" },
  { name: "Man Mandir Ghat", nameHi: "मान मंदिर घाट", zone: "Central Zone", desc: "Built by Raja Man Singh in 1600; houses the rooftop astronomical observatory.", descHi: "1600 में राजा मान सिंह द्वारा निर्मित घाट, जिसकी छत पर प्राचीन खगोलीय वेधशाला है।", time: "8:30 AM – 5:00 PM", destId: 22 },
  { name: "Tripura Bhairavi Ghat", nameHi: "त्रिपुरा भैरवी घाट", zone: "Central Zone", desc: "Named after Goddess Tripura Bhairavi worshipped above the ghat.", time: "Morning & Evening" },
  { name: "Meer Ghat", nameHi: "मीर घाट", zone: "Central Zone", desc: "Known for Dharmakup and Vishalakshi Shakti Peeth temple nearby.", descHi: "धर्मकूप और पास ही स्थित विशालाक्षी शक्तिपीठ मंदिर के लिए प्रसिद्ध घाट।", time: "6:00 AM – 8:00 PM" },
  { name: "Phuta / Naya Ghat", nameHi: "फूटा / नया घाट", zone: "Central Zone", desc: "Originally Yajnesvara Ghat; reconstructed in the 19th century.", time: "Morning" },
  { name: "Nepali Ghat", nameHi: "नेपाली घाट", zone: "Central Zone", desc: "Connected to the historic Nepali heritage along the central riverfront.", time: "Morning" },
  { name: "Lalita Ghat", nameHi: "ललिता घाट", zone: "Central Zone", desc: "Gateway to Kashi Vishwanath Corridor and home to the wooden Nepali Temple.", descHi: "काशी विश्वनाथ कॉरिडोर का प्रवेश द्वार और प्रसिद्ध नेपाली मंदिर का घाट।", time: "6:00 AM – 8:00 PM", destId: 6 },
  { name: "Bauli / Amroha Ghat", nameHi: "बावली / अमरोहा घाट", zone: "Central Zone", desc: "Named after a deep stepwell built on its upper terrace.", time: "Morning" },
  { name: "Jalashayi Ghat", nameHi: "जलाशयी घाट", zone: "Central Zone", desc: "Situated right beside Manikarnika Ghat.", time: "Morning" },
  { name: "Khirki Ghat", nameHi: "खिड़की घाट", zone: "Central Zone", desc: "Named for its window-like openings overlooking the ghat.", time: "Morning" },
  { name: "Manikarnika Ghat", nameHi: "मणिकर्णिका घाट", zone: "Central Zone", desc: "The primary Mahashamshana (sacred cremation ghat) of Kashi, believed to grant moksha.", descHi: "काशी का सबसे प्रमुख महाश्मशान, जिसे मोक्षदायिनी माना जाता है।", time: "24 Hours", destId: 67 },
  { name: "Bajirao Ghat", nameHi: "बाजीराव घाट", zone: "Central Zone", desc: "Built by Peshwa Bajirao II; houses the Dattatreya shrine.", time: "Morning" },
  { name: "Scindia Ghat", nameHi: "सिंधिया घाट", zone: "Central Zone", desc: "Famous for the tilted, half-submerged Ratneshwar Mahadev temple.", descHi: "झुके हुए रत्नेश्वर महादेव मंदिर के लिए प्रसिद्ध घाट।", time: "4:30 PM – 6:30 PM", destId: 15 },
  { name: "Sankatha Ghat", nameHi: "संकठा घाट", zone: "Central-North Zone", desc: "Leads directly to the revered Sankatha Devi temple.", descHi: "माता संकठा देवी के प्राचीन मंदिर की ओर जाने वाला प्रमुख घाट।", time: "6:00 AM – 8:00 PM" },
  { name: "Ganga Mahal (II) Ghat", nameHi: "गंगा महल (द्वितीय) घाट", zone: "Central-North Zone", desc: "Historic riverfront adjoining Sankatha and Bhonsale Ghats.", time: "Morning" },
  { name: "Bhonsale Ghat", nameHi: "भोंसले घाट", zone: "Central-North Zone", desc: "Built in 1795 by the Bhonsale royal family of Nagpur.", descHi: "1795 में नागपुर के भोंसले राजपरिवार द्वारा निर्मित ऐतिहासिक घाट।", time: "Morning" },
  { name: "Naya Ghat (North)", nameHi: "नया घाट (उत्तर)", zone: "Central-North Zone", desc: "Connects Bhonsale Ghat to Ganesh Ghat.", time: "Morning" },
  { name: "Ganesh Ghat", nameHi: "गणेश घाट", zone: "Central-North Zone", desc: "Named after the ancient Ganesha temple above it.", time: "Morning" },
  { name: "Mehta Ghat", nameHi: "मेहता घाट", zone: "Central-North Zone", desc: "Built in the early 20th century; features clean, wide steps.", time: "Morning" },
  { name: "Ram Ghat", nameHi: "राम घाट", zone: "Central-North Zone", desc: "Built by the Raja of Jaipur; houses Lord Rama and Hanuman shrines.", time: "Morning" },
  { name: "Jatara Ghat", nameHi: "जटारा घाट", zone: "Central-North Zone", desc: "Built in 1766 by Madho Rao Peshwa; peaceful stretch.", time: "Morning" },
  { name: "Raja Gwalior Ghat", nameHi: "राजा ग्वालियर घाट", zone: "Central-North Zone", desc: "Constructed by the Scindia rulers of Gwalior in the 19th century.", time: "Morning" },
  { name: "Mangala Gauri Ghat", nameHi: "मंगला गौरी घाट", zone: "Central-North Zone", desc: "Steps leading up to the ancient Mangala Gauri temple.", descHi: "प्राचीन मंगला गौरी मंदिर की ओर जाने वाली पावन सीढ़ियों का घाट।", time: "6:00 AM – 8:00 PM" },
  { name: "Venimadhav Ghat", nameHi: "वेणीमाधव घाट", zone: "Central-North Zone", desc: "Part of the sacred Panchaganga Vishnu complex.", time: "Morning" },
  { name: "Panchaganga Ghat", nameHi: "पंचगंगा घाट", zone: "Central-North Zone", desc: "Believed to be the confluence of five sacred rivers; famous for Kartik lamps.", descHi: "पाँच पवित्र नदियों का संगम स्थल, कार्तिक माह के दीपदान के लिए प्रसिद्ध।", time: "5:30 AM – 8:00 PM" },
  { name: "Durga Ghat", nameHi: "दुर्गा घाट", zone: "North-Central Zone", desc: "Built in 1772; offers sweeping views of the crescent bend of the Ganga.", time: "Morning & Sunset" },
  { name: "Brahma Ghat", nameHi: "ब्रह्मा घाट", zone: "North-Central Zone", desc: "Associated with Lord Brahma and Vedic monasteries.", time: "Morning" },
  { name: "Bundi Parkota Ghat", nameHi: "बूंदी परकोटा घाट", zone: "North-Central Zone", desc: "Built in 1580 by the ruler of Bundi with fort-like walls.", time: "Morning" },
  { name: "Sheetla Ghat (North)", nameHi: "शीतला घाट (उत्तर)", zone: "North-Central Zone", desc: "Northern shrine dedicated to Goddess Sheetla.", time: "Morning" },
  { name: "Lal Ghat", nameHi: "लाल घाट", zone: "North-Central Zone", desc: "Known for historic masonry overlooking the northern river curve.", time: "Morning" },
  { name: "Hanumangarhi Ghat", nameHi: "हनुमानगढ़ी घाट", zone: "North Zone", desc: "Connected to the Hanumangarhi monastic order.", time: "Morning" },
  { name: "Gaya Ghat", nameHi: "गया घाट", zone: "North Zone", desc: "Associated with ancestral rituals linked to Gaya.", time: "Morning" },
  { name: "Badri Narayan Ghat", nameHi: "बद्री नारायण घाट", zone: "North Zone", desc: "Dedicated to Lord Badrinath; peaceful tree-lined ghat.", time: "Morning" },
  { name: "Trilochan Ghat", nameHi: "त्रिलोचन घाट", zone: "North Zone", desc: "Named after the ancient Trilochan Mahadev temple nearby.", descHi: "पास ही स्थित प्राचीन त्रिलोचन महादेव मंदिर के नाम पर प्रसिद्ध घाट।", time: "6:00 AM – 8:00 PM" },
  { name: "Gola Ghat", nameHi: "गोला घाट", zone: "North Zone", desc: "Historically served as a major river port in old Banaras.", time: "Morning" },
  { name: "Nandeshwar Ghat", nameHi: "नंदेश्वर घाट", zone: "North Zone", desc: "Named after Nandi, the sacred bull of Lord Shiva.", time: "Morning" },
  { name: "Sakka Ghat", nameHi: "सक्का घाट", zone: "North Zone", desc: "Offers unobstructed sunrise views across the Ganga.", time: "Morning" },
  { name: "Telianala Ghat", nameHi: "तेलियानाला घाट", zone: "North Zone", desc: "Marks the historic stream channel in northern Varanasi.", time: "Morning" },
  { name: "Naya / Phuta Ghat (North)", nameHi: "नया / फूटा घाट (उत्तर)", zone: "North Zone", desc: "Peaceful northern embankment near Prahlad Ghat.", time: "Morning" },
  { name: "Prahlad Ghat", nameHi: "प्रहलाद घाट", zone: "North Zone", desc: "Wide, breezy steps popular with morning walkers.", descHi: "चौड़ी और शांत सीढ़ियों वाला घाट, सुबह की सैर और सूर्योदय के लिए लोकप्रिय।", time: "6:00 AM – 9:00 AM" },
  { name: "Rani Ghat", nameHi: "रानी घाट", zone: "North Zone", desc: "Built by Queen Baija Bai of Gwalior; stands south of Rajghat.", time: "Morning" },
  { name: "Rajghat & Namo Ghat", nameHi: "राजघाट और नमो घाट", zone: "North Zone", desc: "Historic northern gateway beneath Malviya Bridge, adjoining modern Namo Ghat.", descHi: "मालवीय ब्रिज के नीचे स्थित राजघाट और आधुनिक नमो घाट।", time: "6:00 AM – 9:00 PM", destId: 12 },
  { name: "Adi Keshav Ghat", nameHi: "आदि केशव घाट", zone: "North Zone", desc: "The northernmost sacred ghat of Kashi, where the Varuna meets the Ganga.", descHi: "काशी का सबसे उत्तरी पावन घाट, जहाँ वरुणा और गंगा का संगम होता है।", time: "6:00 AM – 8:00 PM", destId: 8 }
];

// ==========================================
// FULL UI TRANSLATIONS (ENGLISH & HINDI)
// ==========================================

const translations = {
  en: {
    announcement: "A journey through the timeless streets of Banaras <span>✦</span> हर हर महादेव",
    brandTagline: "THE SOUL OF VARANASI",
    home: "Home",
    explore: "Explore",
    liveNav: "Kashi Live",
    myTrail: "My Trail",
    essentialsNav: "Essentials",
    gallery: "Gallery",
    about: "About",
    discoverCta: "Discover Kashi ↗",
    heroEyebrow: "✦ THE OLDEST LIVING CITY",
    heroTitle: "Beyond the Ghats.<br>Discover the <em>Soul</em> of Kashi.",
    heroDesc: "Where every narrow lane tells a story, every sunrise feels sacred, and every moment becomes a memory.",
    heroCta1: "Explore by Category ↗",
    heroCta2: "My Kashi Trail",
    heroCaption: "VARANASI · BANARAS · KASHI",
    heroScroll: "SCROLL TO DISCOVER ↓",
    exploreEyebrow: "CHOOSE YOUR PATH",
    exploreTitle: "Explore <em>Kashi</em>",
    exploreDesc: "Tap any category to browse places, check timings, and add stops to your personal WhatsApp trail.",
    viewAllPlaces: "View All {places} Places ↗",
    catTempleTitle: "Temples",
    catTempleDesc: "Ancient Jyotirlinga, Shakti Peethas & sacred hidden shrines.",
    catTempleCta: "Browse Temples ↗",
    catGhatTitle: "Ghats",
    catGhatDesc: "Sunrise rituals, evening Ganga Aarti & quiet riverfront steps.",
    catGhatCta: "Browse Ghats ↗",
    catHeritageTitle: "Heritage",
    catHeritageDesc: "Sarnath, stepwells, silk weaving lanes & historic landmarks.",
    catHeritageCta: "Browse Heritage ↗",
    catFoodTitle: "Food & Flavours",
    catFoodDesc: "Kachori sabzi, tamatar chaat, malaiyo, lassi & Banarasi paan.",
    catFoodCta: "Browse Food ↗",
    ghatEyebrow: "SOUTH TO NORTH SEQUENCE • ALL {ghats} GHATS",
    ghatTitle: "The Sacred <em>Ghat Sequence</em>",
    ghatModalTitle: "The Sacred Ghat Sequence",
    ghatDesc: "From Assi Ghat to Adi Keshav Ghat — click to explore all {ghats} ghats in serial order.",
    ghatBtn: "Explore All {ghats} Ghats ↗",
    trailEyebrow: "YOUR PERSONAL TRAIL",
    trailTitle: "Your Kashi <em>Trail</em>",
    trailDesc: "Load a ready-made route below or add places from the catalog, then open your full route on Maps or WhatsApp.",
    curatedEyebrow: "READY-MADE ROUTES • 1-CLICK LOAD",
    trailStopsLabel: "Stops",
    loadTrailBtn: "Load into My Trail",
    trailLoadedFeedback: "✓ Loaded!",
    addMorePlaces: "+ Add More Places ↗",
    askWhatsappBtn: "Ask Timing & Plan on WhatsApp ↗",
    openRouteMapBtn: "Open Full Route on Maps ↗",
    copyTrailLinkBtn: "Copy Trail Link",
    copiedTrailLinkBtn: "✓ Link Copied!",
    exportGuideBtn: "Print / Save Guide as PDF ↓",
    exportCalendarBtn: "Add to Calendar (.ics) ↓",
    printGuideTitle: "My Kashi Trail",
    printGuideStops: "stops",
    printGuidePrepared: "Prepared on",
    printGuideNote: "To ask about timings, route or a local guide, message us on WhatsApp:",
    printGuideMapLabel: "Map:",
    printGuideFooter: "Unseen Kashi · Beyond the Ghats. Discover the Soul of Kashi.",
    clearTrailBtn: "Clear Trail",
    faqEyebrow: "FIRST-TIME VISITOR GUIDE",
    faqTitle: "Kashi <em>Essentials</em>",
    faqDesc: "Practical local tips on Aarti timings, temple darshan, ghat etiquette, and moving through old Banaras.",
    faq1Q: "When is the Evening Ganga Aarti and where should I watch it?",
    faq1A: "At Dashashwamedh Ghat, Aarti begins around 6:00 PM in winter (Oct–Feb) and 6:45–7:00 PM in summer (Mar–Sep). Arrive 45 minutes early for a good seat on the steps, or book a shared/private boat from Assi or Dashashwamedh Ghat for an unobstructed river view.",
    faq2Q: "What should I know before visiting Shri Kashi Vishwanath Temple?",
    faq2A: "Phones, cameras, smartwatches, leather belts, and bags are not allowed inside the main sanctum. Free lockers are available near Gate 4 (Godowlia) and Lalita Ghat (Corridor entrance). Early mornings (4:30–6:30 AM) or late evenings have shorter queues, and Sugam Darshan can be booked online in advance.",
    faq3Q: "What is the proper etiquette at Manikarnika and Harishchandra Ghats?",
    faq3A: "These are active, deeply sacred cremation ghats. Please observe silently from a respectful distance and strictly avoid taking photos or videos of funeral pyres or grieving families.",
    faq4Q: "Best season to visit and how to get around the narrow lanes?",
    faq4A: "October to March offers the most pleasant weather (and winter Malaiyo season). Cars cannot enter the old city near Godowlia—use e-rickshaws up to the main chowk, then explore the galis and riverfront ghats comfortably on foot or by boat.",
    galleryEyebrow: "MOMENTS & TRADITIONS",
    galleryTitle: "Visual Stories & <em>Festivals</em>",
    galleryDesc: "A glimpse into the timeless rhythm and celebrations of Banaras.",
    gal1: "THE SACRED GANGA",
    gal2: "OLD KASHI LANES",
    gal3: "THE EVENING AARTI",
    gal4: "THE SPIRIT OF BANARAS",
    fest1Title: "Dev Deepawali",
    fest1Desc: "The ghats are illuminated with countless lamps on Kartik Purnima.",
    fest2Title: "Mahashivratri",
    fest2Desc: "Kashi's grandest night of devotion dedicated to Lord Shiva.",
    fest3Title: "Ganga Mahotsav",
    fest3Desc: "A vibrant cultural celebration of classical music, dance and crafts.",
    aboutImgCaption: "THE NARROW LANES OF OLD KASHI",
    aboutEyebrow: "A CITY BEYOND TIME",
    aboutTitle: "Some cities are visited.<br><em>Kashi is experienced.</em>",
    aboutDesc: "Along the sacred Ganga, through centuries-old lanes and the rhythm of temple bells, discover a city that is more than a destination. Beyond the famous landmarks lie traditional silk workshops, hidden shrines, and everyday Banarasi stories.",
    stat1: "Curated Places",
    stat2: "Sacred Ghats",
    stat3: "Living Heritage",
    playAudioBtn: "▶ Listen to Kashi's Story",
    stopAudioBtn: "■ Stop",
    liveLaunchEyebrow: "MAP • WEATHER • TRIP PLANNER • PARKING",
    liveLaunchTitle: "Kashi <em>Live</em> Tools",
    liveLaunchDesc: "Open the interactive map, find places near you, build a 1–3 day plan, check weather, sunrise, sunset, crowd levels and parking.",
    liveLaunchBtn: "Open Kashi Live ↗",
    contactEyebrow: "LET YOUR JOURNEY BEGIN",
    contactTitle: "See you in <em>Kashi.</em>",
    contactDesc: "Need a local guide, custom city trail, or help planning your stay?",
    contactBtn: "Contact via WhatsApp ↗",
    footerTagline: "Beyond the Ghats. Discover the Soul of Kashi.",
    photoCredits: "Photography Credits & Licences",
    madeWithLove: "Made with ♥ for Kashi",
    openMapBtn: "Open Map ↗",
    floatingWaBtn: "Ask Time & Plan on WhatsApp ↗",
    backToCats: "← Back to Categories",
    viewMyTrail: "View My Trail ↗",
    pillAll: "All",
    qfAll: "All Times & Zones",
    qfMorning: "Sunrise / Morning",
    qfEvening: "Evening / Aarti",
    qfOldCity: "Old City & Ghats",
    qfSarnathBhu: "Sarnath, BHU & Outskirts",
    ghatSearchPlaceholder: "Search ghat name (e.g. Manikarnika, Kedar)...",
    catalogSearchPlaceholder: "Search by place name or keyword...",
    emptyTrail: 'Your trail is empty. Load a curated route above or click "+ Add to Trail" from any category.',
    noPlacesFound: "No places matched your search or filter.",
    noGhatsFound: "No ghat found with that name.",
    addToTrail: "+ Add to Trail",
    addedToTrail: "✓ Added to Trail",
    mapShort: "Map ↗",
    listenShort: "Listen ♫",
    stopShort: "■ Stop",
    bestTimeLabel: "Best Time",
    askOnWa: "Ask on WhatsApp ↗",
    shareShort: "Share",
    shareMsg: "Check out {name} in Varanasi.\nTimings: {time}\nMap: {map}\n— Unseen Kashi",
    routeLimitNote: "Your trail has more than 10 stops. Google Maps opens the first 10 stops.",
    todayEyebrow: "TODAY IN KASHI · VARANASI",
    todayWeather: "Weather now",
    todaySunrise: "Sunrise",
    todaySunset: "Sunset",
    todayAarti: "Evening Ganga Aarti",
    todayAartiWinter: "~6:00 PM (Oct–Feb)",
    todayAartiSummer: "~6:45 PM (Mar–Sep)",
    todayLink: "Full forecast & planner ↗",
    todayWeatherError: "Open Kashi Live for weather",
    reviewsEyebrow: "TRAVELER STORIES",
    reviewsTitle: "Kashi <em>Reviews</em>",
    reviewsDesc: "Real words from travellers who walked the ghats and lanes with Unseen Kashi.",
    reviewFormEyebrow: "SHARE YOUR EXPERIENCE",
    reviewFormTitle: "Write a <em>review</em>",
    reviewNameLabel: "Your name",
    reviewNamePlaceholder: "e.g. Ananya from Delhi",
    reviewRatingLabel: "Your rating",
    reviewTextLabel: "Your review",
    reviewTextPlaceholder: "What did you love about Kashi? Any tip for other travellers?",
    reviewFormNote: "Reviews you submit are saved on this device. Send your review on WhatsApp so we can publish it for all visitors.",
    reviewFormNotePublic: "Your review will be posted on the website for all visitors to see.",
    reviewSubmitBtn: "Post Review",
    reviewWaSendBtn: "Send on WhatsApp for publishing ↗",
    reviewThanks: "Thank you! Your review is saved on this device.",
    reviewSending: "Sending your review…",
    reviewThanksPublished: "Thank you! Your review is posted for all visitors.",
    reviewSendFailed: "Could not post your review. Please try again, or send it on WhatsApp.",
    reviewNeedName: "Please add your name.",
    reviewNeedRating: "Please choose a star rating.",
    reviewNeedText: "Please write at least 10 characters in your review.",
    reviewNoReviews: "No reviews yet. Be the first to share your Kashi experience.",
    reviewNoRating: "No ratings yet",
    reviewThatsYou: "Saved on this device",
    reviewAverage: "Average rating",
    reviewCountOne: "review",
    reviewCountMany: "reviews",
    reviewWaHeader: "Namaste Unseen Kashi! Here is my review for the website:",
    todayLabel: "Today"
  },
  hi: {
    announcement: "बनारस की अनंत गलियों की पावन यात्रा <span>✦</span> हर हर महादेव",
    brandTagline: "काशी की आत्मा",
    home: "होम",
    explore: "घूमें",
    liveNav: "काशी लाइव",
    myTrail: "मेरी ट्रेल",
    essentialsNav: "जरूरी बातें",
    gallery: "गैलरी",
    about: "परिचय",
    discoverCta: "काशी जानें ↗",
    heroEyebrow: "✦ विश्व की सबसे प्राचीन जीवंत नगरी",
    heroTitle: "घाटों से परे,<br>जानिए काशी की <em>आत्मा</em>।",
    heroDesc: "जहाँ हर संकरी गली एक कहानी कहती है, हर सूर्योदय पावन लगता है, और हर पल एक अमिट याद बन जाता है।",
    heroCta1: "श्रेणी के अनुसार घूमें ↗",
    heroCta2: "मेरी काशी ट्रेल",
    heroCaption: "वाराणसी · बनारस · काशी",
    heroScroll: "नीचे स्क्रॉल करें ↓",
    exploreEyebrow: "अपना मार्ग चुनें",
    exploreTitle: "काशी <em>भ्रमण</em>",
    exploreDesc: "किसी भी श्रेणी पर क्लिक करें, मंदिरों व घाटों का समय जानें और अपनी व्हाट्सऐप ट्रेल में जोड़ें।",
    viewAllPlaces: "सभी {places} स्थान देखें ↗",
    catTempleTitle: "मंदिर",
    catTempleDesc: "प्राचीन ज्योतिर्लिंग, शक्तिपीठ और काशी के पावन देवालय।",
    catTempleCta: "मंदिर देखें ↗",
    catGhatTitle: "घाट",
    catGhatDesc: "सुबह-ए-बनारस, भव्य गंगा आरती और शांत नदी तट।",
    catGhatCta: "घाट देखें ↗",
    catHeritageTitle: "विरासत",
    catHeritageDesc: "सारनाथ, प्राचीन कुंड, सिल्क की गलियाँ और ऐतिहासिक धरोहर।",
    catHeritageCta: "विरासत देखें ↗",
    catFoodTitle: "खान-पान",
    catFoodDesc: "कचौड़ी सब्ज़ी, टमाटर चाट, मलइयो, कुल्हड़ लस्सी और बनारसी पान।",
    catFoodCta: "खान-पान देखें ↗",
    ghatEyebrow: "दक्षिण से उत्तर क्रम • सभी {ghats} घाट",
    ghatTitle: "पावन <em>घाट श्रृंखला</em>",
    ghatModalTitle: "काशी के सभी {ghats} घाट (क्रम से)",
    ghatDesc: "अस्सी घाट से आदि केशव घाट तक — सभी {ghats} घाटों को क्रम से देखने के लिए क्लिक करें।",
    ghatBtn: "सभी {ghats} घाट देखें ↗",
    trailEyebrow: "आपकी निजी यात्रा सूची",
    trailTitle: "आपकी काशी <em>ट्रेल</em>",
    trailDesc: "नीचे से तैयार रूट चुनें या कैटलॉग से स्थान जोड़ें, फिर गूगल मैप्स या व्हाट्सऐप पर पूरा रूट देखें।",
    curatedEyebrow: "तैयार यात्रा रूट • 1-क्लिक में जोड़ें",
    trailStopsLabel: "स्थान",
    loadTrailBtn: "मेरी ट्रेल में जोड़ें",
    trailLoadedFeedback: "✓ जुड़ गया!",
    addMorePlaces: "+ और स्थान जोड़ें ↗",
    askWhatsappBtn: "व्हाट्सऐप पर समय और प्लान पूछें ↗",
    openRouteMapBtn: "गूगल मैप्स पर पूरा रूट खोलें ↗",
    copyTrailLinkBtn: "ट्रेल लिंक कॉपी करें",
    copiedTrailLinkBtn: "✓ लिंक कॉपी हुआ!",
    exportGuideBtn: "गाइड प्रिंट करें / PDF सेव करें ↓",
    exportCalendarBtn: "कैलेंडर में जोड़ें (.ics) ↓",
    printGuideTitle: "मेरी काशी यात्रा",
    printGuideStops: "स्थान",
    printGuidePrepared: "तैयारी:",
    printGuideNote: "समय, मार्ग या स्थानीय गाइड के लिए हमें व्हाट्सऐप पर संदेश करें:",
    printGuideMapLabel: "नक्शा:",
    printGuideFooter: "अनसीन काशी · घाटों से परे, काशी की आत्मा का अनुभव।",
    clearTrailBtn: "ट्रेल खाली करें",
    faqEyebrow: "यात्रियों के लिए उपयोगी जानकारी",
    faqTitle: "काशी की <em>जरूरी बातें</em>",
    faqDesc: "गंगा आरती का समय, विश्वनाथ दर्शन के नियम, घाटों की मर्यादा और गलियों में घूमने के सुझाव।",
    faq1Q: "संध्या गंगा आरती कब होती है और इसे कहाँ से देखना सबसे अच्छा है?",
    faq1A: "दशाश्वमेध घाट पर संध्या आरती सर्दियों (अक्टूबर–फरवरी) में लगभग 6:00 बजे और गर्मियों (मार्च–सितंबर) में 6:45–7:00 बजे शुरू होती है। सीढ़ियों पर अच्छी जगह के लिए 45 मिनट पहले पहुँचें, या नाव से नदी की ओर से भव्य दृश्य देखें।",
    faq2Q: "श्री काशी विश्वनाथ मंदिर जाने से पहले क्या बातें ध्यान रखें?",
    faq2A: "मंदिर के गर्भगृह में मोबाइल, कैमरा, स्मार्टवॉच, चमड़े की बेल्ट और बैग ले जाना मना है। गेट नंबर 4 (गोदौलिया) और ललिता घाट (कॉरिडोर द्वार) के पास निःशुल्क लॉकर उपलब्ध हैं। सुबह 4:30–6:30 बजे भीड़ कम रहती है और सुगम दर्शन ऑनलाइन बुक किया जा सकता है।",
    faq3Q: "मणिकर्णिका और हरिश्चंद्र घाट पर किन बातों का ध्यान रखना चाहिए?",
    faq3A: "ये काशी के अत्यंत पवित्र और सक्रिय महाश्मशान हैं। कृपया शांत रहकर सम्मानपूर्वक दूरी से दर्शन करें और चिताओं या शोकाकुल परिवारों की फोटो या वीडियो बिल्कुल न लें।",
    faq4Q: "काशी घूमने का सबसे अच्छा मौसम और संकरी गलियों में यात्रा कैसे करें?",
    faq4A: "अक्टूबर से मार्च का समय सबसे सुखद होता है (इसी समय सर्दियों की प्रसिद्ध मलइयो भी मिलती है)। गोदौलिया के पास पुराने शहर में कारें नहीं जा सकतीं—मुख्य चौक तक ई-रिक्शा लें और फिर गलियों व घाटों का आनंद पैदल या नाव से लें।",
    galleryEyebrow: "अविस्मरणीय पल और परंपराएँ",
    galleryTitle: "दृश्य कहानियाँ और <em>त्योहार</em>",
    galleryDesc: "बनारस की शाश्वत सुंदरता और उत्सवों की एक झलक।",
    gal1: "पावन माँ गंगा",
    gal2: "पुरानी काशी की गलियाँ",
    gal3: "संध्या गंगा आरती",
    gal4: "बनारस की आत्मा",
    fest1Title: "देव दीपावली",
    fest1Desc: "कार्तिक पूर्णिमा पर काशी के सभी घाट लाखों दीपों से जगमगा उठते हैं।",
    fest2Title: "महाशिवरात्रि",
    fest2Desc: "भगवान शिव को समर्पित काशी की सबसे भव्य और पावन भक्ति रात्रि।",
    fest3Title: "गंगा महोत्सव",
    fest3Desc: "शास्त्रीय संगीत, नृत्य और बनारसी कला का भव्य सांस्कृतिक उत्सव।",
    aboutImgCaption: "पुरानी काशी की संकरी गलियाँ",
    aboutEyebrow: "समय से परे एक नगरी",
    aboutTitle: "कुछ शहर घूमे जाते हैं,<br><em>काशी को जिया जाता है।</em>",
    aboutDesc: "पावन गंगा के तट पर, सदियों पुरानी गलियों और मंदिर की घंटियों के बीच, जानिए एक ऐसे शहर को जो केवल मंजिल नहीं बल्कि एक अनुभव है।",
    stat1: "चुनिंदा स्थान",
    stat2: "पावन घाट",
    stat3: "जीवंत विरासत",
    playAudioBtn: "▶ काशी की कहानी सुनें",
    stopAudioBtn: "■ रोकें",
    liveLaunchEyebrow: "नक्शा • मौसम • ट्रिप प्लानर • पार्किंग",
    liveLaunchTitle: "काशी <em>लाइव</em> साधन",
    liveLaunchDesc: "इंटरैक्टिव नक्शा खोलें, अपने पास के स्थान खोजें, 1–3 दिन का प्लान बनाएँ और मौसम, सूर्योदय, सूर्यास्त, भीड़ व पार्किंग की जानकारी लें।",
    liveLaunchBtn: "काशी लाइव खोलें ↗",
    contactEyebrow: "आपकी यात्रा की शुरुआत",
    contactTitle: "काशी में <em>मिलते हैं।</em>",
    contactDesc: "क्या आपको लोकल गाइड, कस्टम टूर या होटल प्लानिंग में मदद चाहिए?",
    contactBtn: "व्हाट्सऐप पर संपर्क करें ↗",
    footerTagline: "घाटों से परे, जानिए काशी की आत्मा।",
    photoCredits: "फोटोग्राफी श्रेय और लाइसेंस",
    madeWithLove: "काशी के लिए ♥ से निर्मित",
    openMapBtn: "मैप खोलें ↗",
    floatingWaBtn: "व्हाट्सऐप पर प्लान पूछें ↗",
    backToCats: "← श्रेणियों पर वापस जाएँ",
    viewMyTrail: "मेरी ट्रेल देखें ↗",
    pillAll: "सभी",
    qfAll: "सभी समय और क्षेत्र",
    qfMorning: "सूर्योदय / सुबह",
    qfEvening: "संध्या / आरती",
    qfOldCity: "पुराना शहर और घाट",
    qfSarnathBhu: "सारनाथ, बीएचयू व बाहरी क्षेत्र",
    ghatSearchPlaceholder: "घाट का नाम लिखकर खोजें (जैसे मणिकर्णिका, केदार)...",
    catalogSearchPlaceholder: "स्थान का नाम लिखकर खोजें...",
    emptyTrail: 'अभी आपकी ट्रेल खाली है। ऊपर से तैयार रूट चुनें या किसी भी श्रेणी में जाकर "+ ट्रेल में जोड़ें" पर क्लिक करें।',
    noPlacesFound: "इस नाम या फ़िल्टर से कोई स्थान नहीं मिला।",
    noGhatsFound: "इस नाम का कोई घाट नहीं मिला।",
    addToTrail: "+ ट्रेल में जोड़ें",
    addedToTrail: "✓ ट्रेल में जुड़ा",
    mapShort: "मैप ↗",
    listenShort: "सुनें ♫",
    stopShort: "■ रोकें",
    bestTimeLabel: "उत्तम समय",
    askOnWa: "व्हाट्सऐप पर पूछें ↗",
    shareShort: "शेयर",
    shareMsg: "वाराणसी में {name} ज़रूर देखें।\nसमय: {time}\nमैप: {map}\n— Unseen Kashi",
    routeLimitNote: "आपकी ट्रेल में 10 से ज़्यादा स्थान हैं। गूगल मैप्स पहले 10 स्थान खोलता है।",
    todayEyebrow: "आज काशी में · वाराणसी",
    todayWeather: "अभी मौसम",
    todaySunrise: "सूर्योदय",
    todaySunset: "सूर्यास्त",
    todayAarti: "संध्या गंगा आरती",
    todayAartiWinter: "~शाम 6:00 (अक्टूबर–फरवरी)",
    todayAartiSummer: "~शाम 6:45 (मार्च–सितंबर)",
    todayLink: "पूरा मौसम और प्लानर ↗",
    todayWeatherError: "मौसम के लिए काशी लाइव खोलें",
    reviewsEyebrow: "यात्रियों के अनुभव",
    reviewsTitle: "काशी <em>रिव्यू</em>",
    reviewsDesc: "उन यात्रियों की सच्ची बातें जिन्होंने अनसीन काशी के साथ घाट और गलियाँ देखीं।",
    reviewFormEyebrow: "अपना अनुभव साझा करें",
    reviewFormTitle: "<em>रिव्यू</em> लिखें",
    reviewNameLabel: "आपका नाम",
    reviewNamePlaceholder: "जैसे: दिल्ली से अनन्या",
    reviewRatingLabel: "आपकी रेटिंग",
    reviewTextLabel: "आपका रिव्यू",
    reviewTextPlaceholder: "काशी में आपको क्या अच्छा लगा? दूसरे यात्रियों के लिए कोई टिप?",
    reviewFormNote: "आपका रिव्यू इस डिवाइस पर सेव होता है। सभी यात्रियों को दिखाने के लिए इसे व्हाट्सऐप पर भेजें।",
    reviewFormNotePublic: "आपका रिव्यू वेबसाइट पर सभी यात्रियों को दिखेगा।",
    reviewSubmitBtn: "रिव्यू भेजें",
    reviewWaSendBtn: "व्हाट्सऐप पर भेजें ↗",
    reviewThanks: "धन्यवाद! आपका रिव्यू इस डिवाइस पर सेव हो गया।",
    reviewSending: "आपका रिव्यू भेजा जा रहा है…",
    reviewThanksPublished: "धन्यवाद! आपका रिव्यू सभी यात्रियों के लिए पोस्ट हो गया।",
    reviewSendFailed: "रिव्यू पोस्ट नहीं हो सका। कृपया फिर कोशिश करें या व्हाट्सऐप पर भेजें।",
    reviewNeedName: "कृपया अपना नाम लिखें।",
    reviewNeedRating: "कृपया स्टार रेटिंग चुनें।",
    reviewNeedText: "कृपया कम से कम 10 अक्षर का रिव्यू लिखें।",
    reviewNoReviews: "अभी कोई रिव्यू नहीं है। काशी का पहला अनुभव आप साझा करें।",
    reviewNoRating: "अभी कोई रेटिंग नहीं",
    reviewThatsYou: "इस डिवाइस पर सेव",
    reviewAverage: "औसत रेटिंग",
    reviewCountOne: "रिव्यू",
    reviewCountMany: "रिव्यू",
    reviewWaHeader: "नमस्ते अनसीन काशी! वेबसाइट के लिए मेरा रिव्यू:",
    todayLabel: "आज"
  }
};

const categoryLabelsHi = {
  Temple: "मंदिर",
  Ghat: "घाट",
  Heritage: "विरासत",
  Food: "खान-पान"
};

const zoneLabelsHi = {
  "South Zone": "दक्षिण क्षेत्र",
  "South-Central Zone": "दक्षिण-मध्य क्षेत्र",
  "Central Zone": "मध्य क्षेत्र",
  "Central-North Zone": "मध्य-उत्तर क्षेत्र",
  "North-Central Zone": "उत्तर-मध्य क्षेत्र",
  "North Zone": "उत्तर क्षेत्र"
};

const catalogMeta = {
  en: {
    all: { eyebrow: "COMPLETE DIRECTORY", title: "All <em>Destinations</em>", subtitle: "Browse all {places} curated temples, ghats, heritage landmarks, and Banarasi food stops." },
    Temple: { eyebrow: "SACRED SHRINES", title: "Temples of <em>Kashi</em>", subtitle: "From Kashi Vishwanath Jyotirlinga to ancient hidden Shiva, Shakti, and Ganesh shrines." },
    Ghat: { eyebrow: "ALONG THE GANGA", title: "Featured <em>Ghats</em>", subtitle: "Sunrise yoga at Assi, evening Ganga Aarti at Dashashwamedh, and serene riverfronts." },
    Heritage: { eyebrow: "HISTORY & CULTURE", title: "Heritage & <em>Hidden Lanes</em>", subtitle: "Explore Sarnath, ancient stepwells, Banarasi silk lanes, museums, and historic forts." },
    Food: { eyebrow: "TASTE OF BANARAS", title: "Food & <em>Flavours</em>", subtitle: "Legendary morning kachori-sabzi, tamatar chaat, winter malaiyo, kulhad lassi, and paan." }
  },
  hi: {
    all: { eyebrow: "संपूर्ण काशी निर्देशिका", title: "सभी <em>प्रमुख स्थान</em>", subtitle: "काशी के सभी {places} चुनिंदा मंदिर, घाट, ऐतिहासिक विरासत और प्रसिद्ध बनारसी स्वाद।" },
    Temple: { eyebrow: "पावन देवालय", title: "काशी के <em>मंदिर</em>", subtitle: "श्री काशी विश्वनाथ ज्योतिर्लिंग से लेकर प्राचीन शिव, शक्ति और गणेश मंदिरों के दर्शन।" },
    Ghat: { eyebrow: "गंगा तट के किनारे", title: "प्रमुख <em>घाट</em>", subtitle: "अस्सी घाट पर सुबह-ए-बनारस, दशाश्वमेध की संध्या आरती और शांत गंगा तट।" },
    Heritage: { eyebrow: "इतिहास और संस्कृति", title: "विरासत और <em>पुरानी गलियाँ</em>", subtitle: "सारनाथ, प्राचीन कुंड, बनारसी सिल्क की गलियाँ, संग्रहालय और ऐतिहासिक किले।" },
    Food: { eyebrow: "बनारस का स्वाद", title: "प्रसिद्ध <em>खान-पान</em>", subtitle: "सुबह की खस्ता कचौड़ी-सब्ज़ी, टमाटर चाट, सर्दियों की मलइयो, कुल्हड़ लस्सी और बनारसी पान।" }
  }
};

// ==========================================
// STORAGE & STATE
// ==========================================

function getStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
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

let themeMode = getStored("uk_theme", "light");
function applyTheme(mode) {
  themeMode = mode === "dark" ? "dark" : "light";
  document.documentElement.classList.toggle("dark", themeMode === "dark");
  saveStored("uk_theme", themeMode);
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = themeMode === "dark" ? "☀️" : "🌙";
}
function toggleTheme() {
  applyTheme(themeMode === "dark" ? "light" : "dark");
}

let favourites = getStored("uk_favourites", []);
let currentLanguage = getStored("uk_language", "en");
let activeCatalogCategory = "all";
let activeQuickFilter = "all";
let activeAudioPlaceId = null;
let lastModalTrigger = null;

function fillCounts(text) {
  return String(text)
    .replace(/\{places\}/g, destinations.length)
    .replace(/\{ghats\}/g, all84Ghats.length);
}

function t(key) {
  return fillCounts(translations[currentLanguage]?.[key] || translations.en[key] || "");
}

function updateDataCounts() {
  const counts = { places: destinations.length, ghats: all84Ghats.length };
  document.querySelectorAll("[data-count]").forEach(el => {
    const value = counts[el.dataset.count];
    if (value !== undefined) el.textContent = value;
  });
}

function getPlaceName(place) {
  return currentLanguage === "hi" && place.nameHi ? place.nameHi : place.name;
}

function getPlaceDesc(place) {
  return currentLanguage === "hi" && place.descHi ? place.descHi : place.description;
}

function getPlaceThumb(place) {
  return place.image || "images/default-kashi.jpg";
}

function getCategoryLabel(cat) {
  return currentLanguage === "hi" ? (categoryLabelsHi[cat] || cat) : cat;
}

// ==========================================
// SHAREABLE TRAIL URL LOADER (?trail=11,32,10)
// ==========================================

function loadTrailFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const trailParam = params.get("trail");
  if (!trailParam) return;

  const validIds = new Set(destinations.map(d => d.id));
  const parsed = trailParam
    .split(",")
    .map(n => Number(n.trim()))
    .filter(id => validIds.has(id));

  if (parsed.length) {
    favourites = [...new Set(parsed)];
    saveStored("uk_favourites", favourites);
  }
}

// ==========================================
// CURATED 1-CLICK TRAILS (INDEX PAGE)
// ==========================================

function renderCuratedTrails() {
  const grid = document.getElementById("curatedTrailsGrid");
  if (!grid) return;

  const isHi = currentLanguage === "hi";
  grid.innerHTML = curatedTrails.map(trail => `
    <article class="curated-trail-card">
      <span class="curated-trail-meta">${trail.ids.length} ${t("trailStopsLabel")} • ${isHi ? trail.timeHi : trail.timeEn}</span>
      <h3>${isHi ? trail.titleHi : trail.titleEn}</h3>
      <p>${isHi ? trail.descHi : trail.descEn}</p>
      <button type="button" class="btn btn-outline curated-load-btn" data-load-trail="${trail.key}">
        ${t("loadTrailBtn")}
      </button>
    </article>
  `).join("");
}

function loadCuratedTrail(key, buttonEl) {
  const trail = curatedTrails.find(item => item.key === key);
  if (!trail) return;

  favourites = [...trail.ids];
  saveStored("uk_favourites", favourites);
  syncTrailUrl();
  renderFavourites();
  filterCatalog();

  if (buttonEl) {
    const original = t("loadTrailBtn");
    buttonEl.textContent = t("trailLoadedFeedback");
    setTimeout(() => {
      buttonEl.textContent = original;
    }, 1600);
  }

  document.getElementById("favouritesList")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

// ==========================================
// CATEGORY COUNTS, QUICK FILTERS & CATALOG
// ==========================================

function updateCategoryCounts() {
  const counts = {
    all: destinations.length,
    Temple: destinations.filter(p => p.category === "Temple").length,
    Ghat: destinations.filter(p => p.category === "Ghat").length,
    Heritage: destinations.filter(p => p.category === "Heritage").length,
    Food: destinations.filter(p => p.category === "Food").length
  };

  document.querySelectorAll("[data-cat-count]").forEach(el => {
    const cat = el.dataset.catCount;
    const labelEn = cat === "Temple" ? "Temples" : cat === "Ghat" ? "Featured Ghats" : cat === "Heritage" ? "Heritage Spots" : "Food Stops";
    const labelHi = cat === "Temple" ? "मंदिर" : cat === "Ghat" ? "प्रमुख घाट" : cat === "Heritage" ? "विरासत स्थल" : "स्वाद ठिकाने";
    el.textContent = `${counts[cat]} ${currentLanguage === "hi" ? labelHi : labelEn}`;
  });

  document.querySelectorAll("[data-cat-pill-count]").forEach(el => {
    const cat = el.dataset.catPillCount;
    el.textContent = `(${counts[cat]})`;
  });
}

function renderQuickFilters() {
  const toolbar = document.querySelector(".toolbar");
  if (!toolbar || !document.getElementById("destinationGrid")) return;

  let container = document.getElementById("quickFilters");
  if (!container) {
    container = document.createElement("div");
    container.id = "quickFilters";
    container.className = "quick-filters";
    toolbar.insertAdjacentElement("afterend", container);
  }

  const options = [
    { key: "all", label: t("qfAll") },
    { key: "morning", label: t("qfMorning") },
    { key: "evening", label: t("qfEvening") },
    { key: "oldcity", label: t("qfOldCity") },
    { key: "sarnathBhu", label: t("qfSarnathBhu") }
  ];

  container.innerHTML = options.map(opt => `
    <button type="button"
      class="quick-filter-chip ${activeQuickFilter === opt.key ? "active" : ""}"
      data-quick-filter="${opt.key}">
      ${opt.label}
    </button>
  `).join("");
}

function matchesQuickFilter(place, filterKey) {
  if (filterKey === "all") return true;
  const timeText = (place.time || "").toLowerCase();
  const locText = `${place.name} ${place.map} ${place.description}`.toLowerCase();

  if (filterKey === "morning") {
    return /(3:00 am|4:00 am|4:30 am|5:00 am|5:30 am|6:00 am|6:30 am|7:00 am|7:30 am|sunrise|morning|subah)/i.test(timeText + " " + locText);
  }
  if (filterKey === "evening") {
    return /(evening|sunset|aarti|4:00 pm|9:30 pm|10:00 pm|10:30 pm|11:00 pm|24 hours)/i.test(timeText);
  }
  if (filterKey === "oldcity") {
    return /(ghat|vishwanath|godowlia|chowk|thatheri|kachori|daranagar|sonarpura|madanpura|kabir|bhadaini|luxa|kamachha|dashashwamedh|manikarnika)/i.test(locText);
  }
  if (filterKey === "sarnathBhu") {
    return /(sarnath|bhu|lanka|umaraha|ramnagar|chunar|kaithi|seer goverdhanpur|kandwa|madhopur|cantonment)/i.test(locText);
  }
  return true;
}

function renderDestinations(list) {
  const grid = document.getElementById("destinationGrid");
  if (!grid) return;

  grid.innerHTML = "";
  if (!list.length) {
    grid.innerHTML = `<p class="empty-state">${t("noPlacesFound")}</p>`;
    return;
  }

  list.forEach(place => {
    const isAdded = favourites.includes(place.id);
    const isPlaying = activeAudioPlaceId === place.id;
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.map)}`;
    const card = document.createElement("article");
    card.className = "destination-card";

    card.innerHTML = `
      <div class="destination-image">
        <img class="destination-photo"
          src="${getPlaceThumb(place)}"
          alt="${getPlaceName(place)}"
          width="480" height="360"
          loading="lazy"
          decoding="async"
          onerror="this.onerror=null;this.src='images/default-kashi.jpg';">
        <span class="destination-tag">${getCategoryLabel(place.category)}</span>
        <button class="fav-btn ${isAdded ? "active" : ""}" data-fav="${place.id}" aria-label="Toggle trail">
          ${isAdded ? "✓" : "+"}
        </button>
      </div>

      <div class="destination-info">
        <h3>${getPlaceName(place)}</h3>
        <p>${getPlaceDesc(place)}</p>
        <div class="destination-meta">◷ ${place.time}</div>
        <div class="destination-actions">
          <button class="trail-toggle-btn ${isAdded ? "added" : ""}" data-fav="${place.id}">
            ${isAdded ? t("addedToTrail") : t("addToTrail")}
          </button>
          <div class="card-secondary-actions">
            <a href="${mapUrl}" target="_blank" rel="noopener">${t("mapShort")}</a>
            <button type="button" class="${isPlaying ? "playing" : ""}" data-audio="${place.id}">
              ${isPlaying ? t("stopShort") : t("listenShort")}
            </button>
            <button type="button" data-share="${place.id}" aria-label="${t("shareShort")}">
              ${t("shareShort")}
            </button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function filterCatalog() {
  const grid = document.getElementById("destinationGrid");
  if (!grid) return;

  const query = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  const filtered = destinations.filter(place => {
    const matchesCategory = activeCatalogCategory === "all" || place.category === activeCatalogCategory;
    const matchesQuick = matchesQuickFilter(place, activeQuickFilter);
    const matchesQuery =
      place.name.toLowerCase().includes(query) ||
      (place.nameHi && place.nameHi.toLowerCase().includes(query)) ||
      place.description.toLowerCase().includes(query) ||
      (place.descHi && place.descHi.toLowerCase().includes(query));
    return matchesCategory && matchesQuick && matchesQuery;
  });

  renderDestinations(filtered);
}

function setCatalogCategory(category) {
  const valid = ["all", "Temple", "Ghat", "Heritage", "Food"];
  activeCatalogCategory = valid.includes(category) ? category : "all";

  const meta = catalogMeta[currentLanguage][activeCatalogCategory];
  const eyebrowEl = document.getElementById("catalogEyebrow");
  const titleEl = document.getElementById("catalogTitle");
  const subtitleEl = document.getElementById("catalogSubtitle");

  if (eyebrowEl) eyebrowEl.textContent = meta.eyebrow;
  if (titleEl) titleEl.innerHTML = meta.title;
  if (subtitleEl) subtitleEl.textContent = fillCounts(meta.subtitle);

  document.querySelectorAll(".cat-pill").forEach(pill => {
    pill.classList.toggle("active", pill.dataset.cat === activeCatalogCategory);
  });

  if (!document.body.dataset.category && window.history && window.history.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.set("category", activeCatalogCategory);
    window.history.replaceState({}, "", url);
  }

  renderQuickFilters();
  filterCatalog();
}

function initCatalogPage() {
  if (!document.getElementById("destinationGrid")) return;
  const fixedCategory = document.body.dataset.category;
  const params = new URLSearchParams(window.location.search);
  setCatalogCategory(fixedCategory || params.get("category") || "all");

  document.getElementById("searchInput")?.addEventListener("input", filterCatalog);
  document.querySelectorAll("button.cat-pill").forEach(pill => {
    pill.addEventListener("click", () => setCatalogCategory(pill.dataset.cat));
  });
}

// ==========================================
// TRAIL / FAVOURITES + ROUTE MAP + SHARE + WHATSAPP + EXPORT
// ==========================================

function syncTrailUrl() {
  if (!window.history || !window.history.replaceState) return;
  try {
    const url = new URL(window.location.href);
    if (favourites.length) {
      url.searchParams.set("trail", favourites.join(","));
    } else {
      url.searchParams.delete("trail");
    }
    window.history.replaceState({}, "", url);
  } catch (error) {
    // URL update is optional. The trail still works without it.
  }
}

let toastTimer = null;
function showToast(message) {
  let toast = document.getElementById("ukToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "ukToast";
    toast.className = "uk-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3400);
}

function sharePlace(id) {
  const place = destinations.find(p => p.id === id);
  if (!place) return;
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place.map);
  const message = t("shareMsg")
    .replace("{name}", getPlaceName(place))
    .replace("{time}", place.time)
    .replace("{map}", mapUrl);
  window.open(getWhatsAppShareLink(message), "_blank", "noopener");
}

function getOrderedSavedPlaces() {
  return favourites
    .map(id => destinations.find(place => place.id === id))
    .filter(Boolean);
}

function toggleFavourite(id) {
  if (favourites.includes(id)) {
    favourites = favourites.filter(item => item !== id);
  } else {
    favourites.push(id);
  }
  saveStored("uk_favourites", favourites);
  syncTrailUrl();
  filterCatalog();
  renderFavourites();
}

function renderFavourites() {
  const container = document.getElementById("favouritesList");
  const trailActions = document.getElementById("trailActions");
  const floatingBar = document.getElementById("floatingTrailBar");
  const floatingCount = document.getElementById("floatingTrailCount");
  const savedPlaces = getOrderedSavedPlaces();

  if (floatingBar && floatingCount) {
    if (savedPlaces.length > 0) {
      floatingBar.style.display = "flex";
      document.body.classList.add("has-trail-bar");
      floatingCount.textContent = currentLanguage === "hi"
        ? `${savedPlaces.length} स्थान ट्रेल में जुड़े`
        : `${savedPlaces.length} ${savedPlaces.length === 1 ? "Place" : "Places"} in trail`;
    } else {
      floatingBar.style.display = "none";
      document.body.classList.remove("has-trail-bar");
    }
  }

  if (!container) return;

  if (!savedPlaces.length) {
    container.innerHTML = `<p class="empty-state">${t("emptyTrail")}</p>`;
    if (trailActions) trailActions.style.display = "none";
    return;
  }

  container.innerHTML = savedPlaces.map((place, index) => `
    <div class="favourite-chip">
      <span>${index + 1}. ${getPlaceName(place)}</span>
      <button data-remove="${place.id}" aria-label="Remove"
        style="background:none;border:0;color:#e77b73;margin-left:10px;font-size:16px;">×</button>
    </div>
  `).join("");

  if (trailActions) trailActions.style.display = "flex";
}

function redirectToWhatsAppTrail() {
  const savedPlaces = getOrderedSavedPlaces();
  if (!savedPlaces.length) return;

  const placesListText = savedPlaces
    .map((place, i) => `${i + 1}. ${getPlaceName(place)} (${getCategoryLabel(place.category)})`)
    .join("\n");

  const message =
    `Namaste Unseen Kashi!\n\n` +
    `Mujhe Kashi mein yeh-yeh jagah ghoomni hain:\n\n` +
    `${placesListText}\n\n` +
    `Kripya batayein ki in sab jagahon ko cover karne mein kitna time lagega, best route kya hoga, aur guided tour / stay ke kya options hain?`;

  window.open(getWhatsAppLink(message), "_blank", "noopener");
}

function openFullMapRoute() {
  const savedPlaces = getOrderedSavedPlaces();
  if (!savedPlaces.length) return;

  if (savedPlaces.length === 1) {
    window.open(
      "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(savedPlaces[0].map),
      "_blank",
      "noopener"
    );
    return;
  }

  // Google Maps supports up to 10 stops cleanly in /dir/ URLs
  if (savedPlaces.length > 10) showToast(t("routeLimitNote"));
  const routeStops = savedPlaces.slice(0, 10).map(p => encodeURIComponent(p.map)).join("/");
  window.open("https://www.google.com/maps/dir/" + routeStops, "_blank", "noopener");
}

function copyTrailLink() {
  const savedPlaces = getOrderedSavedPlaces();
  if (!savedPlaces.length) return;

  const baseUrl = window.location.href.split("?")[0].split("#")[0];
  const indexUrl = baseUrl.endsWith(".html")
    ? baseUrl.replace(/[^/]+\.html$/, "index.html")
    : baseUrl;
  const shareUrl = `${indexUrl}?trail=${savedPlaces.map(p => p.id).join(",")}#trail`;

  const btn = document.getElementById("copyTrailLink");
  const showCopied = () => {
    if (!btn) return;
    btn.textContent = t("copiedTrailLinkBtn");
    setTimeout(() => {
      btn.textContent = t("copyTrailLinkBtn");
    }, 2000);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareUrl).then(showCopied).catch(() => {
      window.prompt("Copy your Kashi Trail link:", shareUrl);
    });
  } else {
    window.prompt("Copy your Kashi Trail link:", shareUrl);
  }
}

function exportGuide() {
  const guide = document.getElementById("printGuide");
  const savedPlaces = getOrderedSavedPlaces();
  if (!guide || !savedPlaces.length) return;

  const isHi = currentLanguage === "hi";
  const dateStr = new Date().toLocaleDateString(isHi ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  guide.innerHTML = `
    <div class="print-head">
      <p class="print-brand">ॐ UNSEEN KASHI</p>
      <h1>${t("printGuideTitle")}</h1>
      <p class="print-meta">${savedPlaces.length} ${t("printGuideStops")} · ${t("printGuidePrepared")} ${dateStr}</p>
      <p class="print-note">${t("printGuideNote")} +${WHATSAPP_NUMBER}</p>
    </div>
    <ol class="print-stops">
      ${savedPlaces.map(place => `
        <li>
          <h2>${getPlaceName(place)}</h2>
          <p class="print-meta">${getCategoryLabel(place.category)} · ◷ ${place.time}</p>
          <p>${getPlaceDesc(place)}</p>
          <p class="print-map">${t("printGuideMapLabel")} https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(place.map)}</p>
        </li>
      `).join("")}
    </ol>
    <div class="print-foot">${t("printGuideFooter")}</div>
  `;

  document.body.classList.add("has-print-guide");
  window.addEventListener("afterprint", () => {
    document.body.classList.remove("has-print-guide");
  }, { once: true });
  window.print();
}

function exportCalendar() {
  const savedPlaces = getOrderedSavedPlaces();
  if (!savedPlaces.length) return;

  const pad = (n) => String(n).padStart(2, "0");
  const toIcsDate = (d) =>
    d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + "T" + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + "00Z";

  // Build an all-day-ish schedule starting 06:00 IST, 90 min per stop.
  const base = new Date();
  base.setHours(6, 0, 0, 0);
  let cursor = new Date(base.getTime());

  const events = savedPlaces.map((place, idx) => {
    const start = new Date(cursor.getTime());
    const end = new Date(cursor.getTime() + 90 * 60 * 1000);
    cursor = new Date(end.getTime() + 15 * 60 * 1000);
    const uid = `kashi-trail-${place.id}-${Date.now()}@unseenkashi`;
    const desc = (getPlaceDesc(place) || "").replace(/\n/g, " ") + "\nMap: https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place.map);
    return [
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${toIcsDate(new Date())}`,
      `DTSTART:${toIcsDate(start)}`,
      `DTEND:${toIcsDate(end)}`,
      `SUMMARY:${getPlaceName(place)}`,
      `LOCATION:${place.map}`,
      `DESCRIPTION:${desc.replace(/,/g, "\\,").replace(/;/g, "\\;")}`,
      "END:VEVENT"
    ].join("\r\n");
  });

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Unseen Kashi//Trail//EN",
    "CALSCALE:GREGORIAN",
    ...events,
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "kashi-trail.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.getElementById("exportCalendar")?.addEventListener("click", exportCalendar);

document.getElementById("sendTrailWhatsapp")?.addEventListener("click", redirectToWhatsAppTrail);
document.getElementById("floatingWhatsappBtn")?.addEventListener("click", redirectToWhatsAppTrail);
document.getElementById("openRouteMap")?.addEventListener("click", openFullMapRoute);
document.getElementById("copyTrailLink")?.addEventListener("click", copyTrailLink);
document.getElementById("exportGuide")?.addEventListener("click", exportGuide);
document.getElementById("clearTrail")?.addEventListener("click", () => {
  favourites = [];
  saveStored("uk_favourites", favourites);
  syncTrailUrl();
  filterCatalog();
  renderFavourites();
});

// ==========================================
// GHATS TIMELINE & MODAL (ENGLISH + HINDI)
// ==========================================

function renderGhatTimeline(filterText = "") {
  const container = document.getElementById("ghatTimeline");
  if (!container) return;

  const query = filterText.trim().toLowerCase();
  const html = all84Ghats
    .map((ghat, idx) => ({ ...ghat, num: String(idx + 1).padStart(2, "0"), originalIdx: idx }))
    .filter(g =>
      g.name.toLowerCase().includes(query) ||
      (g.nameHi && g.nameHi.toLowerCase().includes(query)) ||
      g.zone.toLowerCase().includes(query)
    )
    .map((ghat, i, arr) => `
      <button type="button" class="ghat-pill" data-ghat-index="${ghat.originalIdx}">
        <span>${ghat.num}.</span> ${currentLanguage === "hi" ? ghat.nameHi : ghat.name}
      </button>${i < arr.length - 1 ? '<span class="ghat-arrow">→</span>' : ""}
    `)
    .join("");

  container.innerHTML = html || `<p class="empty-state">${t("noGhatsFound")}</p>`;
}

function openGhatModal(index) {
  const ghat = all84Ghats[index];
  const modal = document.getElementById("ghatModal");
  if (!ghat || !modal) return;

  if (!document.getElementById("ghatListModal")?.classList.contains("open")) {
    lastModalTrigger = document.activeElement;
  }

  const stepNum = String(index + 1).padStart(2, "0");
  const ghatDisplayName = currentLanguage === "hi" ? ghat.nameHi : ghat.name;
  const zoneDisplay = currentLanguage === "hi" ? (zoneLabelsHi[ghat.zone] || ghat.zone) : ghat.zone;
  const descDisplay = currentLanguage === "hi"
    ? (ghat.descHi || `${ghat.nameHi} काशी के ${all84Ghats.length} पवित्र घाटों में से एक है, जो ${zoneDisplay} में स्थित है।`)
    : ghat.desc;

  document.getElementById("modalOrder").textContent = currentLanguage === "hi"
    ? `घाट #${stepNum} / ${all84Ghats.length} • दक्षिण से उत्तर`
    : `GHAT #${stepNum} OF ${all84Ghats.length} • SOUTH TO NORTH`;

  document.getElementById("modalTitle").textContent = ghatDisplayName;
  document.getElementById("modalZone").textContent = zoneDisplay;
  document.getElementById("modalDesc").textContent = descDisplay;
  document.getElementById("modalBestTime").textContent = `◷ ${t("bestTimeLabel")}: ${ghat.time}`;

  const addBtn = document.getElementById("modalAddTrail");
  if (ghat.destId) {
    addBtn.textContent = favourites.includes(ghat.destId) ? t("addedToTrail") : t("addToTrail");
    addBtn.onclick = () => {
      toggleFavourite(ghat.destId);
      addBtn.textContent = favourites.includes(ghat.destId) ? t("addedToTrail") : t("addToTrail");
    };
  } else {
    addBtn.textContent = t("askOnWa");
    addBtn.onclick = () => {
      const msg = `Namaste Unseen Kashi! Mujhe Ghat #${stepNum} (${ghatDisplayName}) ke baare mein jaankari chahiye.`;
      window.open(getWhatsAppLink(msg), "_blank", "noopener");
    };
  }

  document.getElementById("modalMapLink").href =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ghat.name + ", Varanasi")}`;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("closeGhatModal")?.focus();
}

function closeGhatModal() {
  const modal = document.getElementById("ghatModal");
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");

  const listModal = document.getElementById("ghatListModal");
  if (listModal?.classList.contains("open")) {
    // The ghat list is still open behind the detail pop-up.
    document.getElementById("ghatSearchInput")?.focus();
    return;
  }

  document.body.style.overflow = "";
  if (lastModalTrigger && document.body.contains(lastModalTrigger)) {
    lastModalTrigger.focus();
  }
  lastModalTrigger = null;
}

function openGhatListModal() {
  const modal = document.getElementById("ghatListModal");
  if (!modal) return;
  lastModalTrigger = document.activeElement;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const search = document.getElementById("ghatSearchInput");
  if (search) {
    search.value = "";
    renderGhatTimeline();
  }
  search?.focus();
}

function closeGhatListModal() {
  const modal = document.getElementById("ghatListModal");
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastModalTrigger && document.body.contains(lastModalTrigger)) {
    lastModalTrigger.focus();
  }
  lastModalTrigger = null;
}

document.getElementById("ghatSearchInput")?.addEventListener("input", e => renderGhatTimeline(e.target.value));
document.getElementById("openGhatListBtn")?.addEventListener("click", openGhatListModal);
document.getElementById("closeGhatListModal")?.addEventListener("click", closeGhatListModal);

// ==========================================
// LANGUAGE SWITCHER (TRANSLATES ENTIRE SITE)
// ==========================================

function updateLanguage() {
  document.documentElement.lang = currentLanguage === "hi" ? "hi" : "en";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[currentLanguage][key]) {
      el.innerHTML = fillCounts(translations[currentLanguage][key]);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (translations[currentLanguage][key]) {
      el.placeholder = fillCounts(translations[currentLanguage][key]);
    }
  });

  const audioSelect = document.getElementById("audioLanguage");
  if (audioSelect) {
    audioSelect.value = currentLanguage === "hi" ? "hi-IN" : "en-IN";
  }

  const toggleBtn = document.getElementById("languageToggle");
  if (toggleBtn) {
    toggleBtn.textContent = currentLanguage === "en" ? "हिंदी" : "English";
  }

  saveStored("uk_language", currentLanguage);

  updateCategoryCounts();
  renderCuratedTrails();
  renderFavourites();
  renderReviews();
  renderTodayStrip();
  renderGhatTimeline(document.getElementById("ghatSearchInput")?.value || "");
  if (document.getElementById("destinationGrid")) {
    setCatalogCategory(activeCatalogCategory);
  }

  document.dispatchEvent(new CustomEvent("uk:language"));
}

document.getElementById("languageToggle")?.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "hi" : "en";
  updateLanguage();
});

// ==========================================
// AUDIO GUIDE (WITH PLAY/STOP TOGGLE), MOBILE NAV & GLOBAL EVENTS
// ==========================================

function updateAudioButtonsUI() {
  document.querySelectorAll("[data-audio]").forEach(btn => {
    const isPlaying = Number(btn.dataset.audio) === activeAudioPlaceId;
    btn.classList.toggle("playing", isPlaying);
    btn.textContent = isPlaying ? t("stopShort") : t("listenShort");
  });
}

function stopSpeech() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  activeAudioPlaceId = null;
  updateAudioButtonsUI();
}

function speak(text, placeId = null) {
  if (!("speechSynthesis" in window)) {
    alert("Speech is not supported by this browser.");
    return;
  }

  if (placeId !== null && activeAudioPlaceId === placeId && window.speechSynthesis.speaking) {
    stopSpeech();
    return;
  }

  window.speechSynthesis.cancel();
  activeAudioPlaceId = placeId;
  updateAudioButtonsUI();

  const message = new SpeechSynthesisUtterance(text);
  message.lang = currentLanguage === "hi" ? "hi-IN" : (document.getElementById("audioLanguage")?.value || "en-IN");
  message.rate = 0.9;
  message.onend = () => {
    activeAudioPlaceId = null;
    updateAudioButtonsUI();
  };
  message.onerror = () => {
    activeAudioPlaceId = null;
    updateAudioButtonsUI();
  };
  window.speechSynthesis.speak(message);
}

document.getElementById("playAudio")?.addEventListener("click", () => {
  const language = document.getElementById("audioLanguage")?.value || "en-IN";
  const story = language === "hi-IN"
    ? "काशी भारत के सबसे ऐतिहासिक और सांस्कृतिक शहरों में से एक है। गंगा के किनारे बसा यह शहर अपने घाटों, मंदिरों, संगीत और परंपराओं के लिए प्रसिद्ध है।"
    : "Welcome to Kashi, also known as Varanasi and Banaras. Along the sacred Ganga, discover ancient traditions, historic ghats, temples, music and the vibrant life of this remarkable city.";
  speak(story, null);
});

document.getElementById("stopAudio")?.addEventListener("click", stopSpeech);

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop?.classList.toggle("show", window.scrollY > 450);
});
backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  const detail = document.getElementById("ghatModal");
  if (detail?.classList.contains("open")) closeGhatModal();
  else closeGhatListModal();
});

document.addEventListener("click", event => {
  const favButton = event.target.closest("[data-fav]");
  if (favButton) toggleFavourite(Number(favButton.dataset.fav));

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) toggleFavourite(Number(removeButton.dataset.remove));

  const loadTrailBtn = event.target.closest("[data-load-trail]");
  if (loadTrailBtn) loadCuratedTrail(loadTrailBtn.dataset.loadTrail, loadTrailBtn);

  const quickFilterBtn = event.target.closest("[data-quick-filter]");
  if (quickFilterBtn) {
    activeQuickFilter = quickFilterBtn.dataset.quickFilter;
    renderQuickFilters();
    filterCatalog();
  }

  const audioButton = event.target.closest("[data-audio]");
  if (audioButton) {
    const id = Number(audioButton.dataset.audio);
    const place = destinations.find(p => p.id === id);
    if (place) speak(getPlaceName(place) + ". " + getPlaceDesc(place), id);
  }

  if (event.target.id === "ghatListModal") closeGhatListModal();
  const stepCard = event.target.closest("[data-ghat-index]");
  if (stepCard) openGhatModal(Number(stepCard.dataset.ghatIndex));

  const shareButton = event.target.closest("[data-share]");
  if (shareButton) sharePlace(Number(shareButton.dataset.share));

  if (event.target.id === "closeGhatModal" || event.target.id === "ghatModal") {
    closeGhatModal();
  }
});

// ==========================================
// TODAY IN KASHI STRIP (SHORT WEATHER + SUN TIMES)
// ==========================================

let todayWeatherData = null;

function todayWeatherLabel(code) {
  const hi = currentLanguage === "hi";
  const c = Number(code);
  if (c === 0) return hi ? "साफ़" : "Clear";
  if (c <= 2) return hi ? "हल्के बादल" : "Partly cloudy";
  if (c === 3) return hi ? "बादल छाए" : "Overcast";
  if (c === 45 || c === 48) return hi ? "कोहरा" : "Fog";
  if (c >= 51 && c <= 57) return hi ? "बूँदाबाँदी" : "Drizzle";
  if (c >= 61 && c <= 67) return hi ? "बारिश" : "Rain";
  if (c >= 71 && c <= 77) return hi ? "बर्फ़" : "Snow";
  if (c >= 80 && c <= 82) return hi ? "बारिश के झोंके" : "Rain showers";
  if (c >= 95) return hi ? "आंधी और बिजली" : "Thunderstorm";
  return hi ? "मौसम" : "Weather";
}

function formatIstClock(iso) {
  const time = String(iso || "").slice(11, 16);
  if (!/^\d{2}:\d{2}$/.test(time)) return "–";
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

function getAartiTimeText() {
  const month = new Date().getMonth();
  const isWinter = month >= 9 || month <= 1;
  return t(isWinter ? "todayAartiWinter" : "todayAartiSummer");
}

function renderTodayStrip() {
  const strip = document.getElementById("today");
  if (!strip) return;

  const dateEl = document.getElementById("todayDate");
  const aartiEl = document.getElementById("todayAarti");
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString(currentLanguage === "hi" ? "hi-IN" : "en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
  }
  if (aartiEl) aartiEl.textContent = `${t("todayAarti")}: ${getAartiTimeText()}`;

  const weatherEl = document.getElementById("todayWeather");
  const riseEl = document.getElementById("todaySunrise");
  const setEl = document.getElementById("todaySunset");
  if (weatherEl) {
    if (todayWeatherData) {
      const temp = Math.round(todayWeatherData.current.temperature_2m);
      weatherEl.textContent = `${temp}°C · ${todayWeatherLabel(todayWeatherData.current.weather_code)}`;
    } else {
      weatherEl.textContent = weatherEl.dataset.error === "1" ? t("todayWeatherError") : "…";
    }
  }
  if (todayWeatherData && todayWeatherData.daily) {
    if (riseEl) riseEl.textContent = formatIstClock(todayWeatherData.daily.sunrise?.[0]);
    if (setEl) setEl.textContent = formatIstClock(todayWeatherData.daily.sunset?.[0]);
  }
}

async function initTodayStrip() {
  const strip = document.getElementById("today");
  if (!strip) return;
  renderTodayStrip();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=25.3109&longitude=83.0107" +
      "&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=Asia%2FKolkata&forecast_days=1",
      { signal: controller.signal }
    );
    if (!res.ok) throw new Error("Weather HTTP " + res.status);
    const data = await res.json();
    if (data && data.current && data.daily) todayWeatherData = data;
  } catch (error) {
    todayWeatherData = null;
    const weatherEl = document.getElementById("todayWeather");
    if (weatherEl) weatherEl.dataset.error = "1";
  } finally {
    clearTimeout(timer);
  }
  renderTodayStrip();
}

// ==========================================
// REVIEWS SECTION
// ==========================================

// Published reviews are shown to every visitor.
// To publish a review, add an item here, for example:
// { name: "Ananya", rating: 5, text: "The ghat walk at sunrise was unforgettable.", date: "December 2026" }
const publishedReviews = [];

let sheetReviews = null;
let sheetRequestId = 0;

// Load public reviews from the Google Sheet through a script tag (JSONP).
// This works from a static site without CORS problems.
function loadSheetReviews(callback) {
  if (!REVIEWS_SHEET_URL) return;
  const requestId = ++sheetRequestId;
  const cbName = "__ukReviewsCb" + requestId;
  const script = document.createElement("script");
  let finished = false;
  const finish = data => {
    if (finished) return;
    finished = true;
    script.remove();
    try { delete window[cbName]; } catch (e) { window[cbName] = undefined; }
    if (requestId !== sheetRequestId) return;
    if (data && Array.isArray(data.reviews)) {
      sheetReviews = data.reviews;
      renderReviews();
      if (typeof callback === "function") callback(sheetReviews);
    } else if (typeof callback === "function") {
      callback(null);
    }
  };
  window[cbName] = data => finish(data);
  script.onerror = () => finish(null);
  script.src = REVIEWS_SHEET_URL + (REVIEWS_SHEET_URL.indexOf("?") === -1 ? "?" : "&") + "callback=" + cbName;
  document.head.appendChild(script);
  setTimeout(() => finish(null), 12000);
}

function postReviewToSheet(review) {
  if (!REVIEWS_SHEET_URL) return;
  try {
    fetch(REVIEWS_SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ name: review.name, rating: review.rating, text: review.text })
    }).catch(() => {});
  } catch (e) {}
}

function getLocalReviews() {
  const saved = getStored("uk_reviews", []);
  return Array.isArray(saved) ? saved : [];
}

function formatReviewDate(value) {
  const raw = String(value || "");
  const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return raw;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return date.toLocaleDateString(currentLanguage === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function getStarString(rating) {
  const value = Math.max(1, Math.min(5, Math.round(Number(rating) || 1)));
  return "★".repeat(value) + "☆".repeat(5 - value);
}

function renderReviews() {
  const list = document.getElementById("reviewsList");
  const summary = document.getElementById("reviewsSummary");
  if (!list) return;

  const sheetMode = Boolean(REVIEWS_SHEET_URL);
  const showSheetReviews = sheetMode && Array.isArray(sheetReviews);
  const allReviews = showSheetReviews
    ? [...sheetReviews.map(r => ({ ...r, fromSheet: true })), ...publishedReviews]
    : [...getLocalReviews().map(r => ({ ...r, local: true })), ...publishedReviews];

  if (summary) {
    summary.innerHTML = "";
    if (allReviews.length) {
      const total = allReviews.reduce((sum, review) => sum + (Number(review.rating) || 0), 0);
      const average = total / allReviews.length;
      const box = document.createElement("div");
      box.className = "reviews-average";
      const score = document.createElement("strong");
      score.textContent = average.toFixed(1);
      const meta = document.createElement("div");
      const stars = document.createElement("span");
      stars.className = "review-stars";
      stars.setAttribute("aria-hidden", "true");
      stars.textContent = getStarString(average);
      const count = document.createElement("small");
      count.textContent = `${t("reviewAverage")} · ${allReviews.length} ${allReviews.length === 1 ? t("reviewCountOne") : t("reviewCountMany")}`;
      meta.appendChild(stars);
      meta.appendChild(count);
      box.appendChild(score);
      box.appendChild(meta);
      summary.appendChild(box);
    } else {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = t("reviewNoRating");
      summary.appendChild(empty);
    }
  }

  list.innerHTML = "";
  if (!allReviews.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = t("reviewNoReviews");
    list.appendChild(empty);
    return;
  }

  allReviews.forEach(review => {
    const card = document.createElement("article");
    card.className = "review-card";

    const head = document.createElement("div");
    head.className = "review-head";
    const avatar = document.createElement("span");
    avatar.className = "review-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = String(review.name || "?").trim().charAt(0).toUpperCase() || "?";
    const who = document.createElement("div");
    const nameEl = document.createElement("strong");
    nameEl.textContent = review.name || "Traveller";
    who.appendChild(nameEl);
    if (review.date) {
      const dateEl = document.createElement("small");
      dateEl.textContent = formatReviewDate(review.date);
      who.appendChild(dateEl);
    }
    head.appendChild(avatar);
    head.appendChild(who);
    card.appendChild(head);

    const stars = document.createElement("div");
    stars.className = "review-stars";
    stars.setAttribute("aria-label", review.rating + " out of 5");
    stars.textContent = getStarString(review.rating);
    card.appendChild(stars);

    const text = document.createElement("p");
    text.textContent = review.text || "";
    card.appendChild(text);

    if (review.local) {
      const tag = document.createElement("small");
      tag.className = "review-local-tag";
      tag.textContent = t("reviewThatsYou");
      card.appendChild(tag);
    }
    list.appendChild(card);
  });
}

function initReviewForm() {
  const form = document.getElementById("reviewForm");
  if (!form) return;

  const starInput = document.getElementById("starInput");
  const status = document.getElementById("reviewStatus");
  const waLink = document.getElementById("reviewWaSend");
  const nameInput = document.getElementById("reviewName");
  const textInput = document.getElementById("reviewText");
  const submitBtn = form.querySelector('button[type="submit"]');

  const note = document.querySelector('[data-i18n="reviewFormNote"]');
  if (REVIEWS_SHEET_URL && note) {
    note.setAttribute("data-i18n", "reviewFormNotePublic");
    updateLanguage();
  }

  const setStatus = (message, isError) => {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("error", Boolean(isError));
  };

  const paintStars = () => {
    if (!starInput) return;
    const checked = form.querySelector('input[name="reviewRating"]:checked');
    const value = checked ? Number(checked.value) : 0;
    starInput.querySelectorAll("label").forEach(label => {
      const starValue = Number(String(label.getAttribute("for")).replace("star", ""));
      label.classList.toggle("filled", starValue <= value);
    });
  };
  starInput?.addEventListener("change", paintStars);

  const resetForm = () => {
    form.reset();
    if (starInput) starInput.querySelectorAll("label").forEach(label => label.classList.remove("filled"));
  };

  const showWaFallback = review => {
    if (!waLink) return;
    const message = `${t("reviewWaHeader")}\n\n${review.name} · ${review.rating}/5\n${review.text}`;
    waLink.href = getWhatsAppLink(message);
    waLink.hidden = false;
  };

  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = (nameInput?.value || "").trim();
    const text = (textInput?.value || "").trim();
    const checked = form.querySelector('input[name="reviewRating"]:checked');
    const rating = checked ? Number(checked.value) : 0;

    if (!name) return setStatus(t("reviewNeedName"), true);
    if (!rating) return setStatus(t("reviewNeedRating"), true);
    if (text.length < 10) return setStatus(t("reviewNeedText"), true);

    const review = {
      id: Date.now(),
      name: name.slice(0, 40),
      rating,
      text: text.slice(0, 600),
      date: new Date().toLocaleDateString(currentLanguage === "hi" ? "hi-IN" : "en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    };

    // Without a sheet URL, keep the review on this device only.
    if (!REVIEWS_SHEET_URL) {
      const saved = getLocalReviews();
      saved.unshift(review);
      saveStored("uk_reviews", saved.slice(0, 50));
      showWaFallback(review);
      resetForm();
      setStatus(t("reviewThanks"), false);
      renderReviews();
      return;
    }

    // With a sheet URL, save the review to the Google Sheet,
    // then wait for it to show up in the public list.
    const sameReview = r =>
      String(r.name || "").trim() === review.name &&
      Number(r.rating) === review.rating &&
      String(r.text || "").trim() === review.text;
    const beforeCount = Array.isArray(sheetReviews) ? sheetReviews.filter(sameReview).length : 0;

    if (waLink) waLink.hidden = true;
    if (submitBtn) submitBtn.disabled = true;
    setStatus(t("reviewSending"), false);
    postReviewToSheet(review);

    let tries = 0;
    const checkPosted = () => {
      tries += 1;
      loadSheetReviews(fresh => {
        if (fresh && fresh.filter(sameReview).length > beforeCount) {
          if (submitBtn) submitBtn.disabled = false;
          resetForm();
          setStatus(t("reviewThanksPublished"), false);
          return;
        }
        if (tries < REVIEW_POLL_TRIES) {
          setTimeout(checkPosted, REVIEW_POLL_DELAY);
        } else {
          if (submitBtn) submitBtn.disabled = false;
          setStatus(t("reviewSendFailed"), true);
          showWaFallback(review);
        }
      });
    };
    setTimeout(checkPosted, REVIEW_POLL_DELAY);
  });

  if (REVIEWS_SHEET_URL) loadSheetReviews();
}

// ==========================================
// PWA SERVICE WORKER REGISTRATION
// ==========================================

function registerServiceWorker() {
  if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
}

// ==========================================
// INITIALIZATION
// ==========================================

function initializeWebsite() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  loadTrailFromUrl();
  initCatalogPage();
  updateLanguage();
  updateDataCounts();
  applyTheme(themeMode);
  document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);
  initWhatsAppLinks();
  initReviewForm();
  initTodayStrip();
  registerServiceWorker();
}

initializeWebsite();