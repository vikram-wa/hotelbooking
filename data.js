// Athithi Shared Data & LocalStorage State Manager

const HOTEL_CATEGORIES = [
  'Beach Resort',
  'Heritage Palace',
  'Mountain Retreat',
  'Luxury Lakeside',
  'Eco Wellness',
  'Business & Luxury',
  'Spiritual & Spa',
  'Forest Villa'
];

const CATEGORY_IMAGES = {
  'Beach Resort': [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=85'
  ],
  'Heritage Palace': [
    'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=85'
  ],
  'Mountain Retreat': [
    'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85'
  ],
  'Luxury Lakeside': [
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85'
  ],
  'Eco Wellness': [
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=900&q=85'
  ],
  'Business & Luxury': [
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=85'
  ],
  'Spiritual & Spa': [
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=85'
  ],
  'Forest Villa': [
    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85'
  ]
};

function makeHotel(id, name, name_mr, location, location_mr, category, rating, price, badge, desc, desc_mr, imgIdx = 0) {
  const imgs = CATEGORY_IMAGES[category] || CATEGORY_IMAGES['Beach Resort'];
  return {
    id,
    name,
    name_mr,
    location,
    location_mr,
    category,
    rating,
    reviewsCount: Math.floor(110 + (price % 280)),
    price,
    originalPrice: price + 1100,
    badge,
    badge_mr: badge,
    image: imgs[imgIdx % imgs.length],
    description: desc,
    description_mr: desc_mr,
    amenities: ['Pool', 'Spa', 'Wi-Fi', 'Restaurant', 'Parking', 'Room Service'],
    maxGuests: 4,
    totalRooms: 12,
    available: true,
    rooms: [
      { type: 'Deluxe Room', type_mr: 'डीलक्स रूम', price, beds: '1 King Bed', size: '400 sq.ft' },
      { type: 'Executive Suite', type_mr: 'एक्झिक्युटिव्ह सूट', price: price + 2400, beds: '1 King + Lounge', size: '650 sq.ft' },
      { type: 'Royal Villa', type_mr: 'रॉयल व्हिला', price: price + 4800, beds: '2 King Beds', size: '950 sq.ft' }
    ]
  };
}

const DEFAULT_HOTELS = [
  // 1. Beach Resort (5 Hotels)
  makeHotel('azure-beach-resort', 'Azure Beach Resort', 'अ‍ॅझ्युर बीच रिसॉर्ट', 'Goa, India', 'गोवा, भारत', 'Beach Resort', 4.9, 5200, 'Most Popular', 'A relaxing escape beside the Arabian Sea with private cabanas, infinity pool, and coastal dining.', 'अरबी समुद्राच्या काठावर खाजगी कबाना, इन्फिनिटी पूल आणि कोस्टल डायनिंगसह शांत विश्रांतीचे ठिकाण.', 0),
  makeHotel('malabar-coast-retreat', 'Malabar Coast Retreat', 'मलबार कोस्ट रिट्रीट', 'Kovalam, India', 'कोवलम, भारत', 'Beach Resort', 4.8, 4900, 'Oceanfront', 'Cliffside sea-view suites overlooking lighthouse beach with Ayurvedic spa and seafood grill.', 'लाइटहाऊस बीचच्या समोरील सी-व्ह्यू सूट्स, आयुर्वेदिक स्पा आणि सीफूड ग्रिल.', 1),
  makeHotel('konkan-sunset-bay', 'Konkan Sunset Bay', 'कोकण सनसेट बे', 'Tarkarli, India', 'तारकर्ली, भारत', 'Beach Resort', 4.7, 3900, 'Best Value', 'Pristine white-sand beachfront cottages with water sports, Malvani kitchen, and sunset decks.', 'पांढऱ्या वाळूचा समुद्रकिनारा, वॉटर स्पोर्ट्स आणि अस्सल मालवणी भोजनाचा आनंद.', 2),
  makeHotel('andaman-coral-sands', 'Andaman Coral Sands', 'अंदमान कोरल सँड्स', 'Havelock, India', 'हॅवलॉक, भारत', 'Beach Resort', 4.9, 6900, 'Island Luxury', 'Turquoise lagoon villas with private beach access, scuba concierge, and starlit dining.', 'निळ्याशार खाडीजवळील खाजगी व्हिला आणि स्कूबा डायव्हिंग सुविधांसह आलिशान वास्तव्य.', 0),
  makeHotel('gokarna-palm-shores', 'Gokarna Palm Shores', 'गोकर्ण पाम शोअर्स', 'Gokarna, India', 'गोकर्ण, भारत', 'Beach Resort', 4.7, 4300, 'Beachside', 'Peaceful coconut-grove resort steps from Om Beach with yoga deck and coastal cafe.', 'ओम बीचजवळील नारळाच्या बागांमधील शांत रिसॉर्ट आणि योगा डेक.', 1),

  // 2. Heritage Palace (5 Hotels)
  makeHotel('the-royal-heritage', 'The Royal Heritage', 'द रॉयल हेरिटेज', 'Jaipur, India', 'जयपूर, भारत', 'Heritage Palace', 4.8, 4500, 'Heritage Pick', 'Discover the royal charm of Rajasthan with courtyard pools, traditional cuisine, and regal suites.', 'अंगणातील पूल, पारंपारिक पाककृती आणि राजेशाही सूट्ससह राजस्थानच्या वैभवाचा अनुभव घ्या.', 0),
  makeHotel('mewar-durbar-haveli', 'Mewar Durbar Haveli', 'मेवाड दरबार हवेली', 'Jodhpur, India', 'जोधपूर, भारत', 'Heritage Palace', 4.8, 5400, 'Royal Stay', 'Sandstone heritage arches overlooking Mehrangarh Fort with folk evenings and rooftop dining.', 'मेहरानगड किल्ल्याचे दृश्य असलेली राजेशाही हवेली आणि रूफटॉप डायनिंग.', 1),
  makeHotel('deccan-nizam-mahal', 'Deccan Nizam Mahal', 'डेक्कन निझाम महाल', 'Hyderabad, India', 'हैदराबाद, भारत', 'Heritage Palace', 4.9, 6200, 'Grand Palace', 'Restored 19th-century palace featuring marble chandeliers, lush gardens, and Hyderabadi cuisine.', 'संगमरवरी झुंबरे, हिरवीगार उद्याने आणि अस्सल हैदराबादी पाककृती असलेला राजवाडा.', 2),
  makeHotel('mysuru-maharani-palace', 'Mysuru Maharani Palace', 'म्हैसूर महाराणी पॅलेस', 'Mysuru, India', 'म्हैसूर, भारत', 'Heritage Palace', 4.7, 4700, 'Classic Heritage', 'Regal colonial-era suites surrounded by sandalwood gardens and heritage courtyard lounges.', 'चंदनाच्या बागांनी वेढलेले शाही सूट्स आणि ऐतिहासिक अंगण.', 0),
  makeHotel('orchha-fort-courtyard', 'Orchha Fort Courtyard', 'ओरछा फोर्ट कोर्टयार्ड', 'Orchha, India', 'ओरछा, भारत', 'Heritage Palace', 4.6, 3800, 'Historic Gem', 'Bundela-style sandstone suites beside the Betwa river with heritage walks and pool.', 'बेतवा नदीकाठचे ऐतिहासिक बुंदेला शैलीतील सूट्स आणि स्विमिंग पूल.', 1),

  // 3. Mountain Retreat (5 Hotels)
  makeHotel('mountain-view-lodge', 'Mountain View Lodge', 'माउंटन व्ह्यू लॉज', 'Manali, India', 'मनाली, भारत', 'Mountain Retreat', 4.7, 3800, 'Nature Escape', 'Wake up to crisp Himalayan air, pine forest balconies, and cozy fireplace lounges.', 'हिमालयाची ताजी हवा, देवदार वृक्षांच्या बाल्कनी आणि उबदार फायरप्लेस लाउंज.', 0),
  makeHotel('himalayan-cedar-chalet', 'Himalayan Cedar Chalet', 'हिमालयन सीडर शॅले', 'Shimla, India', 'शिमला, भारत', 'Mountain Retreat', 4.8, 4600, 'Hilltop', 'Timber-crafted chalets nestled in deodar forests with heated terraces and valley views.', 'देवदार जंगलातील लाकडी शॅले आणि दरीचे विहंगम दृश्य.', 1),
  makeHotel('kanchenjunga-mist-inn', 'Kanchenjunga Mist Inn', 'कांचनजंगा मिस्ट इन', 'Darjeeling, India', 'दार्जिलिंग, भारत', 'Mountain Retreat', 4.8, 4400, 'Peak View', 'Panoramic sunrise views of Kanchenjunga paired with estate Darjeeling tea tastings.', 'कांचनजंगा शिखराचे सूर्योदय दृश्य आणि दार्जिलिंग चहाचा आस्वाद.', 2),
  makeHotel('mahabaleshwar-ridge-villa', 'Mahabaleshwar Ridge Villa', 'महाबळेश्वर रिज व्हिला', 'Mahabaleshwar, India', 'महाबळेश्वर, भारत', 'Mountain Retreat', 4.7, 4100, 'Weekend Favorite', 'Misty Sahyadri valley suites with strawberry farm tours, bonfire, and heated pool.', 'सह्याद्रीच्या धुक्याचे दृश्य, स्ट्रॉबेरी फार्म आणि शेकोटीची मजा.', 0),
  makeHotel('gulmarg-snowline-lodge', 'Gulmarg Snowline Lodge', 'गुलमर्ग स्नोलाइन लॉज', 'Gulmarg, India', 'गुलमर्ग, भारत', 'Mountain Retreat', 4.9, 6500, 'Alpine Luxury', 'Ski-in alpine lodge with Kashmiri kahwa lounge, heated floors, and panoramic snow peaks.', 'बर्फाच्छादित शिखरे, काश्मिरी कहवा लाउंज आणि उबदार आलिशान खोल्या.', 1),

  // 4. Luxury Lakeside (5 Hotels)
  makeHotel('lake-palace-udaipur', 'Serene Lake Palace', 'सेरीन लेक पॅलेस', 'Udaipur, India', 'उदयपूर, भारत', 'Luxury Lakeside', 4.9, 6800, 'Top Rated', 'Romantic lakeside suites overlooking Pichola waters with rooftop candlelit dining and boat transfers.', 'पिचोला तलावाचे विहंगम दृश्य, रूफटॉप डायनिंग आणि बोट ट्रान्सफर.', 0),
  makeHotel('dal-lake-pavilion', 'Dal Lake Pavilion', 'दल लेक पॅव्हिलियन', 'Srinagar, India', 'श्रीनगर, भारत', 'Luxury Lakeside', 4.8, 5900, 'Lakeside', 'Hand-carved cedar suites floating on Dal Lake with private shikara rides and Wazwan dining.', 'दल सरोवरावरील खाजगी शिकारा सफर आणि पारंपारिक काश्मिरी आतिथ्य.', 1),
  makeHotel('naini-emerald-waters', 'Naini Emerald Waters', 'नैनी एमराल्ड वॉटर्स', 'Nainital, India', 'नैनिताल, भारत', 'Luxury Lakeside', 4.7, 4400, 'Scenic View', 'Lakeside heritage rooms overlooking Naini Lake with private boat jetty and terrace cafe.', 'नैनी तलावाच्या काठावरील सुंदर खोल्या आणि टेरेस कॅफे.', 2),
  makeHotel('kumarakom-backwater-lagoon', 'Kumarakom Lagoon Resort', 'कुमारकोम लगून रिसॉर्ट', 'Kumarakom, India', 'कुमारकोम, भारत', 'Luxury Lakeside', 4.9, 6100, 'Backwaters', 'Vembanad Lake waterfront villas with infinity pool, houseboat cruises, and Kerala spa.', 'वेंबनाड तलावाकाठचे व्हिला, हाऊसबोट सफर आणि केरळ स्पा.', 0),
  makeHotel('pawna-lakefront-retreat', 'Pawna Lakefront Retreat', 'पवना लेकफ्रंट रिट्रीट', 'Lonavala, India', 'लोणावळा, भारत', 'Luxury Lakeside', 4.7, 4800, 'Lakefront', 'Luxury glass-front cottages beside Pawna Lake with stargazing deck and poolside barbecue.', 'पवना धरणाच्या काठावरील ग्लास-फ्रंट कॉटेज आणि स्टारगेझिंग डेक.', 1),

  // 5. Eco Wellness (5 Hotels)
  makeHotel('emerald-tea-hills', 'Emerald Tea Hills Resort', 'एमराल्ड टी हिल्स रिसॉर्ट', 'Munnar, India', 'मुन्नार, भारत', 'Eco Wellness', 4.8, 4200, 'Wellness', 'Surrounded by misty tea plantations with Ayurvedic spa therapies and organic farm-to-table meals.', 'धुक्याने वेढलेल्या चहाच्या मळ्यांमध्ये आयुर्वेदिक स्पा आणि सेंद्रिय जेवणाचा अनुभव.', 0),
  makeHotel('wayanad-bamboo-sanctuary', 'Wayanad Bamboo Sanctuary', 'वायनाड बांबू सँक्च्युअरी', 'Wayanad, India', 'वायनाड, भारत', 'Eco Wellness', 4.8, 4500, 'Eco Stay', 'Sustainable bamboo luxury cottages with rainwater pool, forest trails, and naturopathy.', 'पर्यावरणपूरक बांबू कॉटेज, निसर्ग भ्रमंती आणि निसर्गोपचार.', 1),
  makeHotel('sahyadri-organic-haven', 'Sahyadri Organic Haven', 'सह्याद्री ऑरगॅनिक हेवन', 'Mulshi, India', 'मुळशी, भारत', 'Eco Wellness', 4.7, 4700, 'Farm Retreat', 'Solar-powered hillside villas with farm-grown dining, mud spa, and meditation pavilion.', 'सेंद्रिय शेतीतील ताजे जेवण, मड स्पा आणि ध्यान केंद्र.', 2),
  makeHotel('nilgiri-biosphere-lodge', 'Nilgiri Biosphere Lodge', 'नीलगिरी बायोस्फीअर लॉज', 'Ooty, India', 'उटी, भारत', 'Eco Wellness', 4.7, 4000, 'Green Certified', 'Eucalyptus-scented eco suites with herbal steam baths and guided botanical walks.', 'निलगिरीच्या सुगंधी जंगलातील इको सूट्स आणि हर्बल स्टीम बाथ.', 0),
  makeHotel('alleppey-ayurveda-palms', 'Alleppey Ayurveda Palms', 'अलेप्पी आयुर्वेद पाम्स', 'Alappuzha, India', 'अलप्पुझा, भारत', 'Eco Wellness', 4.9, 5300, 'Ayurveda', 'Certified Panchakarma wellness retreat amidst coconut palms and serene canals.', 'प्रमाणित पंचकर्म उपचार आणि शांत कालव्यांच्या सानिध्यातील रिसॉर्ट.', 1),

  // 6. Business & Luxury (5 Hotels)
  makeHotel('grand-metropolis-mumbai', 'The Grand Metropolis', 'द ग्रँड मेट्रोपोलिस', 'Mumbai, India', 'मुंबई, भारत', 'Business & Luxury', 4.8, 5900, 'City Center', 'Contemporary urban sanctuary with rooftop pool, executive lounges, high-speed Wi-Fi, and fine dining.', 'रूफटॉप पूल, एक्झिक्युटिव्ह लाउंज, हाय-स्पीड वाय-फाय आणि फाईन डायनिंग.', 0),
  makeHotel('connaught-imperial-towers', 'Connaught Imperial Towers', 'कनॉट इम्पीरियल टॉवर्स', 'New Delhi, India', 'नवी दिल्ली, भारत', 'Business & Luxury', 4.9, 6400, 'Diplomatic', 'Central Delhi luxury hotel with 24/7 business center, chauffeur fleet, and Michelin-inspired dining.', '२४/७ बिझनेस सेंटर, लक्झरी कार सेवा आणि जागतिक दर्जाचे रेस्टॉरंट.', 1),
  makeHotel('silicon-crest-suites', 'Silicon Crest Suites', 'सिलिकॉन क्रेस्ट सूट्स', 'Bengaluru, India', 'बेंगळुरू, भारत', 'Business & Luxury', 4.8, 5100, 'Tech Hub', 'Smart-room business suites with gigabit fiber Wi-Fi, ergonomic workspaces, and sky bar.', 'स्मार्ट रूम्स, गिगाबिट फायबर वाय-फाय आणि स्काय बार.', 2),
  makeHotel('koregaon-park-plaza', 'Koregaon Park Plaza', 'कोरेगाव पार्क प्लाझा', 'Pune, India', 'पुणे, भारत', 'Business & Luxury', 4.7, 4600, 'Executive', 'Tree-lined upscale hotel in Pune featuring conference halls, fitness studio, and 24/7 cafe.', 'पुण्यातील हिरव्यागार परिसरातील हॉटेल, कॉन्फरन्स हॉल आणि फिटनेस स्टुडिओ.', 0),
  makeHotel('marina-bay-executive', 'Marina Bay Executive', 'मरीना बे एक्झिक्युटिव्ह', 'Chennai, India', 'चेन्नई, भारत', 'Business & Luxury', 4.8, 5200, 'Corporate Pick', 'Sea-facing corporate luxury hotel with valet EV charging, club lounge, and South Indian fine dining.', 'समुद्रकिनारा दृश्य, व्हॅले ईव्ही चार्जिंग आणि क्लब लाउंज.', 1),

  // 7. Spiritual & Spa (5 Hotels)
  makeHotel('ganges-bliss-rishikesh', 'Ganges Bliss Retreat', 'गंगेस ब्लिस रिट्रीट', 'Rishikesh, India', 'ऋषिकेश, भारत', 'Spiritual & Spa', 4.7, 3600, 'Best Value', 'Riverside serenity featuring sunrise yoga decks, holistic spa rituals, and sattvic gourmet dining.', 'नदीकाठची शांतता, सूर्योदय योग डेक, होलिस्टिक स्पा आणि सात्विक भोजन.', 0),
  makeHotel('kashi-moksha-courtyard', 'Kashi Moksha Courtyard', 'काशी मोक्ष कोर्टयार्ड', 'Varanasi, India', 'वाराणसी, भारत', 'Spiritual & Spa', 4.8, 4200, 'Ghat View', 'Tranquil heritage rooms near Assi Ghat with morning Ganga aarti boat and sound healing spa.', 'अस्सी घाटाजवळील शांत खोल्या, गंगा आरती बोट सफर आणि साउंड हीलिंग स्पा.', 1),
  makeHotel('bodh-gaya-zen-sanctuary', 'Bodh Gaya Zen Sanctuary', 'बोधगया झेन सँक्च्युअरी', 'Bodh Gaya, India', 'बोधगया, भारत', 'Spiritual & Spa', 4.7, 3700, 'Mindful Stay', 'Minimalist meditation suites with lotus pond gardens, Ayurvedic massage, and silent library.', 'कमळ तलावाचे उद्यान, आयुर्वेदिक मसाज आणि ध्यान सूट्स.', 2),
  makeHotel('dharamshala-tibetan-haven', 'Dharamshala Tibetan Haven', 'धर्मशाळा तिबेटन हेवन', 'McLeod Ganj, India', 'मॅक्लिओड गंज, भारत', 'Spiritual & Spa', 4.8, 4100, 'Mountain Zen', 'Dhauladhar-facing holistic retreat with Tibetan herbal spa, yoga shala, and organic cafe.', 'धौलाधार पर्वतरांगेचे दृश्य, तिबेटी हर्बल स्पा आणि योग शाळा.', 0),
  makeHotel('pushkar-lotus-resort', 'Pushkar Lotus Resort', 'पुष्कर लोटस रिसॉर्ट', 'Pushkar, India', 'पुष्कर, भारत', 'Spiritual & Spa', 4.6, 3500, 'Peaceful', 'Rajasthani courtyard sanctuary with desert spa rituals, sunset chanting, and pool.', 'वाळवंटातील स्पा उपचार, शांत अंगण आणि स्विमिंग पूल.', 1),

  // 8. Forest Villa (5 Hotels)
  makeHotel('coorg-rainforest-haven', 'Coorg Rainforest Haven', 'कूर्ग रेनफॉरेस्ट हेवन', 'Coorg, India', 'कूर्ग, भारत', 'Forest Villa', 4.9, 4900, 'Guest Favorite', 'Private coffee-estate villas nestled in lush rainforest with infinity pool and guided nature trails.', 'हिरव्यागार पावसाळी जंगलात कॉफीच्या मळ्यांमधील खाजगी व्हिला आणि इन्फिनिटी पूल.', 0),
  makeHotel('corbett-canopy-villas', 'Corbett Canopy Villas', 'कॉर्बेट कॅनोपी व्हिलाज', 'Nainital, India', 'नैनिताल, भारत', 'Forest Villa', 4.8, 5600, 'Safari Lodge', 'Riverside jungle villas near Jim Corbett Park with private plunge pools and safari jeeps.', 'जिम कॉर्बेट पार्कजवळील जंगल व्हिला, प्लंज पूल आणि सफारी सुविधा.', 1),
  makeHotel('tadoba-tiger-edge', 'Tadoba Tiger Edge Lodge', 'ताडोबा टायगर एज लॉज', 'Chandrapur, India', 'चंद्रपूर, भारत', 'Forest Villa', 4.8, 5200, 'Wildlife', 'Luxury teak-wood forest cottages steps from Tadoba reserve with naturalist-led safaris.', 'ताडोबा अभयारण्याजवळील सागवानी लाकडाचे लक्झरी कॉटेज आणि जंगल सफारी.', 2),
  makeHotel('bandhavgarh-sal-retreat', 'Bandhavgarh Sal Retreat', 'बांधवगढ साल रिट्रीट', 'Umaria, India', 'उमरिया, भारत', 'Forest Villa', 4.7, 5100, 'Jungle Luxury', 'Spacious forest villas surrounded by sal trees with bush dinners, spa, and pool.', 'साल वृक्षांच्या जंगलातील प्रशस्त व्हिला, स्पा आणि स्विमिंग पूल.', 0),
  makeHotel('kabini-riverfront-woods', 'Kabini Riverfront Woods', 'कबिनी रिव्हरफ्रंट वूड्स', 'Kabini, India', 'कबिनी, भारत', 'Forest Villa', 4.9, 6300, 'Top Safari', 'Backwater jungle villas offering boat safaris, campfire storytelling, and infinity pool.', 'कबिनी नदीकाठचे जंगल व्हिला, बोट सफारी आणि इन्फिनिटी पूल.', 1)
];

const POPULAR_CARDS = [
  {
    id: 'card-coastal',
    tag: 'Beach Escapes',
    tag_mr: 'समुद्रकिनारा सहल',
    title: 'Sun-Kissed Coastal Retreats',
    title_mr: 'सूर्यकिरणांनी न्हालेले कोस्टल रिट्रीट्स',
    subtitle: 'Private beaches, infinity pools & sunset dining from ₹3,900/night',
    subtitle_mr: 'खाजगी समुद्रकिनारे, इन्फिनिटी पूल आणि सनसेट डायनिंग ₹३,९००/रात्र पासून',
    staysCount: '5+ Stays',
    staysCount_mr: '५+ हॉटेल्स',
    filterCategory: 'Beach Resort',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85'
  },
  {
    id: 'card-heritage',
    tag: 'Royal Stays',
    tag_mr: 'राजेशाही वास्तव्य',
    title: 'Palaces & Heritage Havens',
    title_mr: 'राजवाडे आणि हेरिटेज वास्तव्य',
    subtitle: 'Centuries-old architecture paired with modern 5-star hospitality',
    subtitle_mr: 'शताब्दी जुने स्थापत्य आणि आधुनिक ५-स्टार आतिथ्य यांचा संगम',
    staysCount: '5+ Stays',
    staysCount_mr: '५+ हॉटेल्स',
    filterCategory: 'Heritage Palace',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=85'
  },
  {
    id: 'card-mountain',
    tag: 'Hill Stations',
    tag_mr: 'थंड हवेची ठिकाणे',
    title: 'Misty Mountain Sanctuaries',
    title_mr: 'धुक्याने वेढलेली डोंगराळ ठिकाणे',
    subtitle: 'Cozy timber chalets, bonfires & panoramic Himalayan mornings',
    subtitle_mr: 'उबदार शॅले, शेकोटी आणि हिमालयाचे विहंगम दृश्य',
    staysCount: '5+ Stays',
    staysCount_mr: '५+ हॉटेल्स',
    filterCategory: 'Mountain Retreat',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=85'
  },
  {
    id: 'card-wellness',
    tag: 'Spa & Wellness',
    tag_mr: 'स्पा आणि वेलनेस',
    title: 'Ayurveda & Holistic Rejuvenation',
    title_mr: 'आयुर्वेद आणि होलिस्टिक पुनरुज्जीवन',
    subtitle: 'Curated wellness retreats with thermal spas and organic kitchens',
    subtitle_mr: 'थर्मल स्पा आणि सेंद्रिय आहारासह विशेष वेलनेस रिट्रीट्स',
    staysCount: '5+ Stays',
    staysCount_mr: '५+ हॉटेल्स',
    filterCategory: 'Eco Wellness',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=85'
  }
];

const HOTEL_SERVICES = [
  {
    id: 'srv-booking',
    icon: 'bed',
    title: 'Room Booking',
    title_mr: 'ऑनलाइन रूम बुकिंग',
    short: 'Instant online reservations with live room availability and flexible cancellation.',
    short_mr: 'लाइव्ह रूम उपलब्धतेसह त्वरित ऑनलाइन आरक्षण आणि सोपे कॅन्सलेशन.',
    hours: '24/7 Instant Confirmation',
    hours_mr: '२४/७ त्वरित पुष्टी',
    included: true
  },
  {
    id: 'srv-restaurant',
    icon: 'utensils',
    title: 'Restaurant & Food Services',
    title_mr: 'रेस्टॉरंट आणि भोजन सेवा',
    short: 'Multi-cuisine fine dining, authentic regional flavors, and complimentary gourmet breakfast.',
    short_mr: 'मल्टी-कुझिन फाईन डायनिंग, अस्सल प्रादेशिक चव आणि मोफत नाश्ता.',
    hours: '6:30 AM – 11:30 PM',
    hours_mr: 'सकाळी ६:३० – रात्री ११:३०',
    included: false
  },
  {
    id: 'srv-room-service',
    icon: 'bell',
    title: '24/7 Room Service',
    title_mr: '२४/७ रूम सर्व्हिस',
    short: 'Round-the-clock in-room dining, housekeeping, laundry, and personalized concierge care.',
    short_mr: 'दिवसरात्र इन-रूम डायनिंग, हाऊसकीपिंग, लॉन्ड्री आणि वैयक्तिक सेवा.',
    hours: 'Open 24 Hours',
    hours_mr: '२४ तास उपलब्ध',
    included: true
  },
  {
    id: 'srv-pool',
    icon: 'waves',
    title: 'Swimming Pool',
    title_mr: 'स्विमिंग पूल',
    short: 'Temperature-controlled infinity pools, kids splash zone, and poolside lounge cabanas.',
    short_mr: 'तापमान-नियंत्रित इन्फिनिटी पूल, मुलांसाठी झोन आणि पूलसाइड कबाना.',
    hours: '6:00 AM – 10:00 PM',
    hours_mr: 'सकाळी ६:०० – रात्री १०:००',
    included: true
  },
  {
    id: 'srv-spa',
    icon: 'sparkles',
    title: 'Spa & Fitness Center',
    title_mr: 'स्पा आणि फिटनेस सेंटर',
    short: 'Rejuvenating Ayurvedic therapies, sauna, steam room, and modern 24-hour gym equipment.',
    short_mr: 'ताजेतवाने आयुर्वेदिक उपचार, सॉना, स्टीम रूम आणि आधुनिक जिम.',
    hours: '7:00 AM – 9:30 PM',
    hours_mr: 'सकाळी ७:०० – रात्री ९:३०',
    included: false
  },
  {
    id: 'srv-wifi',
    icon: 'wifi',
    title: 'High-Speed Free Wi-Fi',
    title_mr: 'मोफत हाय-स्पीड वाय-फाय',
    short: 'Seamless gigabit fiber Wi-Fi across all rooms, lobbies, workspaces, and poolside areas.',
    short_mr: 'सर्व रूम्स, लॉबी, वर्कस्पेस आणि पूल परिसरात अखंड हाय-स्पीड वाय-फाय.',
    hours: 'Unlimited 24/7',
    hours_mr: 'अमर्यादित २४/७',
    included: true
  },
  {
    id: 'srv-parking',
    icon: 'car',
    title: 'Parking & Valet Facilities',
    title_mr: 'पार्किंग आणि व्हॅले सुविधा',
    short: 'Complimentary covered valet parking, 24/7 CCTV security, and EV fast-charging bays.',
    short_mr: 'मोफत कव्हर्ड व्हॅले पार्किंग, २४/७ सीसीटीव्ही सुरक्षा आणि ईव्ही चार्जिंग.',
    hours: '24/7 Valet & EV Charge',
    hours_mr: '२४/७ व्हॅले आणि ईव्ही चार्जिंग',
    included: true
  },
  {
    id: 'srv-concierge',
    icon: 'car',
    title: 'Airport & Chauffeur Transfers',
    title_mr: 'विमानतळ व शॉफर पिकअप सेवा',
    short: 'Private luxury sedan pickups from airports and railway stations with personal concierge.',
    short_mr: 'विमानतळ आणि रेल्वे स्थानकावरून खासगी लक्झरी कार पिकअप व कॉन्सिएर्ज सेवा.',
    hours: 'On Advance Booking',
    hours_mr: 'आगाऊ बुकिंगवर',
    included: false
  }
];

const DEFAULT_REVIEWS = [
  {
    id: 'rev-1',
    guestName: 'Aarav Deshmukh',
    hotelId: 'azure-beach-resort',
    hotelName: 'Azure Beach Resort',
    rating: 5,
    date: '2026-11-18',
    comment: 'Exceptional hospitality! The infinity pool overlooking the sea and the 24/7 room service made our anniversary unforgettable.',
    comment_mr: 'उत्कृष्ट आतिथ्य! समुद्राकडे तोंड असलेला इन्फिनिटी पूल आणि २४/७ रूम सर्व्हिसमुळे आमचा वाढदिवस अविस्मरणीय ठरला.'
  },
  {
    id: 'rev-2',
    guestName: 'Priya Kulkarni',
    hotelId: 'the-royal-heritage',
    hotelName: 'The Royal Heritage',
    rating: 5,
    date: '2026-12-02',
    comment: 'Felt like royalty in Jaipur. Spotless heritage rooms, delicious Rajasthani thali at the restaurant, and smooth online check-in.',
    comment_mr: 'जयपूरमध्ये राजेशाही अनुभव आला. स्वच्छ हेरिटेज रूम्स, रेस्टॉरंटमधील स्वादिष्ट जेवण आणि सोपे ऑनलाइन चेक-इन.'
  },
  {
    id: 'rev-3',
    guestName: 'Rohan Joshi',
    hotelId: 'mountain-view-lodge',
    hotelName: 'Mountain View Lodge',
    rating: 4,
    date: '2026-12-09',
    comment: 'Waking up to snow-capped peaks with hot coffee on the balcony was magical. Free Wi-Fi worked great even for remote work.',
    comment_mr: 'बाल्कनीतून बर्फाच्छादित शिखरे पाहत गरम कॉफी पिणे जादुई होते. मोफत वाय-फाय रिमोट कामासाठीही उत्तम चालले.'
  },
  {
    id: 'rev-4',
    guestName: 'Sneha Patil',
    hotelId: 'lake-palace-udaipur',
    hotelName: 'Serene Lake Palace',
    rating: 5,
    date: '2026-12-14',
    comment: 'The spa session and sunset boat ride were worth every rupee. Athithi booking and UPI payment took less than a minute!',
    comment_mr: 'स्पा सेशन आणि सूर्यास्ताची बोट सफर अप्रतिम होती. Athithi बुकिंग आणि UPI पेमेंट एका मिनिटापेक्षा कमी वेळेत झाले!'
  }
];

const DEFAULT_BOOKINGS = [
  {
    id: 'BK-2026-8412',
    hotelId: 'azure-beach-resort',
    hotelName: 'Azure Beach Resort',
    roomType: 'Deluxe Room',
    guestName: 'Aarav Deshmukh',
    guestEmail: 'customer@athithi.in',
    guestPhone: '+91 98230 11223',
    checkIn: '2026-12-26',
    checkOut: '2026-12-29',
    nights: 3,
    guests: 2,
    pricePerNight: 5200,
    taxes: 1872,
    totalAmount: 17472,
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    status: 'Confirmed',
    createdAt: '2026-12-15'
  },
  {
    id: 'BK-2026-8390',
    hotelId: 'the-royal-heritage',
    hotelName: 'The Royal Heritage',
    roomType: 'Executive Suite',
    guestName: 'Priya Kulkarni',
    guestEmail: 'priya@example.com',
    guestPhone: '+91 97654 33210',
    checkIn: '2026-12-21',
    checkOut: '2026-12-23',
    nights: 2,
    guests: 2,
    pricePerNight: 6900,
    taxes: 1656,
    totalAmount: 15456,
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    status: 'Checked-In',
    createdAt: '2026-12-10'
  },
  {
    id: 'BK-2026-8105',
    hotelId: 'mountain-view-lodge',
    hotelName: 'Mountain View Lodge',
    roomType: 'Deluxe Room',
    guestName: 'Aarav Deshmukh',
    guestEmail: 'customer@athithi.in',
    guestPhone: '+91 98230 11223',
    checkIn: '2026-11-12',
    checkOut: '2026-11-15',
    nights: 3,
    guests: 2,
    pricePerNight: 3800,
    taxes: 1368,
    totalAmount: 12768,
    paymentMethod: 'Net Banking',
    paymentStatus: 'Paid',
    status: 'Completed',
    createdAt: '2026-11-01'
  }
];

const ADMIN_CREDENTIALS = {
  email: 'admin@athithi.in',
  password: 'admin123'
};

const DEFAULT_USERS = [
  {
    id: 'usr-cust-1',
    name: 'Aarav Deshmukh',
    email: 'customer@athithi.in',
    phone: '+91 98230 11223',
    password: 'password123',
    role: 'customer'
  },
  {
    id: 'usr-admin-1',
    name: 'Vikram Sharma (Admin)',
    email: ADMIN_CREDENTIALS.email,
    phone: '+91 90000 12345',
    password: ADMIN_CREDENTIALS.password,
    role: 'admin'
  }
];

const DEFAULT_STAFF = [
  { id: 'STF-101', name: 'Chef Raghavendra Rao', role: 'Executive Chef', department: 'Culinary', hotelId: 'azure-beach-resort', hotelName: 'Azure Beach Resort', shift: 'Morning (06:00–14:00)', checkInTime: '05:54 AM', status: 'Present', phone: '+91 98201 11001', hourlyRate: 450, todayHours: 8, monthlyHours: 196 },
  { id: 'STF-102', name: 'Ananya Deshpande', role: 'Head Concierge', department: 'Concierge', hotelId: 'azure-beach-resort', hotelName: 'Azure Beach Resort', shift: 'Morning (06:00–14:00)', checkInTime: '06:01 AM', status: 'Present', phone: '+91 98201 11002', hourlyRate: 320, todayHours: 8, monthlyHours: 192 },
  { id: 'STF-103', name: 'Suresh Sawant', role: 'Pool & Beach Lifeguard', department: 'Wellness & Valet', hotelId: 'azure-beach-resort', hotelName: 'Azure Beach Resort', shift: 'Afternoon (14:00–22:00)', checkInTime: '01:55 PM', status: 'Present', phone: '+91 98201 11003', hourlyRate: 240, todayHours: 8, monthlyHours: 184 },
  { id: 'STF-104', name: 'Kavita Naik', role: 'Housekeeping Lead', department: 'Housekeeping', hotelId: 'azure-beach-resort', hotelName: 'Azure Beach Resort', shift: 'Afternoon (14:00–22:00)', checkInTime: '—', status: 'Absent', phone: '+91 98201 11004', hourlyRate: 260, todayHours: 0, monthlyHours: 168 },

  { id: 'STF-201', name: 'Vikramjit Singh', role: 'Royal Palace Manager', department: 'Concierge', hotelId: 'the-royal-heritage', hotelName: 'The Royal Heritage', shift: 'Morning (06:00–14:00)', checkInTime: '05:48 AM', status: 'Present', phone: '+91 98202 22001', hourlyRate: 520, todayHours: 9, monthlyHours: 210 },
  { id: 'STF-202', name: 'Chef Mahendra Rathore', role: 'Rajasthani Cuisine Chef', department: 'Culinary', hotelId: 'the-royal-heritage', hotelName: 'The Royal Heritage', shift: 'Morning (06:00–14:00)', checkInTime: '06:05 AM', status: 'Present', phone: '+91 98202 22002', hourlyRate: 420, todayHours: 8, monthlyHours: 192 },
  { id: 'STF-203', name: 'Meera Shekhawat', role: 'Royal Suite Butler', department: 'Concierge', hotelId: 'the-royal-heritage', hotelName: 'The Royal Heritage', shift: 'Night (22:00–06:00)', checkInTime: '09:56 PM', status: 'Present', phone: '+91 98202 22003', hourlyRate: 300, todayHours: 8, monthlyHours: 188 },
  { id: 'STF-204', name: 'Deepak Sharma', role: 'Valet & Chauffeur Lead', department: 'Wellness & Valet', hotelId: 'the-royal-heritage', hotelName: 'The Royal Heritage', shift: 'Afternoon (14:00–22:00)', checkInTime: '—', status: 'Absent', phone: '+91 98202 22004', hourlyRate: 230, todayHours: 0, monthlyHours: 160 },

  { id: 'STF-301', name: 'Dr. Lakshmi Menon', role: 'Senior Ayurveda Therapist', department: 'Wellness & Valet', hotelId: 'malabar-coast-retreat', hotelName: 'Malabar Coast Retreat', shift: 'Morning (06:00–14:00)', checkInTime: '05:58 AM', status: 'Present', phone: '+91 98203 33001', hourlyRate: 460, todayHours: 8, monthlyHours: 192 },
  { id: 'STF-302', name: 'Arjun Nair', role: 'Front Desk Host', department: 'Concierge', hotelId: 'malabar-coast-retreat', hotelName: 'Malabar Coast Retreat', shift: 'Afternoon (14:00–22:00)', checkInTime: '02:04 PM', status: 'Present', phone: '+91 98203 33002', hourlyRate: 280, todayHours: 8, monthlyHours: 184 },
  { id: 'STF-303', name: 'Priya Kurian', role: 'Housekeeping Specialist', department: 'Housekeeping', hotelId: 'malabar-coast-retreat', hotelName: 'Malabar Coast Retreat', shift: 'Morning (06:00–14:00)', checkInTime: '05:59 AM', status: 'Present', phone: '+91 98203 33003', hourlyRate: 250, todayHours: 8, monthlyHours: 190 },

  { id: 'STF-401', name: 'Karan Thakur', role: 'Mountain Lodge Supervisor', department: 'Concierge', hotelId: 'mountain-view-lodge', hotelName: 'Mountain View Lodge', shift: 'Morning (06:00–14:00)', checkInTime: '05:52 AM', status: 'Present', phone: '+91 98204 44001', hourlyRate: 380, todayHours: 8.5, monthlyHours: 198 },
  { id: 'STF-402', name: 'Neha Verma', role: 'Pastry & Cafe Chef', department: 'Culinary', hotelId: 'mountain-view-lodge', hotelName: 'Mountain View Lodge', shift: 'Afternoon (14:00–22:00)', checkInTime: '—', status: 'Absent', phone: '+91 98204 44002', hourlyRate: 310, todayHours: 0, monthlyHours: 170 },
  { id: 'STF-403', name: 'Rohit Negi', role: 'Night Concierge & Security', department: 'Wellness & Valet', hotelId: 'mountain-view-lodge', hotelName: 'Mountain View Lodge', shift: 'Night (22:00–06:00)', checkInTime: '09:58 PM', status: 'Present', phone: '+91 98204 44003', hourlyRate: 260, todayHours: 8, monthlyHours: 192 },

  { id: 'STF-501', name: 'Devika Sisodia', role: 'Lakeside Guest Relations', department: 'Concierge', hotelId: 'lake-palace-udaipur', hotelName: 'Serene Lake Palace', shift: 'Morning (06:00–14:00)', checkInTime: '06:00 AM', status: 'Present', phone: '+91 98205 55001', hourlyRate: 340, todayHours: 8, monthlyHours: 194 },
  { id: 'STF-502', name: 'Chef Harish Chauhan', role: 'Fine Dining Sous Chef', department: 'Culinary', hotelId: 'lake-palace-udaipur', hotelName: 'Serene Lake Palace', shift: 'Afternoon (14:00–22:00)', checkInTime: '01:57 PM', status: 'Present', phone: '+91 98205 55002', hourlyRate: 400, todayHours: 8.5, monthlyHours: 200 },
  { id: 'STF-503', name: 'Sunita Rathod', role: 'Suite Housekeeping', department: 'Housekeeping', hotelId: 'lake-palace-udaipur', hotelName: 'Serene Lake Palace', shift: 'Morning (06:00–14:00)', checkInTime: '—', status: 'Absent', phone: '+91 98205 55003', hourlyRate: 240, todayHours: 0, monthlyHours: 164 },

  { id: 'STF-601', name: 'Omkar Parab', role: 'Resort Operations Lead', department: 'Concierge', hotelId: 'konkan-sunset-bay', hotelName: 'Konkan Sunset Bay', shift: 'Morning (06:00–14:00)', checkInTime: '05:56 AM', status: 'Present', phone: '+91 98206 66001', hourlyRate: 360, todayHours: 8, monthlyHours: 192 },
  { id: 'STF-602', name: 'Chef Snehal Gawde', role: 'Coastal Seafood Chef', department: 'Culinary', hotelId: 'konkan-sunset-bay', hotelName: 'Konkan Sunset Bay', shift: 'Afternoon (14:00–22:00)', checkInTime: '02:02 PM', status: 'Present', phone: '+91 98206 66002', hourlyRate: 370, todayHours: 8, monthlyHours: 186 },
  { id: 'STF-603', name: 'Prakash Rane', role: 'Valet & EV Bay Attendant', department: 'Wellness & Valet', hotelId: 'konkan-sunset-bay', hotelName: 'Konkan Sunset Bay', shift: 'Night (22:00–06:00)', checkInTime: '09:59 PM', status: 'Present', phone: '+91 98206 66003', hourlyRate: 220, todayHours: 8, monthlyHours: 180 }
];

const DEFAULT_COUPONS = [
  {
    id: 'cpn-1',
    code: 'ATHITHI15',
    title: '15% Off Luxury Stays',
    description: 'Valid on all bookings above ₹8,000. Max discount ₹2,500.',
    discountLabel: '15% OFF',
    minAmount: 8000,
    validTill: '2027-03-31',
    active: true
  },
  {
    id: 'cpn-2',
    code: 'ROYAL500',
    title: 'Flat ₹500 Heritage Bonus',
    description: 'Applicable on Royal Heritage & Lake Palace properties.',
    discountLabel: '₹500 OFF',
    minAmount: 4000,
    validTill: '2027-02-28',
    active: true
  },
  {
    id: 'cpn-3',
    code: 'WEEKEND20',
    title: 'Weekend Escape 20% Off',
    description: 'Extra 20% off on Friday–Sunday check-ins for Gold Members.',
    discountLabel: '20% OFF',
    minAmount: 6000,
    validTill: '2027-01-31',
    active: true
  }
];

const DEFAULT_REQUESTS = [
  {
    id: 'REQ-401',
    bookingId: 'BK-2026-8412',
    hotelName: 'Azure Beach Resort',
    guestName: 'Aarav Deshmukh',
    guestEmail: 'customer@athithi.in',
    type: 'Airport Pickup',
    preferredTime: '11:30 AM',
    notes: 'Flight AI-642 arriving at Goa Airport, 2 passengers with luggage.',
    status: 'In Progress',
    adminNote: 'Chauffeur assigned — Sedan MH-07-AX-2041 will wait at Gate 2.',
    createdAt: '2026-12-24'
  },
  {
    id: 'REQ-402',
    bookingId: 'BK-2026-8412',
    hotelName: 'Azure Beach Resort',
    guestName: 'Aarav Deshmukh',
    guestEmail: 'customer@athithi.in',
    type: 'Early Check-In',
    preferredTime: '10:30 AM',
    notes: 'Requesting early room access if available.',
    status: 'Completed',
    adminNote: 'Approved! Room 304 ready from 10:30 AM.',
    createdAt: '2026-12-25'
  }
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'ntf-1',
    guestEmail: 'customer@athithi.in',
    category: 'Booking',
    title: 'Booking Confirmed: BK-2026-8412',
    message: 'Your 3-night stay at Azure Beach Resort (2026-12-26 → 2026-12-29) is confirmed.',
    date: '2026-12-15',
    read: false
  },
  {
    id: 'ntf-2',
    guestEmail: 'customer@athithi.in',
    category: 'Price Alert',
    title: 'Wishlist Price Drop: Serene Lake Palace',
    message: 'Rates dropped by 12% for January dates on your saved property.',
    date: '2026-12-22',
    read: false
  },
  {
    id: 'ntf-3',
    guestEmail: 'customer@athithi.in',
    category: 'Loyalty',
    title: 'Athithi Club Points Credited',
    message: 'You earned 128 Club Points for your completed stay at Mountain View Lodge.',
    date: '2026-11-16',
    read: true
  }
];

const DEFAULT_TICKETS = [
  {
    id: 'TKT-1042',
    guestName: 'Aarav Deshmukh',
    guestEmail: 'customer@athithi.in',
    category: 'Booking Issue',
    subject: 'Need GST Invoice with Company Name',
    message: 'Please ensure my GST invoice for BK-2026-8412 is available for download.',
    status: 'Resolved',
    adminReply: 'Your GST Tax Invoice is now enabled under the Payments & Invoices tab.',
    createdAt: '2026-12-18'
  }
];

const StayEasyStore = {
  KEYS: {
    HOTELS: 'athithi_hotels_v2',
    BOOKINGS: 'athithi_bookings_v1',
    REVIEWS: 'athithi_reviews_v1',
    USERS: 'athithi_users_v1',
    CURRENT_USER: 'athithi_current_user_v1',
    LANG: 'athithi_lang_v1',
    WISHLIST: 'athithi_wishlist_v1',
    MESSAGES: 'athithi_contact_msgs_v1',
    STAFF: 'athithi_staff_v1',
    COUPONS: 'athithi_coupons_v1',
    REQUESTS: 'athithi_requests_v1',
    NOTIFICATIONS: 'athithi_notifications_v1',
    TICKETS: 'athithi_tickets_v1'
  },

  init() {
    if (!localStorage.getItem(this.KEYS.HOTELS)) {
      localStorage.setItem(this.KEYS.HOTELS, JSON.stringify(DEFAULT_HOTELS));
    }
    if (!localStorage.getItem(this.KEYS.BOOKINGS)) {
      localStorage.setItem(this.KEYS.BOOKINGS, JSON.stringify(DEFAULT_BOOKINGS));
    }
    if (!localStorage.getItem(this.KEYS.REVIEWS)) {
      localStorage.setItem(this.KEYS.REVIEWS, JSON.stringify(DEFAULT_REVIEWS));
    }
    if (!localStorage.getItem(this.KEYS.USERS)) {
      localStorage.setItem(this.KEYS.USERS, JSON.stringify(DEFAULT_USERS));
    } else {
      // Enforce single authorized admin account & clear legacy/unauthorized admin entries
      const stored = JSON.parse(localStorage.getItem(this.KEYS.USERS) || '[]');
      const customers = stored.filter(
        (u) => u.role !== 'admin' && u.email.toLowerCase() !== ADMIN_CREDENTIALS.email
      );
      const authorizedAdmin = DEFAULT_USERS.find((u) => u.role === 'admin');
      localStorage.setItem(this.KEYS.USERS, JSON.stringify([...customers, authorizedAdmin]));
    }
    const curUser = this.getCurrentUser();
    if (curUser && curUser.role === 'admin' && curUser.email.toLowerCase() !== ADMIN_CREDENTIALS.email) {
      localStorage.removeItem(this.KEYS.CURRENT_USER);
    }
    if (!localStorage.getItem(this.KEYS.LANG)) {
      localStorage.setItem(this.KEYS.LANG, 'en');
    }
    if (!localStorage.getItem(this.KEYS.WISHLIST)) {
      localStorage.setItem(this.KEYS.WISHLIST, JSON.stringify(['azure-beach-resort', 'lake-palace-udaipur']));
    }
    if (!localStorage.getItem(this.KEYS.STAFF)) {
      localStorage.setItem(this.KEYS.STAFF, JSON.stringify(DEFAULT_STAFF));
    }
    if (!localStorage.getItem(this.KEYS.COUPONS)) {
      localStorage.setItem(this.KEYS.COUPONS, JSON.stringify(DEFAULT_COUPONS));
    }
    if (!localStorage.getItem(this.KEYS.REQUESTS)) {
      localStorage.setItem(this.KEYS.REQUESTS, JSON.stringify(DEFAULT_REQUESTS));
    }
    if (!localStorage.getItem(this.KEYS.NOTIFICATIONS)) {
      localStorage.setItem(this.KEYS.NOTIFICATIONS, JSON.stringify(DEFAULT_NOTIFICATIONS));
    }
    if (!localStorage.getItem(this.KEYS.TICKETS)) {
      localStorage.setItem(this.KEYS.TICKETS, JSON.stringify(DEFAULT_TICKETS));
    }
    if (!localStorage.getItem(this.KEYS.MESSAGES)) {
      localStorage.setItem(
        this.KEYS.MESSAGES,
        JSON.stringify([
          {
            id: 'enq-1001',
            name: 'Rohan Deshmukh',
            email: 'rohan.deshmukh@example.com',
            subject: 'Royal Heritage Suite Enquiry (Jaipur)',
            message: 'Looking for 2 Heritage Suites for 3 nights in January with airport pickup.',
            date: new Date(Date.now() - 3600 * 1000 * 2).toISOString(),
            read: false
          },
          {
            id: 'enq-1002',
            name: 'Sneha Kulkarni',
            email: '+91 98230 44510',
            subject: 'Service Request: Ayurveda Spa & Pool Cabana',
            message: 'Please share couple spa package availability at Malabar Coast Retreat.',
            date: new Date(Date.now() - 3600 * 1000 * 7).toISOString(),
            read: false
          }
        ])
      );
    }
  },

  getHotels() {
    return JSON.parse(localStorage.getItem(this.KEYS.HOTELS) || '[]');
  },
  saveHotels(hotels) {
    localStorage.setItem(this.KEYS.HOTELS, JSON.stringify(hotels));
    if (window.AthithiFirebase) window.AthithiFirebase.syncCollection('hotels', hotels);
  },

  getBookings() {
    return JSON.parse(localStorage.getItem(this.KEYS.BOOKINGS) || '[]');
  },
  saveBookings(bookings) {
    localStorage.setItem(this.KEYS.BOOKINGS, JSON.stringify(bookings));
    if (window.AthithiFirebase) window.AthithiFirebase.syncCollection('bookings', bookings);
  },

  getReviews() {
    return JSON.parse(localStorage.getItem(this.KEYS.REVIEWS) || '[]');
  },
  saveReviews(reviews) {
    localStorage.setItem(this.KEYS.REVIEWS, JSON.stringify(reviews));
    if (window.AthithiFirebase) window.AthithiFirebase.syncCollection('reviews', reviews);
  },

  getUsers() {
    return JSON.parse(localStorage.getItem(this.KEYS.USERS) || '[]');
  },
  saveUsers(users) {
    localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));
    if (window.AthithiFirebase) window.AthithiFirebase.syncCollection('users', users);
  },

  getCurrentUser() {
    const raw = localStorage.getItem(this.KEYS.CURRENT_USER);
    return raw ? JSON.parse(raw) : null;
  },
  setCurrentUser(user) {
    if (user) {
      localStorage.setItem(this.KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(this.KEYS.CURRENT_USER);
    }
  },

  getLang() {
    return localStorage.getItem(this.KEYS.LANG) || 'en';
  },
  setLang(lang) {
    localStorage.setItem(this.KEYS.LANG, lang);
  },

  getWishlist() {
    return JSON.parse(localStorage.getItem(this.KEYS.WISHLIST) || '[]');
  },
  toggleWishlist(hotelId) {
    const list = this.getWishlist();
    const idx = list.indexOf(hotelId);
    if (idx > -1) list.splice(idx, 1);
    else list.push(hotelId);
    localStorage.setItem(this.KEYS.WISHLIST, JSON.stringify(list));
    return list;
  },

  getContactMessages() {
    return JSON.parse(localStorage.getItem(this.KEYS.MESSAGES) || '[]');
  },

  saveContactMessage(msg) {
    const msgs = this.getContactMessages();
    msgs.unshift({
      id: msg.id || 'enq-' + Date.now(),
      read: false,
      date: msg.date || new Date().toISOString(),
      ...msg
    });
    localStorage.setItem(this.KEYS.MESSAGES, JSON.stringify(msgs));
    if (window.AthithiFirebase) window.AthithiFirebase.syncCollection('messages', msgs);
  },

  markEnquiryRead(id) {
    const msgs = this.getContactMessages().map((m) => (m.id === id ? { ...m, read: true } : m));
    localStorage.setItem(this.KEYS.MESSAGES, JSON.stringify(msgs));
    if (window.AthithiFirebase) window.AthithiFirebase.syncCollection('messages', msgs);
    return msgs;
  },

  markAllEnquiriesRead() {
    const msgs = this.getContactMessages().map((m) => ({ ...m, read: true }));
    localStorage.setItem(this.KEYS.MESSAGES, JSON.stringify(msgs));
    if (window.AthithiFirebase) window.AthithiFirebase.syncCollection('messages', msgs);
    return msgs;
  },

  getStaff() {
    const raw = JSON.parse(localStorage.getItem(this.KEYS.STAFF) || '[]');
    return raw.map((s) => {
      const def = DEFAULT_STAFF.find((d) => d.id === s.id) || {};
      return {
        hourlyRate: 300,
        todayHours: s.status === 'Present' ? 8 : 0,
        monthlyHours: 184,
        checkInTime: s.status === 'Present' ? '06:00 AM' : '—',
        ...def,
        ...s
      };
    });
  },

  saveStaff(staff) {
    localStorage.setItem(this.KEYS.STAFF, JSON.stringify(staff));
    if (window.AthithiFirebase) window.AthithiFirebase.syncCollection('staff', staff);
  },

  getCoupons() {
    return JSON.parse(localStorage.getItem(this.KEYS.COUPONS) || '[]');
  },
  saveCoupons(coupons) {
    localStorage.setItem(this.KEYS.COUPONS, JSON.stringify(coupons));
    if (window.AthithiFirebase) window.AthithiFirebase.syncCollection('coupons', coupons);
  },

  getRequests() {
    return JSON.parse(localStorage.getItem(this.KEYS.REQUESTS) || '[]');
  },
  saveRequests(requests) {
    localStorage.setItem(this.KEYS.REQUESTS, JSON.stringify(requests));
    if (window.AthithiFirebase) window.AthithiFirebase.syncCollection('requests', requests);
  },

  getNotifications() {
    return JSON.parse(localStorage.getItem(this.KEYS.NOTIFICATIONS) || '[]');
  },
  saveNotifications(notifications) {
    localStorage.setItem(this.KEYS.NOTIFICATIONS, JSON.stringify(notifications));
    if (window.AthithiFirebase) window.AthithiFirebase.syncCollection('notifications', notifications);
  },
  pushNotification(notif) {
    const list = this.getNotifications();
    list.unshift({
      id: notif.id || 'ntf-' + Date.now(),
      guestEmail: notif.guestEmail || 'all',
      category: notif.category || 'Alert',
      title: notif.title || 'Update from Athithi',
      message: notif.message || '',
      date: notif.date || new Date().toISOString().slice(0, 10),
      read: false
    });
    this.saveNotifications(list);
    return list;
  },

  getTickets() {
    return JSON.parse(localStorage.getItem(this.KEYS.TICKETS) || '[]');
  },
  saveTickets(tickets) {
    localStorage.setItem(this.KEYS.TICKETS, JSON.stringify(tickets));
    if (window.AthithiFirebase) window.AthithiFirebase.syncCollection('tickets', tickets);
  }
};

StayEasyStore.init();
