export type Locale = "en" | "hi";

export interface Dictionary {
  topBar: {
    greeting: string;
    location: string;
    language: string;
  };
  nav: {
    home: string;
    about: string;
    deity: string;
    temple: string;
    events: string;
    activities: string;
    gallery: string;
    membership: string;
    volunteer: string;
    donations: string;
    contact: string;
    donateNow: string;
    admin: string;
  };
  hero: {
    smallHeading: string;
    mainHeading: string;
    subHeading: string;
    hindiVerse: string;
    exploreTemple: string;
    upcomingEvents: string;
    donateNow: string;
  };
  sections: {
    welcomeHeading: string;
    readMore: string;
    aboutDeityHeading: string;
    learnMore: string;
    missionHeading: string;
    missionSub: string;
    templeHeading: string;
    templeSub: string;
    eventsHeading: string;
    eventsSub: string;
    viewAllEvents: string;
    activitiesHeading: string;
    activitiesSub: string;
    donationHeading: string;
    donationDesc: string;
    galleryHeading: string;
    gallerySub: string;
    membershipHeading: string;
    membershipSub: string;
    contactHeading: string;
    contactSub: string;
    countdownLabel: string;
    liveDarshanHeading: string;
  };
  footer: {
    quickLinks: string;
    upcomingEvents: string;
    contactInfo: string;
    newsletterHeading: string;
    newsletterPlaceholder: string;
    subscribe: string;
    privacy: string;
    terms: string;
    donationPolicy: string;
    copyright: string;
  };
  common: {
    registerNow: string;
    loading: string;
    submit: string;
    placeholderNotice: string;
    notTaxDeductible: string;
    timezoneNote: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    topBar: {
      greeting: "Jai Shri Shyam",
      location: "Geelong, Victoria, Australia",
      language: "हिन्दी",
    },
    nav: {
      home: "Home",
      about: "About Us",
      deity: "Shri Khatu Shyam Ji",
      temple: "Temple & Darshan",
      events: "Events & Festivals",
      activities: "Cultural & Educational",
      gallery: "Gallery",
      membership: "Membership",
      volunteer: "Volunteer / Seva",
      donations: "Donations",
      contact: "Contact Us",
      donateNow: "Donate Now",
      admin: "Admin Portal",
    },
    hero: {
      smallHeading: "Welcome to Khatu Shyam Geelong",
      mainHeading: "Faith, Devotion & Community",
      subHeading:
        "Bringing spirituality, Indian culture, education, and community together in the heart of Geelong, Australia.",
      hindiVerse: "हारे का सहारा, बाबा श्याम हमारा।",
      exploreTemple: "Explore Our Temple",
      upcomingEvents: "Upcoming Events",
      donateNow: "Donate Now",
    },
    sections: {
      welcomeHeading: "Welcome to Khatu Shyam Geelong",
      readMore: "Read More",
      aboutDeityHeading: "About Shri Khatu Shyam Ji",
      learnMore: "Learn More",
      missionHeading: "Our Mission",
      missionSub:
        "Six pillars guiding our spiritual, cultural, educational, and charitable service in Geelong.",
      templeHeading: "Temple & Darshan",
      templeSub:
        "Aarti timings, darshan hours, bhajan schedules, and visitor guidance (editable via the admin dashboard).",
      eventsHeading: "Upcoming Events & Festivals",
      eventsSub:
        "Gather with devotees across Geelong and Victoria for bhajans, Ekadashi celebrations, and sacred festivals.",
      viewAllEvents: "View All Events",
      activitiesHeading: "Cultural & Educational Activities",
      activitiesSub:
        "Proposed community programs nurturing Indian heritage, Hindi language, mindfulness, and values across generations.",
      donationHeading: "Support Faith, Culture & Community",
      donationDesc:
        "Your generous contribution can help support spiritual activities, cultural programs, educational initiatives, and community development.",
      galleryHeading: "Photo & Video Gallery",
      gallerySub:
        "Sacred moments of devotion, festivals, bhajan sandhya, and community fellowship.",
      membershipHeading: "Become a Part of Our Shyam Family",
      membershipSub:
        "Join us as a member, volunteer, seva participant, or event sponsor to help nurture our growing community.",
      contactHeading: "Contact & Location",
      contactSub:
        "Reach out with enquiries regarding darshan, upcoming events, membership, seva, or cultural programs.",
      countdownLabel: "Next Featured Celebration",
      liveDarshanHeading: "Live Darshan",
    },
    footer: {
      quickLinks: "Quick Links",
      upcomingEvents: "Upcoming Events",
      contactInfo: "Contact Information",
      newsletterHeading: "Community Newsletter",
      newsletterPlaceholder: "Enter your email address",
      subscribe: "Subscribe",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      donationPolicy: "Donation & Refund Policy",
      copyright:
        "Copyright © 2027 Khatu Shyam Geelong – Cultural and Educational Society. All Rights Reserved.",
    },
    common: {
      registerNow: "Register Now",
      loading: "Loading…",
      submit: "Submit",
      placeholderNotice:
        "Details marked as to be confirmed (TBC) are editable placeholders until officially verified by the committee.",
      notTaxDeductible:
        "Donations are currently not advertised as tax-deductible unless officially confirmed by the Society.",
      timezoneNote: "All event schedules are displayed in Australia/Melbourne time (AEST/AEDT).",
    },
  },
  hi: {
    topBar: {
      greeting: "जय श्री श्याम",
      location: "जिलॉन्ग, विक्टोरिया, ऑस्ट्रेलिया",
      language: "English",
    },
    nav: {
      home: "मुख्य पृष्ठ",
      about: "हमारे बारे में",
      deity: "श्री खाटू श्याम जी",
      temple: "मंदिर एवं दर्शन",
      events: "कार्यक्रम एवं उत्सव",
      activities: "सांस्कृतिक एवं शैक्षिक",
      gallery: "गैलरी",
      membership: "सदस्यता",
      volunteer: "स्वयंसेवक / सेवा",
      donations: "दान",
      contact: "संपर्क करें",
      donateNow: "दान करें",
      admin: "एडमिन पोर्टल",
    },
    hero: {
      smallHeading: "खाटू श्याम जिलॉन्ग में आपका स्वागत है",
      mainHeading: "श्रद्धा, भक्ति और समुदाय",
      subHeading:
        "जिलॉन्ग, ऑस्ट्रेलिया के हृदय में आध्यात्मिकता, भारतीय संस्कृति, शिक्षा और समुदाय को एक साथ लाना।",
      hindiVerse: "हारे का सहारा, बाबा श्याम हमारा।",
      exploreTemple: "मंदिर एवं दर्शन देखें",
      upcomingEvents: "आगामी कार्यक्रम",
      donateNow: "दान करें",
    },
    sections: {
      welcomeHeading: "खाटू श्याम जिलॉन्ग में आपका स्वागत है",
      readMore: "और पढ़ें",
      aboutDeityHeading: "श्री खाटू श्याम जी के बारे में",
      learnMore: "अधिक जानें",
      missionHeading: "हमारा उद्देश्य",
      missionSub:
        "जिलॉन्ग में हमारी आध्यात्मिक, सांस्कृतिक, शैक्षिक और सेवा गतिविधियों का मार्गदर्शन करने वाले छह स्तंभ।",
      templeHeading: "मंदिर एवं दर्शन",
      templeSub:
        "आरती का समय, दर्शन घंटे, भजन कार्यक्रम और आगंतुक जानकारी (एडमिन डैशबोर्ड से संपादनीय)।",
      eventsHeading: "आगामी कार्यक्रम एवं उत्सव",
      eventsSub:
        "भजन संध्या, एकादशी उत्सव और पावन त्योहारों के लिए जिलॉन्ग और विक्टोरिया के भक्तों के साथ जुड़ें।",
      viewAllEvents: "सभी कार्यक्रम देखें",
      activitiesHeading: "सांस्कृतिक एवं शैक्षिक गतिविधियाँ",
      activitiesSub:
        "भारतीय विरासत, हिंदी भाषा, ध्यान और संस्कारों को संवारने वाले प्रस्तावित सामुदायिक कार्यक्रम।",
      donationHeading: "श्रद्धा, संस्कृति और समुदाय का समर्थन करें",
      donationDesc:
        "आपका उदार योगदान आध्यात्मिक गतिविधियों, सांस्कृतिक कार्यक्रमों, शैक्षिक पहलों और सामुदायिक विकास में सहयोग देता है।",
      galleryHeading: "फोटो और वीडियो गैलरी",
      gallerySub: "भक्ति, उत्सवों, भजन संध्या और सामुदायिक मिलन के पावन क्षण।",
      membershipHeading: "हमारे श्याम परिवार का हिस्सा बनें",
      membershipSub:
        "सदस्य, स्वयंसेवक, सेवा भागीदार या कार्यक्रम प्रायोजक के रूप में हमारे बढ़ते समुदाय से जुड़ें।",
      contactHeading: "संपर्क और स्थान",
      contactSub:
        "दर्शन, आगामी कार्यक्रमों, सदस्यता, सेवा या सांस्कृतिक गतिविधियों से संबंधित पूछताछ के लिए संपर्क करें।",
      countdownLabel: "अगला प्रमुख उत्सव",
      liveDarshanHeading: "लाइव दर्शन",
    },
    footer: {
      quickLinks: "त्वरित लिंक",
      upcomingEvents: "आगामी कार्यक्रम",
      contactInfo: "संपर्क जानकारी",
      newsletterHeading: "सामुदायिक समाचार पत्र",
      newsletterPlaceholder: "अपना ईमेल पता दर्ज करें",
      subscribe: "सदस्यता लें",
      privacy: "गोपनीयता नीति",
      terms: "नियम एवं शर्तें",
      donationPolicy: "दान एवं रिफंड नीति",
      copyright:
        "© 2027 खाटू श्याम जिलॉन्ग – कल्चरल एंड एजुकेशनल सोसाइटी। सर्वाधिकार सुरक्षित।",
    },
    common: {
      registerNow: "पंजीकरण करें",
      loading: "लोड हो रहा है…",
      submit: "जमा करें",
      placeholderNotice:
        "‘पुष्टि शेष’ के रूप में चिह्नित विवरण समिति द्वारा आधिकारिक पुष्टि होने तक संपादनीय प्लेसहोल्डर हैं।",
      notTaxDeductible:
        "जब तक सोसाइटी द्वारा आधिकारिक रूप से पुष्टि न हो, दान को कर-कटौती योग्य नहीं दर्शाया जाता।",
      timezoneNote: "सभी कार्यक्रमों का समय Australia/Melbourne (AEST/AEDT) के अनुसार है।",
    },
  },
};
