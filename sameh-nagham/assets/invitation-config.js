// Sameh & Nagham: wedding invitation settings (English, with Arabic in `translations.ar` below).
// Build the site with:  python3 couples/build.py sameh-nagham dist/sameh-nagham
// Couple's rule: every change is made in BOTH languages (English here, Arabic under translations.ar).

window.invitationConfig = {
  // --- Couple and date ---
  initials: "S & N",
  headline: "Sameh & Nagham",
  headline_subtitle: "Are getting married!",
  message: "We would be honoured to have you with us as we begin our life together.",
  page_title: "Sameh & Nagham: Wedding Invitation",

  event_date: "2027-01-01T19:00:00",      // Friday, 1 January 2027, 7:00 PM
  event_end_date: "2027-01-01T23:00:00",  // the wedding ends at 11 PM
  ceremony_time: "19:00",
  reception_time: "20:00",

  // --- Look ---
  style_name: "palm-zoom",
  font_family: "Cormorant Garamond",    // normal upper/lower case, easy to read on a phone
  text_color: "#5a5248",
  envelope_text_color: "#5a5248",
  block_text_color: "#1a1a1a",
  headline_font_size: 42,
  envelope_font_size: 18,
  date_font_size: 16,
  date_position: "above",

  // --- Envelope opening ---
  envelope: {
    enabled: true,
    seal_image: "assets/wax-seal.webp",   // photo of the couple's S&N wax seal
    font: "Cairo",                        // all the envelope's wording (the invitation inside keeps its own fonts)
    seal_color: "#6e1424",                // matches the seal (focus ring, card names)
    paper_color: "#f3ecdf",
    liner_color: "#5e1220",
    ink_color: "#5a4636",
    invited_text: "You are invited",
    letter_text: "Together with their families",
    tap_text: "Tap to open"
  },

  music_url: "assets/birdsong.mp3",       // a soft blackbird, one phrase every few seconds (see SOUNDS.md); starts when the envelope is tapped
  custom_video_url: "",
  cover_video_url: "assets/palm-garden-slow.mp4",
  scroll_hint: "Scroll down",   // shown at the bottom of the first screen after opening  // the palm-garden cover at 70% speed, re-timed smoothly (see SOUNDS.md)

  // --- Sections (no gift list) ---
  blocks: ["verse", "memory", "countdown", "venue", "timeline", "faq"],   // "verse" = the Quran verse, first after the cover; "memory" = the childhood dance video

  // --- RSVP: kept short. Name, coming or not, how many, and an optional message. No deadline. ---
  default_max_guests: 5,
  rsvp_config: {
    showEmail: false,
    showPhone: false,
    showGuestCount: true,
    showDietaryOptions: false,
    showOtherDietary: false,
    showMessage: true,
    showSongRequest: false,
    customQuestions: []
  },
  // Replies reach the couple only if this is set: their WhatsApp number, international form,
  // digits only (e.g. "201001234567"). Guests then get a "Send on WhatsApp" button after the form.
  rsvp_whatsapp: "",                   // set in couples/sameh-nagham/private.json (kept out of git)
  // Live dashboard: the web app address of the Google Sheet script (dashboard/google-sheet-script.gs).
  tracking_url: "",                    // set in couples/sameh-nagham/private.json (kept out of git)

  // --- Section content ---
  block_content: {
    // Card colour for each section. (Without this the app reuses the countdown's background
    // colour, which now matches the page, so the cards would disappear.)
    blockAccentColors: { venue: "#f5f0e6", timeline: "#f5f0e6", faq: "#f5f0e6" },

    // Surah Ar-Rum 30:21, shown in Arabic in both languages; the translation only in English.
    verse: {
      intro: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      text: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً إِنَّ فِي ذَلِكَ لَآيَاتٍ لِقَوْمٍ يَتَفَكَّرُونَ",
      reference: "Surah Ar-Rum, 30:21",
      translation: "And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought."
    },

    // The couple dancing as children: muted, looping, soft-edged (couples/sameh-nagham/childhood-dance.mp4).
    memory: {
      video: "assets/childhood-dance.mp4",
      poster: "assets/childhood-dance.jpg",
      caption: "Where it all began"
    },

    countdown: {
      targetDate: "2027-01-01T19:00:00",
      message: "Until we say I do",
      backgroundColor: "#f8f5f2",           // same plain cream as the other sections
      showEmbroidery: false
    },

    // Exact address still to be confirmed with the couple. Until then the map preview is off and
    // "Get directions" searches Google Maps for the hall by name.
    venue: { name: "Seven Star Wedding Hall", address: "Cairo, Egypt" },
    venueDays: [
      {
        label: "Venue",
        name: "Seven Star Wedding Hall",
        address: "Cairo, Egypt",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Seven%20Star%20wedding%20hall%20Cairo",
        showMap: false
      }
    ],

    timelineDays: [
      {
        label: "Wedding Day",
        items: [
          { time: "7:00 PM", title: "Guests Arrive", description: "Welcome drinks as everyone arrives and finds their seat." },
          { time: "7:45 PM", title: "Zaffa & Grand Entrance", description: "Sameh & Nagham make their entrance." },
          { time: "8:15 PM", title: "First Dance", description: "The couple's first dance as husband and wife." },
          { time: "9:00 PM", title: "Dinner", description: "Dinner is served." },
          { time: "10:00 PM", title: "Cake & Celebration", description: "Cake cutting, music and dancing." },
          { time: "11:00 PM", title: "Farewell", description: "The celebration ends at 11 PM." }
        ]
      }
    ],

    faq: [
      { question: "What time should I arrive?", answer: "Doors open at 7:00 PM. Please arrive by 7:30 PM so you don't miss the couple's entrance." },
      { question: "How do I get to the venue?", answer: "Tap “Get directions” in the Venue section to open the hall in Google Maps." },
      { question: "Can I bring someone with me?", answer: "We've planned for the guests named on your invitation. If you have any questions, please contact Sameh or Nagham directly." },
      { question: "Do I need to RSVP?", answer: "Yes, please. Let us know whether you can come using the short form below. It only takes a few seconds." }
    ]
  },

  // --- Arabic (Egyptian) ---
  // Only what differs from the English above. Lists (schedule, FAQ, venue) are given in full.
  translations: {
    ar: {
      headline: "سامح ونغم",
      scroll_hint: "انزل لتحت",
      headline_subtitle: "بيعزموكم على فرحهم",
      message: "هيفرّحنا جداً إنكم تكونوا معانا وإحنا بنبدأ حياتنا سوا.",
      page_title: "فرح سامح ونغم",
      envelope: {
        names: "سامح ونغم",
        invited_text: "إنتوا معزومين",
        letter_text: "مستنيينكم في فرح",
        tap_text: "دوس وافتح الدعوة"
      },

      // The invitation's own labels (section titles, RSVP form, buttons), reworded in Egyptian Arabic.
      ui_text: {
        tapToOpen: "دوس وافتح",
        scrollDown: "انزل لتحت",
        scrollForRSVP: "انزل لتحت وأكّد حضورك",
        inviteLine: "مستنيينكم تحتفلوا معانا باليوم الحلو ده",
        countdown: "فاضل على الفرح",
        theDayHasArrived: "النهارده الفرح!",
        minutes: "دقايق",
        seconds: "ثواني",
        venue: "مكان الفرح",
        getDirections: "افتح الخريطة",
        openInGoogleMaps: "افتح على خرائط جوجل",
        daySchedule: "برنامج الفرح",
        whatWeHavePlanned: "اللي محضّرينه ليكم",
        faq: "لو عندك أسئلة",
        rsvpTitle: "هتيجي بجد؟",
        rsvpSubtitle: "وجودكم معانا هيفرّحنا",
        fullName: "اسمك بالكامل",
        yourName: "اسمك",
        willYouAttend: "هتقدر تيجي؟",
        yesIWillAttend: "أيوه، هاجي",
        noICantAttend: "مش هقدر آجي",
        numberOfGuests: "هتيجوا كام فرد؟ (وانت منهم)",
        maxLabel: "أقصى عدد",
        messageToCouple: "كلمة للعرسان (لو حابب)",
        writeUsMessage: "اكتبلنا كلمتين...",
        sendConfirmation: "ابعت الرد",
        requiredFields: "لو سمحت املا الخانات المطلوبة",
        thankYou: "متشكرين جداً!",
        confirmationReceived: "ردّك وصلنا. نشوفكم على خير!",
        confirmationSent: "ردّك اتبعت!",
        confirmationError: "حصلت مشكلة وإحنا بنبعت. جرّب تاني لو سمحت.",
        addToCalendar: "سجّل الميعاد عندك",
        dontForgetDate: "عشان اليوم ده ميفوتكش"
      },

      // The "Send on WhatsApp" step after the RSVP form, and the message the couple receives.
      rsvp_whatsapp_text: {
        title: "خطوة أخيرة",
        body: "ابعت ردّك على واتساب عشان يوصل ل{names}.",
        button: "ابعت على واتساب",
        close: "اقفل",
        heading: "الرد على دعوة فرح {names}",
        name: "الاسم", attending: "الحضور", yes: "أيوه، هاجي إن شاء الله", no: "للأسف مش هقدر آجي",
        guests: "عدد الأفراد", message: "رسالة"
      },

      block_content: {
        verse: { reference: "سورة الروم، الآية ٢١", translation: "" },
        memory: { caption: "من وإحنا صغيرين" },
        countdown: { message: "مستنيين اليوم ده على نار" },
        venue: { name: "قاعة أفراح سيفن ستار", address: "القاهرة، مصر" },
        venueDays: [
          {
            label: "مكان الفرح",
            name: "قاعة أفراح سيفن ستار",
            address: "القاهرة، مصر",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Seven%20Star%20wedding%20hall%20Cairo",
            showMap: false
          }
        ],
        timelineDays: [
          {
            label: "يوم الفرح",
            items: [
              { time: "٧:٠٠ م", title: "استقبال المعازيم", description: "مشروبات ترحيب لحد ما الكل يوصل وياخد مكانه." },
              { time: "٧:٤٥ م", title: "الزفة ودخلة العرسان", description: "دخلة سامح ونغم." },
              { time: "٨:١٥ م", title: "رقصة السلو", description: "أول رقصة للعرسان مع بعض." },
              { time: "٩:٠٠ م", title: "العشا", description: "العشا جاهز." },
              { time: "١٠:٠٠ م", title: "التورتة والسهرة", description: "تقطيع التورتة ورقص ومزيكا." },
              { time: "١١:٠٠ م", title: "ختام الفرح", description: "الفرح بيخلص الساعة ١١ بالليل." }
            ]
          }
        ],
        faq: [
          { question: "أوصل الساعة كام؟", answer: "الأبواب بتفتح الساعة ٧ بالليل. ياريت توصلوا قبل ٧:٣٠ عشان الزفة متفوتكمش." },
          { question: "أوصل القاعة إزاي؟", answer: "دوس على «افتح الخريطة» في جزء مكان الفرح، وهتلاقي القاعة على خرائط جوجل." },
          { question: "ينفع أجيب حد معايا؟", answer: "إحنا عاملين حسابنا على الأسامي اللي في الدعوة. لو عندك أي سؤال كلّم سامح أو نغم على طول." },
          { question: "لازم أأكد حضوري؟", answer: "أيوه ياريت. قولنا هتيجي ولا لأ من الفورم الصغيرة اللي تحت، مش هتاخد منك غير ثواني." }
        ]
      }
    }
  }
};

// From private.json (not in git)
Object.assign(window.invitationConfig, {"rsvp_whatsapp": "201127060097", "tracking_url": "https://script.google.com/macros/s/AKfycbxJMdFiM4i7O0dqKxgXpj8qSsuYzQBqVOHuDFTuRvRiDEbOoBQJBqYFryR3FGGUjESSng/exec"});
