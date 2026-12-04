// src/data/books.js
// -----------------------------------------------------
// Chei UPPERCASE pentru prices/availability (PDF/EPUB/PAPERBACK/AUDIOBOOK)

export const BOOKS = [
  // ————————————————————————————————————————————————
  // 1. O zi de care să-ți amintești (RO)
  // ————————————————————————————————————————————————
  {
    id: "o-zi-ro",
    addedAt: "2025-10-27T10:00:00Z",
    lang: "RO",
    currency: "RON",

    title: "O zi de care să-ți amintești",
    seoTitle: "O zi de care să-ți amintești – carte de călătorie Filipine | Mida Malena",
    subtitle: "Filipine – o carte despre curajul de a începe o călătorie chiar când nu ai planul complet.",
    seoDescription: "O zi de care să-ți amintești este un jurnal de călătorie despre curajul de a pleca singur în lume și despre întâlnirea cu tine însuți, pe fundalul insulei Palawan din Filipine.",
    
    author: "Mida Malena",
    genre: "Jurnal de călătorie · Experiențe reale",
    location: "Filipine",
    year: 2023,
    publisher: "Dreams Publishing House",

   
    formatDetails: {
      eBook: {
        type: "pdf",
        pages: 272,
        isbn: "978-606-94962-8-2",
      },
      epub: {
        pages: null,
        isbn: "978-606-94962-8-2",
      },
      paperback: {
        pages: 272,
        isbn: "978-606-95545-7-9",
        dimensions: "148 x 210 mm",
        weight: "380 gr.",
      },
    },

    coverUrl: "/assets/books/gallery/o-zi-de-care-sa-ti-amintesti-cover.JPEG",
    extraImage: "/assets/books/gallery/o-zi-de-care-sa-ti-amintesti-back.JPEG",

    sampleUrl: "/files/sample-o-zi-de-care-sa-ti-amintesti-ro.pdf",

    tags: ["eBook", "PDF", "EPUB", "călătorii"],
    format: "eBook",

    prices: { PDF: 40, EPUB: 40, PAPERBACK: 60, AUDIOBOOK: 0 },
    availability: { PDF: true, EPUB: true, PAPERBACK: true, AUDIOBOOK: false },

    files: {
      PDF:  "o-zi-de-care-sa-ti-amintesti.pdf",
      EPUB: "o-zi-de-care-sa-ti-amintesti.epub",
    },

    description: [
      "Nu trebuie să fi fost în Filipine. Trebuie doar să fi simțit că trebuie să pleci – ca să te auzi din nou.",
      "Filipine este doar fundalul. Povestea reală e alta: ce se întâmplă în tine când pleci singur(ă), când nu mai ai unde să te ascunzi și începi să te întâlnești cu propriile frământări.",
      "Yda pornește împinsă de o forță pe care nu și-o poate explica. Nu știe exact ce caută, dar speră să găsească răspunsuri. Iar drumul o duce în Palawan – nu doar ca să admire insula, ci ca să-și exploreze interiorul și să-și depășească barierele mentale auto-impuse.",
      "„O zi de care să-ți amintești” e un jurnal viu – cu lumină, haos, oameni, locuri și întâmplări care apar o singură dată și totuși rămân. Cu fiecare pagină parcursă, simți ce a trăit Yda.",
      "Nu locurile ne schimbă, ci felul în care alegem să le trăim.",
      "Aceasta nu este:",
      "– un ghid de călătorie",
      "– o listă cu „ce să mănânci” și „unde să mergi”",
      "– o carte despre Filipine ca destinație",
      "Este o carte despre curajul de a pleca fără toate răspunsurile – și despre schimbarea care începe discret.",
      "Cartea asta e pentru tine dacă:",
      "– simți că ai tot amânat o versiune mai adevărată a ta",
      "– vrei o escapadă care nu e „turism”, ci reset",
      "– ți-e dor de un semn că e ok să pornești chiar și când nu ai planul complet",
    ],  
    
    targ: {
      visible: true,
      price: 55,
      launch: false,
    },

    hidden: false,
  },

  // ————————————————————————————————————————————————
  // 1-1. O zi de care să-ți amintești (EN) – SOON
  // ————————————————————————————————————————————————
  {
    id: "o-zi-en",
    addedAt: "2025-10-28T10:00:00Z",
    lang: "EN",
    currency: "EUR",

    title: "A Day to Remember",
    subtitle: "Travel Journal in the Philippines",
    author: "Mida Malena",
    genre: "Travel Journal · Real Experiences",
    location: "Philippines",
    year: 2026,
    publisher: "Independent Publisher Mida Malena",

    formatDetails: {
      ebook:     { pages: null, isbn: "" },
      paperback: { pages: null, isbn: "", dimensions: "", weight: "" },
    },

    coverUrl: "/assets/books/gallery/o-zi-de-care-sa-ti-amintesti-cover.JPEG",
    extraImage: "/assets/books/gallery/o-zi-de-care-sa-ti-amintesti-back.JPEG",

    sampleUrl: "/files/sample-o-zi-de-care-sa-ti-amintesti-ro.pdf",

    tags: ["eBook", "PDF", "EPUB", "travel"],
    format: "eBook",

    prices: { PDF: 0, EPUB: 0, PAPERBACK: 0, AUDIOBOOK: 0 },
    availability: { PDF: false, EPUB: false, PAPERBACK: false, AUDIOBOOK: false },

    files: {},

    description: `English edition coming soon.`,
    hidden: true,
  },

  // ————————————————————————————————————————————————
  // 2. Zile și nopți de Vietnam 1 - Bucăți dintr-un suflet nomad (RO)
  // ————————————————————————————————————————————————
  {
    id: "vietnam-ro",
    addedAt: "2025-10-29T10:00:00Z",
    lang: "RO",
    currency: "RON",

    title: "Zile și nopți de Vietnam – Bucăți dintr-un suflet nomad",
    seoTitle: "Zile și nopți de Vietnam – Bucăți dintr-un suflet nomad | Mida Malena",
    subtitle: "Un drum fără dată de întoarcere. Nu pentru că nu te mai întorci, ci pentru că nu te mai întorci la fel.",
    seoDescription: "Zile și nopți de Vietnam este un jurnal de călătorie despre descoperirea sinelui prin experiențe reale, oameni neașteptați și locuri care devin oglinzi ale sufletului.",
    
    author: "Mida Malena",
    genre: "Jurnal de călătorie · Experiențe reale",
    location: "Vietnam",
    year: 2026,
    publisher: "Editura Midaway",

    formatDetails: {
      eBook: {
        type: "pdf",
        pages: 311,
        isbn: "978-630-95287-7-3"
      },
      epub: {
        pages: null, // la epub NU e obligatoriu
        isbn: "978-630-95287-8-0"
      },
      paperback: {
        pages: 334,
        isbn: "978-630-95287-6-6",
        dimensions: "148 x 210 mm",
        weight: "360 gr"
      }
    },

    coverUrl: "/assets/books/zile-si-nopti-de-vietnam-cover.png",
    extraImage: "/assets/books/zile-si-nopti-de-vietnam-spate.png",

    sampleUrl: "/files/sample-zile-si-nopti-de-vietnam-bucati-dintr-un-suflet-nomad-ro.pdf",

    tags: ["memorii", "călătorii", "cultură", "travel", "autentic"],
    format: "eBook",

    vendors: {
      novela: {
        url: "https://novela.ro/zile-si-nopti-de-vietnam-mida-malena-978-973-0-41386-1",
        label: "Novela",
        visible: false,
      },
    },

    prices: { PDF: 40, EPUB: 40, PAPERBACK: 60, AUDIOBOOK: 0 },
    availability: { PDF: true, EPUB: true, PAPERBACK: true, AUDIOBOOK: false },

    files: {
      PDF:  "zile-si-nopti-de-vietnam-1.pdf",
      EPUB: "zile-si-nopti-de-vietnam-1.epub",
    },

    description: [
      "Nu trebuie să fi fost în Vietnam. Trebuie doar să fi simțit că previzibilul nu te mai încape.",
      "„Zile și nopți de Vietnam – Bucăți dintr-un suflet nomad” nu e doar un jurnal de călătorie. E o explorare a sinelui – în care locurile devin oglinzi, iar oamenii care îți intersectează drumul modelează ce ești și ce urmează să devii.",
      "Prin agitația vibrantă și frumusețea calmă a Vietnamului, Yda descoperă magia din banalul fiecărei zile și țese povești despre curaj, vulnerabilitate și bucuria de a trăi cu autenticitate.",
      "De la forfota orașelor aglomerate până la liniștea satelor ascunse în munți, fiecare moment se așază ca o piesă dintr-un puzzle mai mare – și îți arată adevăruri care ies la iveală doar când îndrăznești să mergi dincolo de predictibil.",
      "Aceasta nu este:",
      "– o carte despre Vietnam ca destinație",
      "– un ghid de călătorie",
      "– o lectură cu rețete rapide pentru „reinventare”",
      "Este o invitație să te rătăcești puțin – și, tocmai de aceea, să te regăsești.",
      "Cartea asta e pentru tine dacă:",
      "– vrei o călătorie care te scoate din zona de confort, chiar și pentru câteva pagini",
      "– simți că fragmentele autentice din tine stau ascunse în imprevizibil",
      "– îți plac poveștile care rămân cu tine după ce închizi cartea",
    ],

    targ: {
      visible: true,
      price: 55,
      launch: false,
    },

    hidden: false,
  },

  // ————————————————————————————————————————————————
  // 2-2. Days and Nights Of Vietnam 1 - The Puzzle of My Soul (EN)
  // ————————————————————————————————————————————————
  {
    id: "vietnam-en",
    addedAt: "2025-10-30T10:00:00Z",
    lang: "EN",
    currency: "EUR",

    title: "Days and Nights of Vietnam – The Puzzle of My Soul",
    subtitle: "A journey with no return date. Not because you can’t go back – but because you can’t go back unchanged.",
    author: "Mida Malena",
    genre: "Travel Journal · Real Experiences",
    location: "Vietnam",
    year: 2025,
    publisher: "Independent Publisher Mida Malena",


    formatDetails: {
      eBook: {
        type: "pdf",
        pages: 349,
        isbn: "B0DSBS9J8T"
      },
      epub: {
        pages: null, // la epub NU e obligatoriu
        isbn: "B0DSBS9J8T"
      },
      paperback: {
        pages: 300,
        isbn: "979-8303117099",
        dimensions: "6 x 0.68 x 9 inches",
        weight: "1.14 pounds"
      }
    },

    coverUrl: "/assets/books/days-and-nights-of-vietnam-1-cover.png",
    extraImage: "/assets/books/days-and-nights-of-vietnam-1-back.png",

    sampleUrl: "/files/sample-days-and-nights-of-vietnam-the-puzzle-of-my-soul-en.pdf",

    tags: ["memoir", "travel", "culture", "authentic"],
    format: "ebook",

    prices: { PDF: 8, EPUB: 8, PAPERBACK: 0, AUDIOBOOK: 0 },
    availability: { PDF: true, EPUB: true, PAPERBACK: false, AUDIOBOOK: false },

    files: {
      PDF:  "days-and-nights-of-vietnam-1.pdf",
      EPUB: "days-and-nights-of-vietnam-1.epub",
    },

    vendors: {
      amazon: {
        url: "https://www.amazon.com/Days-Nights-Vietnam-Puzzle-Soul/dp/B0DSJQNKL5/ref=tmm_pap_swatch_0#detailBullets_feature_div",
        label: "Amazon",
        visible: true,
        priceLabel: "Price on Amazon",
      },
    },

    description: [
      "You don’t have to have been to Vietnam. You only have to feel like the predictable life no longer fits.",
      "“Days and Nights of Vietnam – The Puzzle of My Soul” isn’t just a travel journal. It’s an exploration of the self – where places become mirrors, and the people who cross your path shape who you are and who you’re becoming.",
      "Through Vietnam’s vibrant rush and quiet beauty, Yda discovers the magic in the ordinary and weaves stories about courage, vulnerability, and the joy of living with authenticity.",
      "From the chaos of crowded cities to the stillness of mountain villages, each moment settles like a piece of a larger puzzle – revealing truths that only surface when you dare to step beyond what’s predictable.",
      "This is not:",
      "– a book about Vietnam as a destination",
      "– a travel guide",
      "– a quick “reinvention” manual",
      "It’s an invitation to get a little lost – and, because of that, to find yourself again.",
      "This book is for you if:",
      "– you want a journey that nudges you out of your comfort zone, even for a few pages",
      "– you feel your truest fragments are hidden inside the unknown",
      "– you love stories that stay with you after you close the book",
    ],

    targ: {
      visible: false,
      price: 55,
      launch: false,
    },

    hidden: false,
  },

  // ————————————————————————————————————————————————
  // 3. Pași prin Indonezia 1 - Când Bali îți atinge sufletul (RO)
  // ————————————————————————————————————————————————
  {
    id: "indonezia-1-ro",
    addedAt: "2025-10-31T10:00:00Z",
    lang: "RO",
    currency: "RON",
   

    title: "Pași prin Indonezia – Când Bali îți atinge sufletul",
    seoTitle: "Pași prin Indonezia – Când Bali îți atinge sufletul | Mida Malena",
    subtitle: "Nu e despre Bali ca destinație. E despre ce se schimbă în tine când ajungi acolo.",
    seoDescription: "Pași prin Indonezia – Când Bali îți atinge sufletul este o confesiune despre frici, schimbare și căutarea liniștii interioare într-un loc care promite paradisul.",
   
    author: "Mida Malena",
    genre: "Jurnal de călătorie · Experiențe reale",
    location: "Bali · Indonezia",
    tags: ["memoir", "travel", "authentic"],
    year: 2026,
    publisher: "Editura Midaway",


    formatDetails: {
      eBook: {
        type: "pdf",
        pages: 347,
        isbn: "978-630-95478-1-1",
      },
      epub: {
        pages: null, // la epub NU e obligatoriu
        isbn: "978-630-95478-2-8",
      },
      paperback: {
        pages: null,
        isbn: " — ",
        dimensions: "148 x 210 mm",
        weight: null,
      }
    },

    description: [
      "Cartea asta nu este despre Bali. Este despre ce se rupe în tine atunci când ajungi unde ai visat – și liniștea tot nu vine.",
      "Nu e un ghid. Nu e o carte de vacanță. Nu e o poveste motivațională. Bali e doar decorul.",
      "Cartea asta este pentru tine dacă:",
      "– simți că „ar trebui” să fii bine, dar nu ești\n– ai schimbat locuri, oameni, contexte – și totuși ceva lipsește\n– te gândești să pleci, dar știi că nu asta e problema\n– vrei liniște, dar nu știi unde s-a ascuns",
      "Nu trebuie să fi fost în Bali. Trebuie doar să te fi pierdut puțin pe drum.",
      "Yda ajunge pe insula zeilor cu speranța unui nou început. Dar ceea ce o așteaptă nu este o vacanță, ci o imersiune profundă în sine.",
      "„Pași prin Indonezia – Când Bali îți atinge sufletul” este o confesiune poetică despre frici, despre limite puse sub apă, despre femeia care învață să spună „nu”, despre oameni care apar și dispar cu sens.",
      "Nu locurile ne schimbă, ci felul în care alegem să le trăim.",
      "Aceasta nu este:\n– o carte despre Bali ca destinație\n– un ghid de călătorie\n– o lectură motivațională",
      "Este o carte despre tine, chiar dacă numele tău nu apare nicăieri.",
      "Dacă ai simțit vreodată că trebuie să pleci… ca să te poți întoarce la tine, cartea asta e pentru tine."
    ],
    

    coverUrl: "/assets/books/pasi-prin-indonezia-cand-bali-iti-atinge-sufletul-cover.jpg",
    extraImage: "/assets/books/pasi-prin-indonezia-cand-bali-iti-atinge-sufletul-back.jpg",

    files: {
      PDF:  "pasi-prin-indonezia-bali.pdf",
      EPUB: "pasi-prin-indonezia-bali.epub",
    },

    sampleUrl: "/files/sample-pasi-prin-indonezia-cand-bali-iti-atinge-sufletul-ro.pdf",

    prices: { PDF: 40, EPUB: 40, PAPERBACK: 65, AUDIOBOOK: 0 },
    availability: { PDF: true, EPUB: true, PAPERBACK: true, AUDIOBOOK: false },

    payLink: null,

    targ: {
      visible: true,
      price: 55,
      launch: false,
    },

    hidden: false,
  },

  // ————————————————————————————————————————————————
  // 3-3. Steps Through Indonezia 1 - When Bali touches Your soul (EN)
  // ————————————————————————————————————————————————
  {
    id: "indonezia-1-en",
    addedAt: "2025-11-08T00:00:00Z",
    lang: "EN",
    currency: "EUR",

    title: "Steps Through Indonezia – When Bali Touches Your Soul",
    subtitle: "It’s not about Bali. It’s about what breaks open in you when you arrive – and the calm still doesn’t come.",
    author: "Mida Malena",
    genre: "Travel Journal · Real Experiences",
    location: "Bali · Indonesia",
    year: 2025,
    publisher: "Independent Publisher Mida Malena",

    formatDetails: {
      eBook: {
        type: "pdf",
        pages: 343,
        isbn: "978-973-0-41387-8"
      },
      epub: {
        pages: null, // la epub NU e obligatoriu
        isbn: "978-973-0-41387-8"
      },
      paperback: {
        pages: 356,
        isbn: "979-8273659506",
        dimensions: "15.24 x 2.06 x 22.86 cm",
        weight: ""
      }
    },

    description: [
      "This book isn’t about Bali. It’s about what breaks in you when you finally reach what you dreamed of – and the calm still doesn’t come.",
      "It’s not a guide. Not a vacation book. Not a motivational story. Bali is only the setting.",
      "This book is for you if:",
      "– you feel like you “should” be okay, but you’re not",
      "– you’ve changed places, people, contexts – and still something is missing",
      "– you’re thinking of leaving, but you know that’s not the real problem",
      "– you want peace, but you don’t know where it went",
      "You don’t have to have been to Bali. You only have to have gotten a little lost along the way.",
      "Yda arrives on the Island of the Gods hoping for a new beginning. But what awaits her isn’t a vacation – it’s a deep immersion into herself.",
      "“Steps Through Indonesia – When Bali Touches Your Soul” is a poetic confession about fear, about boundaries held underwater, about a woman learning to say “no,” about people who appear and disappear – and still matter.",
      "It’s not places that change us, but the way we choose to live them.",
      "This is not:",
      "– a book about Bali as a destination",
      "– a travel guide",
      "– a motivational read",
      "It’s a book about you – even if your name never appears anywhere.",
      "If you’ve ever felt you had to leave… so you could return to yourself, this book is for you.",
    ],


    coverUrl: "/assets/books/steps-through-indonesia-when-bali-touches-your-soul-cover.jpg",
    extraImage: "/assets/books/steps-through-steps-through-indonesia-when-bali-touches-your-soul-back.png",

    sampleUrl: "/files/sample-steps-through-indonezia-when-bali-touches-your-soul-en.pdf",

    tags: ["memoir", "travel", "authentic"],
    format: "eBook",

    prices: { PDF: 8, EPUB: 8, PAPERBACK: 0, AUDIOBOOK: 0 },
    availability: { PDF: true, EPUB: true, PAPERBACK: false, AUDIOBOOK: false },

    files: {
      PDF:  "steps-through-indonesia-bali.pdf",
      EPUB: "steps-through-indonesia-bali.epub"
    },

    vendors: {
      amazon: {
        url: "https://www.amazon.com/dp/B0G1JS6ZVZ",
        label: "Amazon",
        visible: true,
        priceLabel: "Price on Amazon",
      },

      
   
    targ: {
      visible: false,
      price: 55,
      launch: false,
    },

    hidden: false,
  },

  },

  // ————————————————————————————————————————————————
// 4. Pași prin Indonezia 2 – Pe mâini de străini - Java (RO)
// ————————————————————————————————————————————————
{
  id: "indonezia-2-ro",
  slug: "pasi-prin-indonezia-pe-maini-de-straini",
  addedAt: "2026-01-15T10:00:00Z",
  lang: "RO",
  currency: "RON",

  title: "Pași prin Indonezia – Pe mâini de străini",
  seoTitle: "Pași prin Indonezia – Pe mâini de străini | Mida Malena",
  subtitle: "Yda trăiește fiecare zi fără plasă de siguranță. Departe de Bali, Java devine spațiul unde controlul se pierde, iar încrederea în străini ține loc de supraviețuire.",
  seoDescription: "Pași prin Indonezia – Pe mâini de străini continuă călătoria prin Java, unde necunoscuții devin ghizi, iar vulnerabilitatea devine forță.",
  
  author: "Mida Malena",
  genre: "Jurnal de călătorie · Experiențe reale",
  location: "Java · Indonezia",
  tags: ["memoir", "travel", "introspective", "authentic"],
  year: 2026,
  publisher: "Editura Midaway",


  formatDetails: {
    eBook: {
      type: "pdf",
      pages: 242,
      isbn: "978-630-95287-0-4"
    },
    epub: {
      pages: null, // la epub NU e obligatoriu
      isbn: "978-630-95287-2-8"
    },
    paperback: {
      pages: 262,
      isbn: "978-630-95287-1-1",
      dimensions: "148 x 210 mm",
      weight: "380 gr"
    }
  },

  description: [
    "După ce Bali o trezește la viață, Yda nu se oprește.",
    "Pășește mai departe – prin Java, orașe haotice, sate de munte, cratere fumegânde și tăceri care spun mai mult decât cuvintele.",
    "Cu un rucsac, un laptop și puțină nebunie frumoasă.",
    " Fără plan. Fără busolă. Cu curaj.",
    "„Pași prin Indonezia – Pe mâini de străini” nu este o continuare de traseu, ci o adâncire.",
    "O carte despre vulnerabilitate asumată, despre oameni necunoscuți care îți schimbă privirea și despre momentele în care viața devine mai clară tocmai când nu mai știi încotro mergi.",
    "Nu este o carte despre călătorii perfecte.",
    "Este despre lacrimi și râs, despre gări, vize, banane, nopți în care nu știi unde vei dormi – dar știi că ești exact acolo unde trebuie.",
    "Această carte este pentru tine dacă:",
    "– simți nevoia să lași viața să te ducă, măcar o dată",
    "– ai obosit să planifici și să controlezi tot",
    "– ai întâlnit oameni care au contat mai mult decât locurile",
    "– crezi că uneori necunoscuții ne oferă cea mai pură formă de umanitate",
    "Nu trebuie să fi fost în Indonezia.",
    "Trebuie doar să fi avut curajul să te pierzi puțin.",
    "„Uneori, viața e mai clară când o privești din mijlocul necunoscutului.”",
  ],
  coverUrl: "/assets/books/pasi-prin-indonezia-pe-maini-de-straini-cover.png",
extraImage: "/assets/books/pasi-prin-indonezia-pe-maini-de-straini-back.png",

files: {
  PDF:  "pasi-prin-indonezia-java.pdf",
  EPUB: "pasi-prin-indonezia-java.epub",
},

sampleUrl: "/files/sample-pasi-prin-indonezia-pe-maini-de-straini-ro.pdf",

prices: {
  PDF: 40,
  EPUB: 40,
  PAPERBACK: 60,
  AUDIOBOOK: 0
},

availability: {
  PDF: true,
  EPUB: true,
  PAPERBACK: true,
  AUDIOBOOK: false
},

payLink: null,

targ: {
  visible: true,
  price: 55,
  launch: false,
},

hidden: false,
},

// ————————————————————————————————————————————————
  // 4-4. Steps Through Indonezia 2 - In the Hands of Strangers - Java (EN)
  // ————————————————————————————————————————————————
  {
    id: "indonezia-2-en",
    addedAt: "2026-03-21T00:00:00Z",
    lang: "EN",
    currency: "EUR",

    title: "Steps Through Indonezia – In the Hands of Strangers",
    subtitle: "Based on a true journey through Bali and Java, this memoir follows a woman who lets go of control and discovers that strangers can sometimes hold the deepest lessons.",
    author: "Mida Malena",
    genre: "Travel Journal · Real Experiences",
    location: "Java · Indonesia",
    year: 2026,
    publisher: "Independent Publisher Mida Malena",
    isNew: false,

    formatDetails: {
      eBook: {
        type: "pdf",
        pages: 250,
        isbn: "–"
      },
      epub: {
        pages: null, // la epub NU e obligatoriu
        isbn: "–"
      },
      paperback: {
        pages: 266,
        isbn: "9798255650071",
        dimensions: "15.24 x 2.06 x 22.86 cm",
        weight: ""
      }
    },

    coverUrl: "/assets/books/steps-through-indonesia-in-the-hands-of-strangers-cover.png",
    extraImage: "/assets/books/steps-through-indonesia-in-the-hands-of-strangers-back.png",

    sampleUrl: "/files/sample-steps-through-indonesia-in-the-hands-of-strangers-en.pdf",

    tags: ["memoir", "travel", "authentic"],
    format: "eBook",

    prices: { PDF: 8, EPUB: 8, PAPERBACK: 0, AUDIOBOOK: 0 },
    availability: { PDF: true, EPUB: true, PAPERBACK: false, AUDIOBOOK: false },

    files: {
      PDF:  "steps-through-indonesia-java.pdf",
      EPUB: "steps-through-indonesia-java.epub"
    },

    vendors: {
      amazon: {
        url: "https://www.amazon.com/dp/B0GWQKDH8Y",
        label: "Amazon",
        visible: true,
        priceLabel: "Price on Amazon",
      },
    },

    description: [
      "A true travel memoir about vulnerability, freedom, and the courage to let go.",
      "After Bali awakens something deep inside her, Yda keeps moving forward – across Java, through chaotic cities, mountain villages, smoking craters, train stations, and silences that speak louder than words.",
      "With only a backpack, a laptop, and a touch of beautiful madness, she leaves behind plans, certainty, and control. What begins as a journey through Indonesia becomes a deeper search for trust, meaning, and self-discovery.",
      "Along the way, strangers become unexpected guides, and the unknown slowly becomes a place of clarity.",
      "This is not a book about perfect travel. It is about tears and laughter, visas and train stations, bananas and backpacks, and nights when you do not know where you will sleep – but know you are exactly where you need to be.",
      "Perfect for readers of travel memoirs, solo female journeys, and stories of personal transformation, Steps Through Indonesia: In the Hands of Strangers is a memoir about human connection, courage, and what happens when you let life unfold.",
      "“Sometimes, life becomes clearer when you look at it from the middle of the unknown.”",
    ],

    targ: {
      visible: false,
      price: 55,
      launch: false,
    },

    hidden: false,
  },


// ————————————————————————————————————————————————
// 5. Focuri care NU ating (RO)
// ————————————————————————————————————————————————

{
  id: "focuri-care-nu-ating-ro",
  slug: "focuri-care-nu-ating",
  addedAt: "2026-03-22T10:00:00Z",
  lang: "RO",
  currency: "RON",

  title: "Focuri care nu ating",
  seoTitle: "Focuri care nu ating | Mida Malena",
  subtitle: "O carte despre dorință, limite, luciditate și puterea rară de a pleca înainte să te pierzi.",
  seoDescription: "Roman confesiv de Mida Malena despre dorință, limite și libertatea de a spune nu. Descoperă Focuri care nu ating, disponibil în PDF, EPUB și tipărit.",

  author: "Mida Malena",
  genre: "Roman confesiv · Proză contemporană",
  location: "Romania",
  tags: ["roman confesiv", "proza contemporana", "dorinta", "limite personale", "libertate", "introspectie", "feminitate"],
  year: 2026,
  publisher: "Editura Midaway",
  isNew: false,

  formatDetails: {
    eBook: {
      type: "pdf",
      pages: 176,
      isbn: "978-630-95287-4-2",
    },
    epub: {
      pages: null,
      isbn: "978-630-95287-5-9",
    },
    paperback: {
      pages: 192,
      isbn: "978-630-95287-9-7",
      dimensions: "13 x 20 cm",
      weight: "280 gr.",
    },
  },

  description: [
    "„Dacă ai primi o singură zi de iubire reală… ai trăi-o sau ai păstra viața neatinsă?”",

    "„Focuri care nu ating” este un roman confesiv contemporan, construit din episoade de călătorie și întâlniri-limită.",
    
    "Există momente în care dorința nu vine să te completeze, ci să te testeze. Să vadă cât ești dispus/ă să pierzi ca să simți ceva.",
  
    "„Focuri care nu ating” nu este o carte despre iubire. Este o carte despre praguri.",
  
    "Despre clipa în care o emoție te îmbie să te micșorezi ca să încapi în ea – iar tu alegi să rămâi întreagă.",
  
    "Despre dorința care nu consumă, ci aprinde. Despre intensitate fără pierdere. Despre libertatea de a pleca atunci când ai putea rămâne.",
  
    "Nu există finaluri spectaculoase. Uneori e furtună. Alteori e liniște. Uneori e doar o privire care mută totul.",
  
    "Aceasta nu este o carte despre ce se întâmplă între două persoane. Este despre ce alegi să nu se întâmple.",
  
    "Este pentru tine dacă:",
  
    "– ai simțit vreodată că dorința te poate face să te pierzi",
    "– ai ales, măcar o dată, să pleci în loc să rămâi",
    "– înveți să spui „nu” fără să te explici",
    "– cauți o formă de libertate care nu depinde de nimeni",
  
    "Nu este o carte despre control. Este despre conștiință. Despre acel moment rar în care știi:",
    "Am putut să NU.",
  
    "Și asta a fost suficient."
  ],

  coverUrl: "/assets/books/focuri-care-nu-ating-cover-ro.png",
  extraImage: "/assets/books/focuri-care-nu-ating-back.png",

  files: {
    PDF: "focuri.pdf",
    EPUB: "focuri.epub",
  },

  sampleUrl: "/files/sample-focuri-care-nu-ating.pdf",

  prices: {
    PDF: 45,
    EPUB: 45,
    PAPERBACK: 70,
    AUDIOBOOK: 0
  },

  availability: {
    PDF: true,
    EPUB: true,
    PAPERBACK: true,
    AUDIOBOOK: false
  },

  payLink: null,

  targ: {
    visible: true,
    price: 60,
    launch: false,
  },

  hidden: false,
},

 // ————————————————————————————————————————————————
  // 6. Zile și nopți de Vietnam 2 - Bucățile care lipseau (RO)
  // ————————————————————————————————————————————————
  {
    id: "vietnam-2-ro",
    addedAt: "2026-04-29T10:00:00Z",
    lang: "RO",
    currency: "RON",

    title: "Zile și nopți de Vietnam – Bucățile care lipseau",
    seoTitle: "Zile și nopți de Vietnam – Bucățile care lipseau | Mida Malena",
    subtitle: "Unele țări cer o întoarcere. Nu pentru locuri, ci pentru tine. O carte despre libertate, detașare și felul în care înveți să pleci cu inima împăcată.",
    seoDescription: "Zile și nopți de Vietnam.",
    isNew: false,
    
    author: "Mida Malena",
    genre: "Jurnal de călătorie · Experiențe reale",
    location: "Vietnam",
    year: 2026,
    publisher: "Editura Midaway",

    formatDetails: {
      eBook: {
        type: "pdf",
        pages: 253,
        isbn: "978-630-95396-9-4"
      },
      epub: {
        pages: null, // la epub NU e obligatoriu
        isbn: "978-630-95478-0-4"
      },
      paperback: {
        pages: 268,
        isbn: "978-630-95287-3-5",
        dimensions: "148 x 210 mm",
        weight: "320 gr"
      }
    },

    coverUrl: "/assets/books/zile-si-nopti-de-vietnam-bucatile-care-lipseau-cover.png",
    extraImage: "/assets/books/zile-si-nopti-de-vietnam-bucatile-care-lipseau-back.png",

    sampleUrl: "/files/sample-zile-si-nopti-de-vietnam-bucatile-care-lipseau-ro.pdf",

    tags: ["memorii", "călătorii", "cultură", "travel", "autentic"],
    format: "eBook",

    vendors: {
      novela: {
        url: "",
        label: "Novela",
        visible: false,
      },
    },

    prices: { PDF: 40, EPUB: 40, PAPERBACK: 60, AUDIOBOOK: 0 },
    availability: { PDF: true, EPUB: true, PAPERBACK: true, AUDIOBOOK: false },

    files: {
      PDF:  "zile-si-nopti-de-vietnam-2.pdf",
      EPUB: "zile-si-nopti-de-vietnam-2.epub",
    },

    description: [
      "Nu trebuie să fi fost în Vietnam. Trebuie doar să fi simțit, măcar o dată, că unele drumuri nu se încheie atunci când pleci.",
      "„Zile și nopți de Vietnam – Bucățile care lipseau” nu e doar continuarea unei călătorii. E întoarcerea într-un loc care nu mai este doar pe hartă, ci în interiorul tău – acolo unde rămân lucrurile neterminate, oamenii nespus de dragi și întrebările care așteaptă liniște.",
      "După trei luni de căutări, Yda se întoarce în Vietnam fără să știe exact ce îi lipsește. Sau că îi lipsește ceva. Prin Saigon, Can Tho, Phan Thiet și întâlniri care par întâmplătoare doar la suprafață, descoperă că unele locuri nu te cheamă înapoi ca să retrăiești ce a fost, ci ca să înveți să pleci altfel.",
      "Aceasta nu este:",
      "– o carte despre Vietnam ca destinație",
      "– un ghid de călătorie",
      "– o poveste despre întoarceri perfecte",
      "Este o carte despre libertate, detașare și arta de a spune rămas-bun cu inima împăcată.",
      "Cartea asta e pentru tine dacă:",
      "– ai simțit vreodată că o parte din tine a rămas într-un loc, într-un om sau într-o versiune mai veche a ta",
      "– vrei o lectură sinceră despre călătorie, transformare și plecări care nu rup, ci vindecă",
      "– cauți o poveste vie, personală, în care drumurile exterioare devin hărți interioare",
      "„Plecările dor doar cât refuzăm să le înțelegem. Apoi, devin transformare.”",
    ],

    targ: {
      visible: true,
      price: 55,
      launch: false,
    },
  
    hidden: false,
  },

    // ————————————————————————————————————————————————
  // 7. Libertate cu escală în Asia - Peste tot. Și nicăieri. (RO)
  // ————————————————————————————————————————————————
  {
    id: "thailanda-1-ro",
    addedAt: "2026-05-06T10:00:00Z",
    lang: "RO",
    currency: "RON",

    title: "Libertate cu escală în Asia – Peste tot. Și nicăieri.",
    seoTitle: "Libertate cu escală în Asia – Peste tot. Și nicăieri. | Mida Malena",
    subtitle: "O călătorie prin Thailanda este o carte despre educația lentă a libertății. Libertatea de a ști când să rămâi, când să pleci, când să spui da, când să spui nu și când să lași ceva frumos acolo unde l-ai găsit.",
    seoDescription: "Libertate cu escală în Asia – Peste tot. Și nicăieri. O călătorie prin Thailanda, despre libertate, drumuri, transformare, oameni întâlniți pe fugă și locuri care rămân în tine.",
    isNew: false,
    
    author: "Mida Malena",
    genre: "Jurnal de călătorie · Memorii · Experiențe reale",
    location: "Thailanda",
    year: 2026,
    publisher: "Editura Midaway",

    formatDetails: {
      eBook: {
        type: "pdf",
        pages: 168,
        isbn: "978-630-95396-1-8"
      },
      epub: {
        pages: null,
        isbn: "978-630-95396-2-5"
      },
      paperback: {
        pages: 190,
        isbn: "978-630-95396-0-1",
        dimensions: "148 x 210 mm",
        weight: null
      }
    },

    coverUrl: "/assets/books/libertate-cu-escala-in-asia-peste-tot-si-nicaieri-thailanda-1-cover.jpg",
    extraImage: "/assets/books/libertate-cu-escala-in-asia-peste-tot-si-nicaieri-thailanda-1-back.jpg",

    sampleUrl: "/files/sample-libertate-cu-escala-in-asia-thailanda-1-ro.pdf",

    tags: ["memorii", "călătorii", "Thailanda", "Asia", "libertate", "travel", "autentic"],
    format: "eBook",

    vendors: {
      novela: {
        url: "",
        label: "Novela",
        visible: false,
      },
    },

    prices: { PDF: 40, EPUB: 40, PAPERBACK: 60, AUDIOBOOK: 0 },
    availability: { PDF: true, EPUB: true, PAPERBACK: true, AUDIOBOOK: false },

    files: {
      PDF:  "libertate-cu-escala-in-asia-thailanda-1-ro.pdf",
      EPUB: "libertate-cu-escala-in-asia-thailanda-1-ro.epub",
    },

    description: [
      "Nu trebuie să fi fost în Thailanda. Trebuie doar să fi simțit, măcar o dată, că libertatea nu vine întotdeauna cu răspunsuri mari, ci cu pași mici, camere temporare, drumuri lungi și locuri care îți fac loc fără să te întrebe cine ești.",
      "„Libertate cu escală în Asia – Peste tot. Și nicăieri.” este o călătorie prin Thailanda, dar nu una despre obiective bifate, drumuri perfecte sau transformări puse în vitrină. Este povestea unei femei care traversează Bangkok, Chiang Mai și Pai cu un rucsac, o inimă atentă și o libertate pe care o învață pe bucăți.",
      "Prin temple, autogări, taxi-scutere, piețe de noapte, borduri fierbinți, poduri de bambus, drumuri cu sute de curbe, tigri, fluturi, elefanți și ploi tropicale, Yda descoperă libertatea tăcută de a rămâne, de a pleca și de a lăsa unele frumuseți exact acolo unde le-a găsit. În Asia, realitatea și magia nu se contrazic. Se suprapun atât de firesc, încât, după o vreme, nici nu le mai deosebești.",
      "Aceasta nu este:",
      "– o carte despre Thailanda ca destinație turistică",
      "– un ghid de călătorie",
      "– o poveste despre libertate ca spectacol",
      "Este o carte despre libertate ca respirație. Despre singurătatea care nu doare. Despre drumuri care te obosesc, dar te reașază. Despre oameni necunoscuți care îți fac loc pe o bordură și îți schimbă, fără să știe, felul în care vei ține minte un oraș.",
      "Cartea asta e pentru tine dacă:",
      "– ai visat vreodată să pleci, dar nu ai știut exact de unde să începi",
      "– ai simțit că unele locuri te primesc fără să-ți ceară să devii altcineva",
      "– cauți o lectură sinceră, senzorială și vie despre călătorie, libertate și transformare interioară",
      "– vrei o poveste în care Asia nu este decor, ci drum, oglindă și spațiu de întoarcere în tine",
      "„Uneori, libertatea nu arată ca un răsărit spectaculos, ci ca o cameră de hotel, un rucsac pe podea și liniștea de a nu mai avea nimic de demonstrat.”",
    ],

    targ: {
      visible: true,
      price: 55,
      launch: false,
    },
  
    hidden: false,
  },

     // ————————————————————————————————————————————————
// 8. Iubește-mă, dar nu mă poseda (RO)
// ————————————————————————————————————————————————

{
  id: "iubeste-ma-dar-nu-ma-poseda-ro",
  slug: "iubeste-ma-dar-nu-ma-poseda",
  addedAt: "2026-07-07T10:00:00Z",
  lang: "RO",
  currency: "RON",

  title: "Iubește-mă, dar nu mă poseda",
  seoTitle: "Iubește-mă, dar nu mă poseda | Mida Malena",
  subtitle: "O carte despre apropiere, libertate, granițe afective și formele subtile ale posesiei.", seoDescription: "Iubește-mă, dar nu mă poseda este o carte de proză autobiografică ficționalizată, cu structură confesivă și narativă de călătorie, construită din episoade de drum și întâlniri-limită, în care protagonista își explorează granițele dintre dorință, libertate și posesie.",
  seoDescription: "Iubește-mă, dar nu mă poseda este o carte de proză autobiografică ficționalizată, cu structură confesivă și narativă de călătorie, construită din episoade de drum și întâlniri-limită, în care protagonista își explorează granițele dintre dorință, libertate și posesie.",

  author: "Mida Malena",
  genre: "Proză autobiografică ficționalizată · Proză confesivă contemporană",
  location: "Sumatra · Indonezia",
  tags: ["travel", "introspective", "boundaries", "freedom", "desire", "possession", "autofiction", "femininity"],
  year: 2026,
  publisher: "Editura Midaway",
  isNew: false,

  formatDetails: {
    eBook: {
      type: "pdf",
      pages: 196,
      isbn: "978-630-95396-4-9",
    },
    epub: {
      pages: null,
      isbn: "978-630-95396-5-6",
    },
    paperback: {
      pages: 248,
      isbn: "978-630-95396-3-2",
      dimensions: "13 x 20 cm",
      weight: "370",
    },
  },

  description: [
  
    "O explorare confesivă a graniței fragile dintre apropiere și posesie, dintre a primi și a te pierde.",

    "„Iubește-mă, dar nu mă poseda” este o carte de proză autobiografică ficționalizată, cu structură confesivă și narativă de călătorie.",

    "Cartea urmărește episoade de drum, întâlniri intense și momente în care dorința, ajutorul, admirația sau grija ajung să atingă limita libertății personale.",

    "Unele întâlniri vin ca o probă: te apropie, te tulbură, îți oferă ceva, dar îți cer să înțelegi unde se termină darul și unde începe posesia.",

    "Altele te învață că nu orice mână întinsă vrea să te țină captivă. Uneori, ajutorul te ține doar până poți singură.",

    "Aceasta nu este doar o carte despre iubire sau călătorie. Este o carte despre felul în care înveți să primești fără să te predai, să te apropii fără să te pierzi și să pleci fără să anulezi ceea ce te-a atins.",

    "Este pentru tine dacă:",

    "– ai simțit vreodată că apropierea poate deveni prea mult",
    "– înveți să pui granițe fără să-ți închizi inima",
    "– ai confundat, măcar o dată, grija cu datoria",
    "– cauți o formă de libertate care poate exista și în prezența celuilalt",

    "Nu este o carte despre a fugi de oameni. Este despre a nu te lăsa posedată de iubire, de admirație, de ajutor, de dorință sau de propria nevoie de sens.",

    "Este despre acel moment în care înțelegi că poți primi ceva frumos fără să-l transformi într-o colivie."
  ],

  coverUrl: "/assets/books/iubeste-ma-dar-nu-ma-poseda-cover.png",
  extraImage: "/assets/books/iubeste-ma-dar-nu-ma-poseda-back.png",

  files: {
    PDF: "iubeste-ma.pdf",
    EPUB: "iubeste-ma.epub",
  },

  sampleUrl: "/files/sample-iubeste-ma-dar-nu-ma-poseda.pdf",

  prices: {
    PDF: 45,
    EPUB: 45,
    PAPERBACK: 70,
    AUDIOBOOK: 0
  },

  availability: {
    PDF: true,
    EPUB: true,
    PAPERBACK: true,
    AUDIOBOOK: false
  },

  payLink: null,

  targ: {
    visible: true,
    price: 60,
    launch: false,
  },

  hidden: false,
},

// ————————————————————————————————————————————————
// 9. Maya, Bro și Hakuna Matata (RO)
// ————————————————————————————————————————————————

{
  id: "maya-bro-si-hakuna-matata-ro",
  slug: "maya-bro-si-hakuna-matata-ro",
  addedAt: "2026-08-01T10:00:00Z",
  lang: "RO",
  currency: "RON",

  title: "Maya, Bro și Hakuna Matata",
  seoTitle: "Maya, Bro și Hakuna Matata | Mida Malena",
  subtitle: "O carte despre India, întâlniri improbabile, râs, drumuri care se schimbă din mers și o poveste scrisă chiar în timp ce se întâmpla.",
  seoDescription: "Maya, Bro și Hakuna Matata este o carte de autoficțiune și călătorie, scrisă în timp real, pe parcursul unei călătorii prin India. Între personaje memorabile, dialoguri cu Bro, umor, introspecție și întâmplări care transformă fiecare zi într-un capitol, cartea urmărește felul în care o călătorie își poate alege singură drumul.",
  isNew: false,

  author: "Mida Malena",
  genre: "Proză autobiografică ficționalizată · Proză confesivă contemporană",
  location: "India",
  tags: ["călătorie", "umor", "coincidențe", "libertate", "absurd", "autoficțiune", "personaje", "India"],
  year: 2026,
  publisher: "Editura Midaway",

  formatDetails: {
    eBook: {
      type: "pdf",
      pages: 145,
      isbn: "978-630-95396-7-0",
    },
    epub: {
      pages: null,
      isbn: "978-630-95396-8-7",
    },
    paperback: {
      pages: 182,
      isbn: "978-630-95396-6-3",
      dimensions: "13 x 20 cm",
      weight: "240",
    },
  },

  description: [
  
    "„Maya, Bro și Hakuna Matata” este o carte de autoficțiune și călătorie, scrisă în timp real, pe parcursul unei călătorii prin India, înainte ca amintirile să aibă timp să se așeze.",
  
    "Născută dintr-o zi absurdă în Goa, cartea urmărește o poveste care se construiește pe măsură ce este trăită, fără să știe încă unde se va termina.",
  
    "Între trenuri, hosteluri, orașe, vaci, ploi, personaje memorabile și dialoguri cu Bro, fiecare întâmplare capătă imediat formă literară.",
  
    "Nu este un ghid de călătorie și nici un jurnal clasic. Este o conversație între Maya, Bro și o realitate care pare să aibă propriul simț al umorului.",
  
    "Este pentru tine dacă:",
  
    "– iubești cărțile de călătorie care pun oamenii înaintea obiectivelor turistice",
    "– te fascinează întâlnirile care schimbă direcția unei povești",
    "– crezi că umorul și introspecția pot merge foarte bine împreună",
    "– ai simțit vreodată că cele mai importante drumuri sunt cele pe care nu le-ai planificat",
  
    "Aceasta nu este doar o carte despre India. Este o carte despre felul în care realitatea devine literatură înainte să apuce să se transforme în amintire.",
  
    "Uneori pleci într-o călătorie ca să vezi o lume nouă. Alteori, fără să-ți dai seama, ajungi să privești altfel povestea pe care o trăiești."
  
  ],

  coverUrl: "/assets/books/maya-bro-si-hakuna-matata-cover.png",
  extraImage: "/assets/books/maya-bro-si-hakuna-matata-back.png",

  files: {
    PDF: "maya-bro-si-hakuna-matata.pdf",
    EPUB: "maya-bro-si-hakuna-matata.epub",
  },

  sampleUrl: "/files/sample-maya-bro-si-hakuna-matata.pdf",

  prices: {
    PDF: 45,
    EPUB: 45,
    PAPERBACK: 70,
    AUDIOBOOK: 0
  },

  availability: {
    PDF: true,
    EPUB: true,
    PAPERBACK: true,
    AUDIOBOOK: false
  },

  payLink: null,

  targ: {
    visible: true,
    price: 55,
    launch: false,
  },

  hidden: false,
},

// ————————————————————————————————————————————————
// 10. Maya Bedsheet Certification™ (RO)
// ————————————————————————————————————————————————

{
  id: "maya-bedsheet-certification-ro",
  slug: "maya-bedsheet-certification-ro",
  addedAt: "2026-09-20T10:00:00Z",
  lang: "RO",
  currency: "RON",

  title: "Maya Bedsheet Certification™",
  seoTitle: "Maya Bedsheet Certification™ | Mida Malena",
  subtitle: "Un jurnal real de călătorie prin India, în care verificarea începe cu un cearșaf și ajunge la locuri, oameni și propriile criterii.",
  seoDescription: "Jurnalul real al primelor 21 de zile ale Midei Malena în India: Tamil Nadu, Pondicherry, cazări, drumuri și întâlniri verificate personal.",
  isNew: false,

  author: "Mida Malena",
  genre: "Jurnal de călătorie · Experiențe reale",
  location: "Tamil Nadu · Pondicherry · India",
  tags: [
    "India",
    "Tamil Nadu",
    "Pondicherry",
    "jurnal de călătorie",
    "experiențe reale",
    "călătorie solo",
    "cazări",
    "întâlniri",
    "libertate",
  ],
  year: 2026,
  publisher: "Editura Midaway",

  formatDetails: {
    eBook: {
      type: "pdf",
      pages: 277,
      isbn: "978-630-95478-4-2",
    },
    epub: {
      pages: null,
      isbn: "978-630-95478-5-9",
    },
    paperback: {
      pages: 306,
      isbn: "978-630-95478-3-5",
      dimensions: "14,8 x 21 cm",
      weight: null,
    },
  },

  description: [
    "În India, verificarea începe cu un cearșaf. Și scapă repede de sub control.",

    "Maya ajunge în Chennai fără un traseu fix și fără să știe unde o vor purta următoarele săptămâni. Are câteva contacte, un rucsac, un buget care trebuie supravegheat și obiceiul de a privi cu atenție locurile în care doarme. Cearșaful există sau nu. Baia trece testul sau îl ratează spectaculos. Ventilatorul funcționează, prețul se negociază, iar fiecare cameră primește, mai devreme sau mai târziu, un verdict.",

    "Numai că India refuză să rămână într-o fișă de evaluare.",

    "În primele douăzeci și una de zile ale călătoriei, drumul o poartă prin Tamil Nadu și Pondicherry, de la Chennai la Mokshaa, Mahabalipuram, Pondicherry, Tiruvannamalai, Madurai, Kodaikanal și Dindigul. Uneori traseul este schimbat de o conversație purtată într-o bucătărie, alteori de un om întâlnit pe drum, de o cameră indisponibilă, de o ploaie, de un autobuz sau de un corp care nu mai vrea să coopereze.",

    "Planurile se modifică, standardele se lovesc de realitate, iar locurile care par nepotrivite oferă, uneori, exact ceea ce lipsea.",

    "Cu umor, luciditate și vulnerabilitate, Mida Malena povestește o Indie trăită de aproape: case străine în care este primită, hoteluri inspectate fără menajamente, drumuri făcute cu transportul local, întâlniri care îi schimbă direcția și momente în care libertatea de a pleca oriunde se întâlnește cu oboseala de a nu ști unde va dormi seara.",

    "Este pentru tine dacă:",

    "– iubești jurnalele de călătorie bazate pe experiențe reale",
    "– preferi oamenii, întâmplările și drumurile neplanificate în locul listelor de obiective turistice",
    "– crezi că umorul și vulnerabilitatea pot încăpea în aceeași poveste",
    "– ai verificat vreodată un loc după felul în care te-ai simțit acolo, nu doar după ceea ce oferea",
    "– vrei să descoperi India din transportul local, din casele oamenilor și din camerele în care lucrurile nu funcționează întotdeauna conform planului",

    "„Maya Bedsheet Certification™ – Tamil Nadu ••• Pondicherry” este un jurnal de călătorie în care certificarea pornește de la curățenia unei camere și ajunge, treptat, la ceva mult mai greu de măsurat.",

    "Pentru că un loc nu este făcut numai din patul în care dormi, din prețul pe care îl plătești sau din lucrurile care funcționează. Este făcut și din oamenii care te primesc, din felul în care te simți acolo și din ceea ce iei cu tine când pleci.",

    "„După ce criterii hotărâm că un loc este bun?”",
    
  ],

  coverUrl: "/assets/books/maya-bedsheet-certification-cover.png",
  extraImage: "/assets/books/maya-bedsheet-certification-back.png",

  files: {
    PDF: "maya-bedsheet-certification-ro.pdf",
    EPUB: "maya-bedsheet-certification-ro.epub",
  },

  sampleUrl: "/files/sample-maya-bedsheet-certification.pdf",

  prices: {
    PDF: 45,
    EPUB: 45,
    PAPERBACK: 70,
    AUDIOBOOK: 0
  },

  availability: {
    PDF: true,
    EPUB: true,
    PAPERBACK: true,
    AUDIOBOOK: false
  },

  payLink: null,

  targ: {
    visible: true,
    price: 60,
    launch: true,
  },

  hidden: false,
},

// ————————————————————————————————————————————————
  // 9-1. Maya, Bro & Hakuna Matata (EN)
  // ————————————————————————————————————————————————
  {
    id: "maya-bro-and-hakuna-matata-en",
    slug: "maya-bro-and-hakuna-matata-en",
    addedAt: "2026-11-04T00:00:00Z",
    lang: "EN",
    currency: "EUR",

    title: "Maya, Bro & Hakuna Matata",
    seoTitle: "Maya, Bro & Hakuna Matata | Mida Malena",
    subtitle: "A journey through India, unexpected encounters, and a sarcastic inner voice – captured in a story written while life was still unfolding.",

    seoDescription: "Maya, Bro & Hakuna Matata by Mida Malena is a humorous, introspective work of autofiction inspired by a real journey through India. Between unexpected encounters, conversations with Bro, wandering cows, wrong turns, and stories born from everyday chaos, reality becomes literature almost as it happens.",

    isNew: true,

    author: "Mida Malena",
    genre: "Autofiction · Literary Travel Writing · Contemporary Autobiographical Fiction",
    location: "India",
    tags: [
      "autofiction",
      "India",
      "travel",
      "humour",
      "unexpected encounters",
      "freedom",
      "human connection",
      "literary travel",
      "self-discovery",
      "absurdity"
    ],
    year: 2026,
    publisher: "MIDAWAY Publishing",

    formatDetails: {
      eBook: {
        type: "pdf",
        pages: 169, 
        isbn: "978-630-95478-9-7",
      },
      epub: {
        pages: null,
        isbn: "–",
      },
      paperback: {
        pages: 218,
        isbn: "–",
        dimensions: "13 x 20 cm",
        weight: "",
      },
    },

    description: [
      "Maya, Bro & Hakuna Matata is a work of autofiction and literary travel writing, inspired by a real journey through India and written while the experiences were still unfolding.",

      "Born from an absurd day in Goa, the book follows a story taking shape almost as quickly as it is lived, before memory has had time to turn the unexpected into something neat and predictable.",

      "Between trains, buses, hostels, rainstorms, wandering cows, unforgettable characters, and conversations with Bro—Maya's sharp-tongued inner voice—ordinary situations become stories of their own.",

      "Maya sets out looking for simple things: a coffee, a room, a bus, somewhere to eat. But life has other ideas. Wrong turns lead to unexpected encounters, strangers become characters, and the smallest details begin to form a language of their own.",

      "This is neither a conventional travel diary nor a guide to India. It is an ongoing conversation between Maya, Bro, and a reality that seems to have developed its own peculiar sense of humour.",

      "This book is for you if:",

      "– you love travel stories that put people before tourist attractions",
      "– you enjoy humour, absurd situations, and unexpected encounters",
      "– you believe that laughter and introspection can belong on the same page",
      "– you have ever discovered that the most memorable journeys rarely follow the plan",

      "More than a book about India, Maya, Bro & Hakuna Matata is about the moment reality becomes literature, before it has even had time to become a memory.",

      "Sometimes you travel to discover the world. And sometimes, without realising it, you discover that the world has been looking back at you all along."
    ],

    coverUrl: "/assets/books/maya-bro-and-hakuna-matata-cover.png",
    extraImage: "/assets/books/maya-bro-and-hakuna-matata-back.png",

    files: {
      PDF: "maya-bro-and-hakuna-matata-en.pdf",
    },

    sampleUrl: "/files/sample-maya-bro-and-hakuna-matata-en.pdf",

    prices: {
      PDF: 8,
      EPUB: 0,
      PAPERBACK: 0,
      AUDIOBOOK: 0,
    },

    availability: {
      PDF: true,
      EPUB: false,
      PAPERBACK: false,
      AUDIOBOOK: false,
    },

    payLink: null,

    targ: {
      visible: false,
      price: 0,
      launch: false,
    },

    hidden: false,
  },


 // ————————————————————————————————————————————————
 // 11. Maya Life Certification™ (RO)
 // ————————————————————————————————————————————————

{
  id: "maya-life-certification-ro",
  slug: "maya-life-certification-ro",
  addedAt: "2026-12-01T00:00:00Z",
  lang: "RO",
  currency: "RON",

  title: "Maya Life Certification™",
  seoTitle: "Maya Life Certification™ | Mida Malena",
  subtitle: "Între viața dintr-un ashram, întâlniri neașteptate și situații absurde, Maya descoperă cât de greu este să stabilești criteriile unei vieți bune.",
  seoDescription: "Maya Life Certification™ de Mida Malena. Al doilea volum al seriei, un jurnal real de călătorie prin Kerala, Karnataka și Goa, cu umor și întâmplări imprevizibile.",
  isNew: true,

  author: "Mida Malena",
  genre: "Jurnal de călătorie · Experiențe reale",
  location: "Kerala · Karnataka · Goa · India",
  tags: [
    "India",
    "Kerala",
    "Karnataka",
    "Goa",
    "jurnal de călătorie",
    "experiențe reale",
    "călătorie solo",
    "umor",
    "întâlniri neașteptate",
    "libertate",
  ],
  year: 2026,
  publisher: "Editura Midaway",

  formatDetails: {
    eBook: {
      type: "pdf",
      pages: 239,
      isbn: "978-630-95478-7-3",  
    },
    epub: {
      pages: null,
      isbn: "978-630-95478-8-0",
    },
    paperback: {
      pages: 260,
      isbn: "978-630-95478-6-6",
      dimensions: "14,8 x 21 cm", 
      weight: 370,
    },
  },

  description: [
    "În India, Maya încearcă să afle după ce criterii poate fi considerată bună o viață. India, firește, nu pare interesată să respecte vreun criteriu.",

    "După primele trei săptămâni de călătorie, povestea continuă dincolo de Tamil Nadu și Pondicherry. Urmează Kerala, Karnataka și Goa, cu drumuri noi, întâlniri neașteptate și o întrebare care începe să cântărească tot mai mult: după ce criterii hotărâm că o viață este bună?",

    "Maya ajunge întrun ashram, fără să știe prea bine ce presupune viața acolo. Întâlnirea cu Amma, regulile locului și oamenii pe care îi cunoaște îi oferă alte perspective, dar nu neapărat și răspunsuri definitive.",

    "Călătoria continuă cu autobuze, camere schimbate, negocieri, ploi, căldură și cafea căutată uneori cu mai multă perseverență decât cazarea. Planurile se schimbă din mers, iar ceea ce părea o zi obișnuită poate deveni, fără niciun avertisment, material pentru încă un capitol.",

    "În Goa, întâmplările capătă proporții tot mai greu de anticipat. Un bărbat pe nume Cesare îi oferă mai mult decât credea că negociase, o vacă pare neobișnuit de interesată de prezența ei, iar o serie de situații absurde începe să se transforme într-o nouă poveste.",

    "La Panaji, două nopți aproape fără somn sunt compensate de întâlniri care îi rămân în minte. O conversație cu Fahad, proprietarul unui hostel, aduce perspective neașteptate asupra oamenilor, poveștilor și felului în care unele întâmplări ajung să-și găsească singure titlul.",

    "Dar viața bună nu este alcătuită numai din momente plăcute. Câteodată înseamnă să accepți că ești obosită, că nu mai ai chef să negociezi nimic, că locul în care te afli nu este ceea ce sperai și că libertatea de a pleca este, în sine, un avantaj.",

    "Cu observații directe, autoironie și umor, Mida Malena povestește experiențe trăite, fără să transforme India într-un decor idealizat sau fiecare întâmplare într-o lecție. Oamenii pot fi generoși, excentrici, surprinzători ori imposibil de înțeles, iar zilele bune nu sunt întotdeauna cele în care totul merge conform planului.",

    "Este pentru tine dacă:",

    "– îți plac jurnalele de călătorie în care întâmplările reale sunt mai surprinzătoare decât orice itinerar",
    "– preferi poveștile despre oameni și situații neprevăzute în locul descrierilor turistice convenționale",
    "– apreciezi umorul, autoironia și observațiile despre micile absurdități ale vieții",
    "– te-ai întrebat vreodată dacă o zi nereușită poate face parte, totuși, dintr-o viață bună",
    "– vrei să descoperi o Indie trăită din interiorul experiențelor cotidiene, nu doar admirată de la distanță",

    "„Maya Life Certification™ – Kerala ••• Karnataka ••• Goa” este al doilea volum al seriei începute cu „Maya Bedsheet Certification™ – Tamil Nadu ••• Pondicherry”. Povestea continuă călătoria prin India, dar poate fi citită și independent.",

    "De data aceasta, certificarea nu mai privește doar locurile în care Maya ajunge. În fiecare capitol, criteriile se schimbă, prioritățile sunt puse la încercare, iar verdictul rămâne surprinzător de simplu: o viață bună nu este neapărat o viață în care totul merge bine.",

    "„După ce criterii hotărâm că o viață este bună?”",
  ],

  // Denumiri propuse pentru fișierele de pe site
  coverUrl: "/assets/books/maya-life-certification-cover.png",
  extraImage: "/assets/books/maya-life-certification-back.png",

  files: {
    PDF: "maya-life-ro.pdf",
    EPUB: "maya-life-ro.epub",
  },

  sampleUrl: "/files/sample-maya-life-certification.pdf",

  // Prețurile se completează înainte de publicare
  prices: {
    PDF: 45,
    EPUB: 45,
    PAPERBACK: 70,
    AUDIOBOOK: 0
  },

  // Activăm formatele după încărcarea fișierelor
  availability: {
    PDF: true,
    EPUB: true,
    PAPERBACK: true,
    AUDIOBOOK: false
  },

  payLink: null,

  targ: {
    visible: true,
    price: 60,
    launch: true,
  },

  hidden: false,
},


];

// Export opțional: listă standard pentru UI
export const FORMATS = ["PDF", "EPUB", "PAPERBACK", "AUDIOBOOK"];

/*
────────────────────────────────────────────────────────
TEMPLATE-URI (INVIZIBILE) — păstrate doar ca REFERINȚĂ.
NU sunt executate pentru că sunt în comentariu.
────────────────────────────────────────────────────────

{  // TEMPLATE EN + Amazon
  id: "model-en-slug",
  addedAt: "2025-11-08T00:00:00Z",
  lang: "EN",
  currency: "EUR",
  title: "Book Title (EN)",
  subtitle: "Subtitle",
  author: "Mida-Malena",
  genre: "Travel",
  location: "Location",
  year: 2025,
  publisher: "Independent Publisher Mida Malena",
  formatDetails: { ebook:{pages:null,isbn:""}, paperback:{pages:null,isbn:"",dimensions:"",weight:""} },
  coverUrl: "/assets/books/new-cover.png",
  extraImage: "/assets/books/new-back.png",
  sampleUrl: "#",
  tags: ["memoir","travel","authentic"],
  format: "eBook",
  prices: { PDF:0, EPUB:0, PAPERBACK:0, AUDIOBOOK:0 },
  availability: { PDF:false, EPUB:false, PAPERBACK:false, AUDIOBOOK:false },
  files: { PDF:"", EPUB:"" },
  vendors: { amazon:{ url:"", label:"Amazon", visible:true, priceLabel:"Price on Amazon" } },
  description: "EN description…",
  hidden: true
}

{  // TEMPLATE RO
  id: "model-ro-slug",
  addedAt: "2025-11-01T00:00:00Z",
  lang: "RO",
  currency: "RON",
  title: "Titlu carte (RO)",
  subtitle: "Subtitlu",
  author: "Mida-Malena",
  genre: "Travel",
  location: "Locație",
  year: 2025,
  publisher: "Midaway Publishing House",
  formatDetails: { ebook:{pages:null,isbn:""}, paperback:{pages:null,isbn:"",dimensions:"",weight:""} },
  coverUrl: "/assets/books/cover-nou.png",
  extraImage: "/assets/books/back-nou.png",
  sampleUrl: "#",
  tags: ["memoir","travel","authentic"],
  format: "eBook",
  prices: { PDF:0, EPUB:0, PAPERBACK:0, AUDIOBOOK:0 },
  availability: { PDF:false, EPUB:false, PAPERBACK:false, AUDIOBOOK:false },
  files: { PDF:"", EPUB:"" },
  description: "Descriere RO…",
  hidden: true
}
*/
