// ============================================
// Multilingual Translation System
// Languages: English, Afaan Oromo, Amharic
// ============================================

const translations = {
  en: {
    // Navigation
    nav: {
      home: "Home",
      ourStory: "Our Story",
      menu: "Menu",
      specialties: "Specialties",
      contact: "Contact"
    },
    
    // Hero Section
    hero: {
      badge: "🌾 Authentic Traditional Foods",
      title: "Taste the <span class='gradient-text'>Heritage</span><br>of Ethiopia",
      description: "Experience the rich flavors and timeless recipes passed down through generations. Every dish tells a story of tradition, culture, and love.",
      exploreBtn: "Explore Menu",
      storyBtn: "Our Story",
      stat1Title: "10+",
      stat1Text: "Years Experience",
      stat2Title: "50+",
      stat2Text: "Traditional Dishes",
      stat3Title: "100%",
      stat3Text: "Authentic Recipes",
      scrollText: "Scroll to explore",
      specialDish: "Special Dish",
      rating: "Rating"
    },
    
    // About Section
    about: {
      badge: "Our Story",
      title: "Preserving Traditions,<br><span class='gradient-text'>One Dish at a Time</span>",
      description: "For over a decade, Rozi Traditional Foods has been serving authentic Ethiopian cuisine with recipes passed down through generations.",
      heading: "A Journey Through Ethiopian Heritage",
      paragraph1: "At Rozi Traditional Foods, we believe that every meal is a celebration of culture, history, and family. Our kitchen is where ancient recipes meet passionate cooking, creating an unforgettable dining experience.",
      paragraph2: "From the aromatic spices of our signature wats to the soft, spongy texture of fresh injera, every dish is crafted with love and respect for Ethiopian culinary traditions.",
      feature1Title: "Fresh Ingredients",
      feature1Text: "100% organic and locally sourced",
      feature2Title: "Traditional Methods",
      feature2Text: "Time-honored cooking techniques",
      feature3Title: "Made with Love",
      feature3Text: "Every dish prepared with care",
      viewMenuBtn: "View Our Menu",
      awardBadge: "Award Winning"
    },
    
    // Menu Section
    menu: {
      badge: "Our Menu",
      title: "Discover Our <span class='gradient-text'>Traditional Delights</span>",
      description: "Each dish is prepared with authentic Ethiopian spices and traditional cooking methods",
      orderNow: "Order Now",
      popular: "Popular",
      chefSpecial: "Chef's Special",
      new: "New",
      
      // Menu Items
      beyaynetu: {
        name: "Beyaynetu",
        desc: "Vegetarian combo platter with variety of traditional wats and vegetables"
      },
      doroWat: {
        name: "Doro Wat",
        desc: "Spicy chicken stew with hard-boiled egg, served with injera"
      },
      tibs: {
        name: "Tibs",
        desc: "Sautéed meat with vegetables, onions, and traditional spices"
      },
      kitfo: {
        name: "Kitfo",
        desc: "Ethiopian steak tartare seasoned with spiced butter and mitmita"
      },
      shiro: {
        name: "Shiro Wat",
        desc: "Chickpea flour stew with authentic Ethiopian spices"
      },
      gomen: {
        name: "Gomen",
        desc: "Collard greens cooked with garlic, ginger, and spices"
      }
    },
    
    // Specialties Section
    specialties: {
      badge: "Special Combos",
      title: "Our <span class='gradient-text'>Signature Platters</span>",
      description: "Perfect for sharing with family and friends",
      orderNow: "Order Now",
      bestValue: "Best Value",
      
      combo1: {
        name: "Family Feast",
        desc: "A generous selection of our most popular dishes, perfect for 4-5 people",
        item1: "Doro Wat",
        item2: "Tibs",
        item3: "Beyaynetu",
        item4: "Fresh Injera"
      },
      combo2: {
        name: "Deluxe Combo",
        desc: "Premium selection with both meat and vegetarian options for 6-8 people",
        item1: "Kitfo",
        item2: "Doro Wat",
        item3: "Full Vegetarian Platter",
        item4: "Traditional Coffee"
      },
      combo3: {
        name: "Vegan Delight",
        desc: "100% plant-based traditional dishes for 3-4 people",
        item1: "Shiro Wat",
        item2: "Gomen",
        item3: "Misir Wat",
        item4: "Fresh Injera"
      }
    },
    
    // Contact Section
    contact: {
      badge: "Get In Touch",
      title: "Visit Us & Taste<br><span class='gradient-text'>The Tradition</span>",
      description: "Come experience the authentic flavors of Ethiopia in a warm and welcoming atmosphere.",
      locationTitle: "Location",
      locationText: "Addis Ababa, Bole<br>Near Atlas Hotel",
      phoneTitle: "Phone",
      phoneText: "+251 900 085 951<br>+251 949 292 418",
      hoursTitle: "Hours",
      hoursText: "Open 24/7<br>We're always here for you",
      followUs: "Follow Us",
      formTitle: "Send Us a Message",
      nameLabel: "Your Name",
      namePlaceholder: "John Doe",
      phoneLabel: "Phone Number",
      phonePlaceholder: "+251 900 000 000",
      emailLabel: "Email (Optional)",
      emailPlaceholder: "john@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Your message or special requests...",
      sendBtn: "Send Message"
    },
    
    // Footer
    footer: {
      description: "Bringing authentic Ethiopian cuisine to your table with love and tradition since 2014.",
      weAccept: "We Accept",
      quickLinks: "Quick Links",
      branches: "Our Branches",
      branchMain: "Bole - Main Branch",
      branchPiazza: "Piazza",
      branchMegenagna: "Megenagna",
      newsletter: "Newsletter",
      newsletterDesc: "Subscribe to get special offers and updates",
      emailPlaceholder: "Your email",
      copyright: "2024 Rozi Traditional Foods. All Rights Reserved.",
      developedBy: "Developed by"
    },
    
    // Order Modal
    modal: {
      title: "Place Your Order",
      item: "Item",
      price: "Price",
      name: "Your Name",
      phone: "Phone Number",
      location: "Delivery Location",
      note: "Special Instructions (Optional)",
      confirm: "Confirm Order"
    }
  },
  
  om: {
    // Navigation (Afaan Oromo)
    nav: {
      home: "Mana",
      ourStory: "Seenaa Keenya",
      menu: "Nyaata",
      specialties: "Addaa",
      contact: "Nu Quunnamaa"
    },
    
    // Hero Section
    hero: {
      badge: "🌾 Nyaata Aadaa Dhugaa",
      title: "Mi'a <span class='gradient-text'>Aadaa</span><br>Itoophiyaa Midhagnaa",
      description: "Dhangala'oo fi mi'a nyaataa dhaloota irraa gara dhaloottitti dabarsamu argadhaa. Nyaanni hundi seenaa aadaa, seenaa, fi jaalala qaba.",
      exploreBtn: "Nyaata Sakatta'i",
      storyBtn: "Seenaa Keenya",
      stat1Title: "10+",
      stat1Text: "Waggaa Muuxannoo",
      stat2Title: "50+",
      stat2Text: "Nyaata Aadaa",
      stat3Title: "100%",
      stat3Text: "Qopheessii Dhugaa",
      scrollText: "Sakatta'uuf gadi cuqaasi",
      specialDish: "Nyaata Addaa",
      rating: "Madaallii"
    },
    
    // About Section
    about: {
      badge: "Seenaa Keenya",
      title: "Aadaa Kunuunsuu,<br><span class='gradient-text'>Nyaata Tokkoon Tokkoon</span>",
      description: "Waggoota kudhaniin olitti Rozi Traditional Foods nyaata aadaa Itoophiyaa dhugaa qopheessii dhaloota irraa gara dhaloottitti dabarsamu dhiyeessaa jira.",
      heading: "Imala Aadaa Nyaataa Itoophiyaa Keessa",
      paragraph1: "Rozi Traditional Foods keessatti, nyaanni hunduu ayyaana aadaa, seenaa, fi maatii akka ta'e amanna. Manni nyaataa keenya bakka qopheessiin durii fi jaarsummaan nyaata bilisaatti wal qunnamuu dha.",
      paragraph2: "Urgaa boqullaa wate keenya keessaa kaasee hanga xuuxxummaa fi lallaafummaa injeraa haaraatti, nyaanni hundi jaalala fi kabaja aadaa nyaataa Itoophiyaatin qophaa'a.",
      feature1Title: "Wanta Haaraa",
      feature1Text: "100% uumamaa fi naannoo keessaa",
      feature2Title: "Mala Aadaa",
      feature2Text: "Tooftaa bilcheessuu dhaloota",
      feature3Title: "Jaalalaatin Hojjetame",
      feature3Text: "Nyaanni hundi eegumsa guutuun",
      viewMenuBtn: "Nyaata Keenya Ilaali",
      awardBadge: "Badhaasa Mo'ate"
    },
    
    // Menu Section
    menu: {
      badge: "Nyaata Keenya",
      title: "Nyaata <span class='gradient-text'>Aadaa Keenya</span> Argadhaa",
      description: "Nyaanni hundi boqullaa aadaa Itoophiyaa fi mala bilcheessuu aaadaadhaan qophaa'a",
      orderNow: "Amma Ajaji",
      popular: "Beekamaa",
      chefSpecial: "Addaa Kookaa",
      new: "Haaraa",
      
      beyaynetu: {
        name: "Beyanetu",
        desc: "Nyaata biqiltuuwwan garaagaraa aadaawaanii fi muduraa waliin"
      },
      doroWat: {
        name: "Dooro Watt",
        desc: "Itti baasii lukkuu hadhaawaatiin hanqaaquu fi hoompha waliin dhiyaatu"
      },
      tibs: {
        name: "Xibisi",
        desc: "Foon biqiltootaa, basal, fi boqullaa aadaa waliin nyaatu"
      },
      kitfo: {
        name: "Qixfoo",
        desc: "Foon loonii nyaataa boqullaa dhibbaa fi mi'eessituun midhagfame"
      },
      shiro: {
        name: "Shiro Watt",
        desc: "Itti baasii daakuu ataare boqullaa aadaa Itoophiyaatiin"
      },
      gomen: {
        name: "Gommeen",
        desc: "Qorxobii qaaccee, zingibilaa fi boqullaatiin bilcheeffame"
      }
    },
    
    // Specialties Section
    specialties: {
      badge: "Walitti Makaa Addaa",
      title: "Saanii <span class='gradient-text'>Mallattoo Keenya</span>",
      description: "Maatii fi hiriyyoota waliin waliif qooduuf gaarii",
      orderNow: "Amma Ajaji",
      bestValue: "Gatii Gaarii",
      
      combo1: {
        name: "Ayyaana Maatii",
        desc: "Nyaata beekamoo keenya filannoo guddaa, namoota 4-5f gaarii",
        item1: "Dooro Watt",
        item2: "Xibisi",
        item3: "Beyanetu",
        item4: "Injeraa Haaraa"
      },
      combo2: {
        name: "Walitti Makaa Olaanaa",
        desc: "Filannoo olaanaa foonii fi biqiltuu namoota 6-8f",
        item1: "Qixfoo",
        item2: "Dooro Watt",
        item3: "Saanii Biqiltuu Guutuu",
        item4: "Buna Aadaa"
      },
      combo3: {
        name: "Gammachuu Biqiltuu",
        desc: "Nyaata biqiltuu 100% namoota 3-4f",
        item1: "Shiro Watt",
        item2: "Gommeen",
        item3: "Misir Watt",
        item4: "Injeraa Haaraa"
      }
    },
    
    // Contact Section
    contact: {
      badge: "Nu Quunnamaa",
      title: "Nu Daawwadhaatii<br><span class='gradient-text'>Aadaa Mi'eessaa</span>",
      description: "Mi'a dhugaa Itoophiyaa haala ho'aa fi simatamaa ta'een koottaa mudhadhaa.",
      locationTitle: "Bakka",
      locationText: "Finfinnee, Boolee<br>Hoteela Axlaas biratti",
      phoneTitle: "Bilbila",
      phoneText: "+251 900 085 951<br>+251 949 292 418",
      hoursTitle: "Sa'aatii",
      hoursText: "Guyyaa 24/7 Banaa<br>Yeroo hundaa isinii jirra",
      followUs: "Nu Hordofaa",
      formTitle: "Ergaa Nuu Ergaa",
      nameLabel: "Maqaa Keessan",
      namePlaceholder: "Maqaa keessan",
      phoneLabel: "Lakkoofsa Bilbilaa",
      phonePlaceholder: "+251 900 000 000",
      emailLabel: "Imeelii (Dirqama miti)",
      emailPlaceholder: "imeelii@fakkenya.com",
      messageLabel: "Ergaa",
      messagePlaceholder: "Ergaa yookiin gaafii addaa keessan...",
      sendBtn: "Ergaa Ergi"
    },
    
    // Footer
    footer: {
      description: "Nyaata aadaa Itoophiyaa dhugaa jaalala fi aadaadhaan gara xarphee keessaniitti erga 2014 as fidinaa jirra.",
      weAccept: "Kaffaltii Fudhannu",
      quickLinks: "Geessituu Ariifachiisaa",
      branches: "Damee Keenya",
      branchMain: "Boolee - Damee Ijoo",
      branchPiazza: "Piyaazaa",
      branchMegenagna: "Meegenaañña",
      newsletter: "Oduu Haaraa",
      newsletterDesc: "Kennaa fi odeeffannoo haaraa argachuuf galmaa'aa",
      emailPlaceholder: "Imeelii keessan",
      copyright: "2024 Rozi Traditional Foods. Mirga Hunda Eeggateera.",
      developedBy: "Kan Hojjetame"
    },
    
    // Order Modal
    modal: {
      title: "Ajaja Keessan Galchaa",
      item: "Wanta",
      price: "Gatii",
      name: "Maqaa Keessan",
      phone: "Lakkoofsa Bilbilaa",
      location: "Bakka Geessu",
      note: "Qajeelfama Addaa (Dirqama miti)",
      confirm: "Ajaja Mirkaneessi"
    }
  },
  
  am: {
    // Navigation (Amharic)
    nav: {
      home: "መነሻ",
      ourStory: "ታሪካችን",
      menu: "ምናሌ",
      specialties: "ልዩ ምግቦች",
      contact: "ያነጋግሩን"
    },
    
    // Hero Section
    hero: {
      badge: "🌾 እውነተኛ ባህላዊ ምግቦች",
      title: "የኢትዮጵያን <span class='gradient-text'>ቅርስ</span><br>ቀምሱ",
      description: "ከትውልድ ወደ ትውልድ የሚተላላፉ የበለፀጉ ጣዕሞችና ዘመን የማያውቀው የምግብ አዘገጃጀት ይለማመዱ። እያንዳንዱ ምግብ ባህል፣ ታሪክና ፍቅር ያለው ታሪክ ነው።",
      exploreBtn: "ምናሌ ይመልከቱ",
      storyBtn: "ታሪካችን",
      stat1Title: "10+",
      stat1Text: "ዓመታት ልምድ",
      stat2Title: "50+",
      stat2Text: "ባህላዊ ምግቦች",
      stat3Title: "100%",
      stat3Text: "እውነተኛ አዘገጃጀቶች",
      scrollText: "ለመመልከት ይሸብልሉ",
      specialDish: "ልዩ ምግብ",
      rating: "ደረጃ"
    },
    
    // About Section
    about: {
      badge: "ታሪካችን",
      title: "ባህሎችን በመጠበቅ፣<br><span class='gradient-text'>በአንድ ምግብ በአንድ ጊዜ</span>",
      description: "ከአስር ዓመታት በላይ ሮዚ ባህላዊ ምግቦች ከትውልድ ወደ ትውልድ የሚተላለፉ እውነተኛ የኢትዮጵያ ምግቦችን በማቅረብ ላይ ነው።",
      heading: "በኢትዮጵያ ቅርስ ውስጥ ጉዞ",
      paragraph1: "በሮዚ ባህላዊ ምግቦች፣ እያንዳንዱ ምግብ የባህል፣ የታሪክ እና የቤተሰብ በዓል መሆኑን እናምናለን። የእኛ ኩሽና የጥንት አዘገጃጀቶች ከጠብ ማብሰያ ጋር የሚገናኙበት ቦታ ነው።",
      paragraph2: "ከእኛ ዋና ወጦች መዓዛ የሚሰማቸው ቅመማቅመሞች ጀምሮ እስከ ትኩስ እንጀራ ለስላሳ ሸካራ ሸካራ ድረስ፣ እያንዳንዱ ምግብ በፍቅር እና በኢትዮጵያ የምግብ ባህሎች ክብር ተዘጋጅቷል።",
      feature1Title: "ትኩስ ግብዓቶች",
      feature1Text: "100% ኦርጋኒክ እና በአካባቢው የሚገኝ",
      feature2Title: "ባህላዊ ዘዴዎች",
      feature2Text: "በጊዜ የተከበሩ የማብሰያ ዘዴዎች",
      feature3Title: "በፍቅር የተሰራ",
      feature3Text: "እያንዳንዱ ምግብ በጥንቃቄ የተዘጋጀ",
      viewMenuBtn: "ምናሌያችንን ይመልከቱ",
      awardBadge: "ሽልማት አሸናፊ"
    },
    
    // Menu Section
    menu: {
      badge: "ምናሌያችን",
      title: "የእኛን <span class='gradient-text'>ባህላዊ ደስታዎች</span> ያግኙ",
      description: "እያንዳንዱ ምግብ በእውነተኛ የኢትዮጵያ ቅመማቅመሞች እና ባህላዊ የማብሰያ ዘዴዎች ይዘጋጃል",
      orderNow: "አሁን ይዘዙ",
      popular: "ተወዳጅ",
      chefSpecial: "የሼፍ ልዩ",
      new: "አዲስ",
      
      beyaynetu: {
        name: "በያይነቱ",
        desc: "የተለያዩ ባህላዊ ወጦችና አትክልቶች ያሉበት የቬጀቴሪያን ድብልቅ"
      },
      doroWat: {
        name: "ዶሮ ወጥ",
        desc: "ቅመማ ቅመም ያለው የዶሮ ወጥ ከበሰለ እንቁላል ጋር፣ በእንጀራ ያገለግላል"
      },
      tibs: {
        name: "ጥብስ",
        desc: "በአትክልት፣ በሽንኩርት እና በባህላዊ ቅመማቅመሞች የተጠበሰ ስጋ"
      },
      kitfo: {
        name: "ክትፎ",
        desc: "በቅቤና በሚጣ የተቀመመ የኢትዮጵያ የበሬ ስጋ ታርታር"
      },
      shiro: {
        name: "ሽሮ ወጥ",
        desc: "በኢትዮጵያ ቅመማቅመሞች የተሰራ የሽምብራ ዱቄት ወጥ"
      },
      gomen: {
        name: "ጎመን",
        desc: "በነጭ ሽንኩርት፣ በዝንጅብልና በቅመማቅመም የተበሰለ ጎመን"
      }
    },
    
    // Specialties Section
    specialties: {
      badge: "ልዩ ድብልቆች",
      title: "የእኛ <span class='gradient-text'>የፊርማ ሳህኖች</span>",
      description: "ከቤተሰብና ከጓደኞች ጋር ለመካፈል ትክክል",
      orderNow: "አሁን ይዘዙ",
      bestValue: "ምርጥ እሴት",
      
      combo1: {
        name: "የቤተሰብ በዓል",
        desc: "ከ4-5 ሰዎች ለሚሆኑ በጣም ተወዳጅ ምግቦቻችንን ልዩ ምርጫ",
        item1: "ዶሮ ወጥ",
        item2: "ጥብስ",
        item3: "በያይነቱ",
        item4: "ትኩስ እንጀራ"
      },
      combo2: {
        name: "ዴሉክስ ኮምቦ",
        desc: "ለ6-8 ሰዎች የስጋና የቬጀቴሪያን አማራጮች ያሉበት ፕሪሚየም ምርጫ",
        item1: "ክትፎ",
        item2: "ዶሮ ወጥ",
        item3: "ሙሉ የቬጀቴሪያን ሳህን",
        item4: "ባህላዊ ቡና"
      },
      combo3: {
        name: "የቪጋን ደስታ",
        desc: "ለ3-4 ሰዎች 100% የእፅዋት መሰረት ባህላዊ ምግቦች",
        item1: "ሽሮ ወጥ",
        item2: "ጎመን",
        item3: "ምስር ወጥ",
        item4: "ትኩስ እንጀራ"
      }
    },
    
    // Contact Section
    contact: {
      badge: "ያነጋግሩን",
      title: "ይጎብኙን እና<br><span class='gradient-text'>ባህሉን ይቀምሱ</span>",
      description: "በሞቀ እና አስተናጋጅ ሁኔታ እውነተኛ የኢትዮጵያ ጣዕሞችን ለመለማመድ ይምጡ።",
      locationTitle: "አድራሻ",
      locationText: "አዲስ አበባ፣ ቦሌ<br>በአትላስ ሆቴል አቅራቢያ",
      phoneTitle: "ስልክ",
      phoneText: "+251 900 085 951<br>+251 949 292 418",
      hoursTitle: "የስራ ሰዓት",
      hoursText: "24/7 ክፍት<br>ሁልጊዜ ለእርስዎ እዚህ ነን",
      followUs: "ይከተሉን",
      formTitle: "መልዕክት ይላኩልን",
      nameLabel: "ስምዎ",
      namePlaceholder: "ስምዎን ያስገቡ",
      phoneLabel: "ስልክ ቁጥር",
      phonePlaceholder: "+251 900 000 000",
      emailLabel: "ኢሜይል (አማራጭ)",
      emailPlaceholder: "email@example.com",
      messageLabel: "መልዕክት",
      messagePlaceholder: "መልዕክትዎ ወይም ልዩ ጥያቄዎች...",
      sendBtn: "መልዕክት ይላኩ"
    },
    
    // Footer
    footer: {
      description: "ከ2014 ጀምሮ እውነተኛ የኢትዮጵያ ምግቦችን በፍቅር እና ባህል ወደ ጠረጴዛዎ እናመጣለን።",
      weAccept: "እንቀበላለን",
      quickLinks: "ፈጣን አገናኞች",
      branches: "ቅርንጫፎቻችን",
      branchMain: "ቦሌ - ዋና ቅርንጫፍ",
      branchPiazza: "ፒያሳ",
      branchMegenagna: "መገናኛ",
      newsletter: "የዜና ወረቀት",
      newsletterDesc: "ልዩ ቅናሾችና ዝማኔዎችን ለማግኘት ይመዝገቡ",
      emailPlaceholder: "ኢሜይልዎ",
      copyright: "2024 ሮዚ ባህላዊ ምግቦች። መብቱ በህግ የተጠበቀ ነው።",
      developedBy: "የተሰራው በ"
    },
    
    // Order Modal
    modal: {
      title: "ትእዛዝዎን ያድርጉ",
      item: "እቃ",
      price: "ዋጋ",
      name: "ስምዎ",
      phone: "ስልክ ቁጥር",
      location: "የማድረሻ አድራሻ",
      note: "ልዩ መመሪያዎች (አማራጭ)",
      confirm: "ትእዛዝ ያረጋግጡ"
    }
  }
};

// Get current language from localStorage or default to English
let currentLang = localStorage.getItem('roziLang') || 'en';

// Function to get translation
function t(key) {
  const keys = key.split('.');
  let value = translations[currentLang];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
}

// Function to update page content
function updateContent() {
  document.querySelectorAll('[data-translate]').forEach(element => {
    const key = element.getAttribute('data-translate');
    const translation = t(key);
    
    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
      element.placeholder = translation;
    } else {
      element.innerHTML = translation;
    }
  });
  
  // Update language selector
  const langMap = { en: 'EN', om: 'OM', am: 'አማ' };
  const currentLangEl = document.querySelector('.current-lang');
  if (currentLangEl) {
    currentLangEl.textContent = langMap[currentLang];
  }
  
  // Update HTML lang attribute
  document.documentElement.lang = currentLang;
  
  // Save to localStorage
  localStorage.setItem('roziLang', currentLang);
}

// Function to change language
function changeLanguage(lang) {
  currentLang = lang;
  updateContent();
  
  // Close dropdown
  const dropdown = document.getElementById('languageDropdown');
  if (dropdown) {
    dropdown.classList.remove('show');
  }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { translations, t, updateContent, changeLanguage, currentLang };
}
