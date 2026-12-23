/**
 * Riya weds Chandan — Centralized Editable Wedding Configuration
 * Strictly preserves every supplied name, date, Bengali spelling, address,
 * Google Maps URL, and event sequence from the Master Prompt.
 */
window.WEDDING_DATA = {
  meta: {
    pageTitle: "Riya weds Chandan · 22 February 2027",
    ogTitle: "Riya weds Chandan",
    ogDescription: "শুভ বিবাহ · Monday, 22 February 2027 · Ispat Nivas, Durgapur",
    // Update to your final GitHub Pages HTTPS origin before deployment
    siteUrl: "https://avisekhbowri.github.io/riya-and-chandan/",
    countdownTargetISO: "2027-02-22T00:00:00+05:30",
    timeZone: "Asia/Kolkata"
  },

  couple: {
    bride: "Riya",
    brideFull: "Riya Bauri",
    brideBn: "রিয়া বাউরি",
    brideParentsBn: "পিতা সামন্ত বাউরি · মাতা চন্দনা বাউরি",
    brideParentsEn: "Daughter of Samanta Bauri & Chandana Bauri",

    groom: "Chandan",
    groomFull: "Chandan Patradhar",
    groomBn: "চন্দন পাত্রধর",
    groomParentsBn: "পিতা গণেশ পাত্রধর · মাতা লতিকা পাত্রধর",
    groomParentsEn: "Son of Ganesh Patradhar & Latika Patradhar",

    monogram: "RC",
    displayDate: "22 • 02 • 2027",
    weddingDateEn: "Monday, 22 February 2027",
    weddingDateBn: "বাংলা তারিখ · ৯ই ফাল্গুন",
    hostedByEn: "Bauri & Patradhar families",
    hostedByBn: "বাউরি ও পাত্রধর পরিবার।"
  },

  audio: {
    primary: "assets/audio/background.mp3",
    fallback: "assets/audio/background.m4a",
    volume: 0.72
  },

  // Film auto-playback pacing (seconds). null = wait for guest / manual reading.
  autoplayDurations: {
    scene02: 6,
    scene03: 10,
    scene04: 9,
    scene05: null, // Shubho Drishti waits for interaction
    event01: 8,
    event02: 8,
    event03: 10,
    event04: 8,
    scene15: 12,
    scene16: null, // Family letter manual reading
    scene17: null, // Venue manual reading
    scene18: 12
  },

  events: [
    {
      id: "event01",
      number: "01",
      titleEn: "Gaye Holud / Haldi",
      titleBn: "গায়ে হলুদ",
      dateEn: "Sunday, 21 February 2027",
      dateBn: "বাংলা তারিখ · ৮ই ফাল্গুন",
      timeText: null, // Intentionally hidden
      venueLines: [
        "17/15 Gurunanak Road,",
        "A-Zone, Durgapur-713204,",
        "West Bengal, India"
      ],
      lineBn: "হলুদের রঙে আর হাসির ছোঁয়ায় রাঙুক এই দিন।",
      lineEn: "A touch of turmeric, a shower of petals and the laughter of loved ones.",
      icsFile: "assets/calendars/gaye-holud.ics",
      calendarLabel: "Add to Calendar",
      googleCalUrl:
        "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
        encodeURIComponent("Gaye Holud / Haldi — Riya weds Chandan") +
        "&dates=20270221/20270222&location=" +
        encodeURIComponent("17/15 Gurunanak Road, A-Zone, Durgapur-713204, West Bengal, India") +
        "&details=" +
        encodeURIComponent("গায়ে হলুদ · A touch of turmeric, a shower of petals and the laughter of loved ones.") +
        "&ctz=Asia/Kolkata"
    },
    {
      id: "event02",
      number: "02",
      titleEn: "Aiburo Bhaat",
      titleBn: "আইবুড়োভাত",
      dateEn: "Sunday, 21 February 2027",
      dateBn: "বাংলা তারিখ · ৮ই ফাল্গুন",
      timeText: null, // Intentionally hidden
      venueLines: [
        "17/15 Gurunanak Road,",
        "A-Zone, Durgapur-713204,",
        "West Bengal, India"
      ],
      lineBn: "ভাতের থালায় মাখামাখি বাড়ির সবার ভালোবাসা।",
      lineEn: "A family feast before the wedding, with memories in every favourite dish.",
      icsFile: "assets/calendars/aiburo-bhaat.ics",
      calendarLabel: "Add to Calendar",
      googleCalUrl:
        "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
        encodeURIComponent("Aiburo Bhaat — Riya weds Chandan") +
        "&dates=20270221/20270222&location=" +
        encodeURIComponent("17/15 Gurunanak Road, A-Zone, Durgapur-713204, West Bengal, India") +
        "&details=" +
        encodeURIComponent("আইবুড়োভাত · A family feast before the wedding, with memories in every favourite dish.") +
        "&ctz=Asia/Kolkata"
    },
    {
      id: "event03",
      number: "03",
      titleEn: "Shubho Bibaho",
      titleBn: "শুভ বিবাহ",
      dateEn: "Monday, 22 February 2027",
      dateBn: "বাংলা তারিখ · ৯ই ফাল্গুন",
      timeText: null, // Intentionally hidden
      venueLines: [
        "Durgapur Ispat Nivas,",
        "Durgapur-713204,",
        "West Bengal, India"
      ],
      lineBn: "শঙ্খধ্বনি আর উলুধ্বনির মাঝে দুই হৃদয়ের মিলন।",
      lineEn: "Two lives meet beneath the wedding canopy, surrounded by blessings.",
      icsFile: "assets/calendars/shubho-bibaho.ics",
      calendarLabel: "Add to Calendar",
      googleCalUrl:
        "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
        encodeURIComponent("Shubho Bibaho — Riya weds Chandan") +
        "&dates=20270222/20270223&location=" +
        encodeURIComponent("Durgapur Ispat Nivas, Durgapur-713204, West Bengal, India") +
        "&details=" +
        encodeURIComponent("শুভ বিবাহ · Two lives meet beneath the wedding canopy, surrounded by blessings.") +
        "&ctz=Asia/Kolkata"
    },
    {
      id: "event04",
      number: "04",
      titleEn: "PritiBhoj / Reception",
      titleBn: "প্রীতিভোজ",
      dateEn: "Monday, 22 February 2027",
      dateBn: "বাংলা তারিখ · ৯ই ফাল্গুন",
      timeText: "7:30 PM onwards",
      timeZoneNote: "Time zone: IST",
      venueLines: [
        "Durgapur Ispat Nivas,",
        "Durgapur-713204,",
        "West Bengal, India"
      ],
      lineBn: "একসঙ্গে পাত পেড়ে নতুন আত্মীয়তার আনন্দ ভাগ করে নিই।",
      lineEn: "Join both families at the table as we celebrate a new bond.",
      icsFile: "assets/calendars/pritibhoj-reception.ics",
      calendarLabel: "Add Reception to Calendar",
      // No ending time specified; DTSTART only in ICS; Google Calendar uses start-only nominal instant
      googleCalUrl:
        "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
        encodeURIComponent("PritiBhoj / Reception — Riya weds Chandan") +
        "&dates=20270222T140000Z/20270222T140000Z&location=" +
        encodeURIComponent("Durgapur Ispat Nivas, Durgapur-713204, West Bengal, India") +
        "&details=" +
        encodeURIComponent("প্রীতিভোজ · 7:30 PM onwards (IST). Join both families at the table as we celebrate a new bond.") +
        "&ctz=Asia/Kolkata"
    }
  ],

  traditions: [
    { name: "Saat Paak", desc: "The bride circles the groom seven times." },
    { name: "Shubho Drishti", desc: "The couple exchange a first ceremonial glance." },
    { name: "Mala Bodol", desc: "They exchange garlands." },
    { name: "Sampradan", desc: "The families bless the union as the couple’s hands are joined." },
    { name: "Sindoor Daan", desc: "The groom applies vermilion to the bride’s hair parting." }
  ],

  venues: [
    {
      id: "venue-prewedding",
      label: "Venue 01 — Pre-Wedding Festivities",
      events: ["Gaye Holud / Haldi", "Aiburo Bhaat"],
      date: "21 February 2027",
      addressLines: ["17/15 Gurunanak Road,", "A-Zone,", "Durgapur-713204,", "West Bengal, India"],
      copyText: "17/15 Gurunanak Road, A-Zone, Durgapur-713204, West Bengal, India",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=17%2F15%20Gurunanak%20Road%2C%20A-Zone%2C%20Durgapur-713204%2C%20West%20Bengal",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=17%2F15%20Gurunanak%20Road%2C%20A-Zone%2C%20Durgapur-713204%2C%20West%20Bengal",
      embedUrl: "https://maps.google.com/maps?q=17%2F15%20Gurunanak%20Road%2C%20A-Zone%2C%20Durgapur-713204%2C%20West%20Bengal&t=&z=15&ie=UTF8&iwloc=&output=embed"
    },
    {
      id: "venue-wedding",
      label: "Venue 02 — Wedding & Reception",
      events: ["Shubho Bibaho", "PritiBhoj / Reception"],
      date: "22 February 2027",
      addressLines: ["Durgapur Ispat Nivas,", "Durgapur-713204,", "West Bengal, India"],
      copyText: "Durgapur Ispat Nivas, Durgapur-713204, West Bengal, India",
      mapsUrl: "https://maps.app.goo.gl/CL5UjubToDAvUKBy8",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Durgapur%20Ispat%20Nivas%2C%20Durgapur-713204%2C%20West%20Bengal",
      embedUrl: "https://maps.google.com/maps?q=Durgapur%20Ispat%20Nivas%2C%20Durgapur-713204%2C%20West%20Bengal&t=&z=15&ie=UTF8&iwloc=&output=embed"
    }
  ]
};
