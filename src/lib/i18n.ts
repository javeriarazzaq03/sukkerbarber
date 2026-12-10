export type Lang = "en" | "ar" | "tr";

export const SERVICE_IDS = ["fade", "scissor", "kids", "shave", "beard", "mask", "wax"] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export const SERVICE_GROUPS: { key: "haircuts" | "beard" | "extras"; ids: ServiceId[] }[] = [
  { key: "haircuts", ids: ["fade", "scissor", "kids"] },
  { key: "beard", ids: ["shave", "beard"] },
  { key: "extras", ids: ["mask", "wax"] },
];

type Copy = {
  nav: { services: string; about: string; gallery: string; visit: string };
  book: string;
  bookShort: string;
  directions: string;
  bookMessage: string;
  serviceMessage: (service: string) => string;
  hero: {
    eyebrow: string;
    title: string;
    sub: string;
    reviews: string;
    openLate: string;
    openUntil: (time: string) => string;
    closedOpens: (time: string) => string;
    walk: string;
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    cta: string;
    groups: { haircuts: string; beard: string; extras: string };
    items: Record<ServiceId, { name: string; desc: string }>;
  };
  about: {
    eyebrow: string;
    title: string;
    body: string;
    points: { title: string; text: string }[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    captions: { mirror: string; cut: string; interior: string; team: string; storefront: string };
    reviewsTitle: string;
    reviewsNote: string;
    reviewsCta: string;
    googleReview: string;
  };
  visit: {
    eyebrow: string;
    title: string;
    addressLabel: string;
    landmark: string;
    hoursLabel: string;
    today: string;
    contactLabel: string;
    goodToKnow: string;
    days: [string, string, string, string, string];
    amenities: string[];
    mapFallback: string;
  };
  footer: { tagline: string; rights: string };
};

export const COPY: Record<Lang, Copy> = {
  en: {
    nav: { services: "Services", about: "Why Sukker", gallery: "Gallery", visit: "Visit" },
    book: "Book on WhatsApp",
    bookShort: "Book",
    directions: "Get Directions",
    bookMessage: "Hello Sukker Barber, I'd like to book an appointment.",
    serviceMessage: (s) => `Hello Sukker Barber, I'd like to check the price and book: ${s}`,
    hero: {
      eyebrow: "Barbershop · Taksim, Istanbul",
      title: "Precision Cuts & Traditional Shaves in the Heart of Taksim — Open Until 2:00 AM.",
      sub: "Rated 5.0 ★ by over 1,230+ clients. No tourist markups, no language barriers—just master barbering by Yousef and team.",
      reviews: "1,234+ Google Reviews",
      openLate: "Open until 2:00 AM",
      openUntil: (t) => `Open now · until ${t}`,
      closedOpens: (t) => `Closed now · opens ${t}`,
      walk: "3–5 min walk from Taksim Square",
    },
    services: {
      eyebrow: "Services",
      title: "Fair prices, the same for everyone",
      intro:
        "Locals and visitors pay the same honest price. Tap a service and we'll send you the price on WhatsApp right away.",
      cta: "Check Price & Book",
      groups: { haircuts: "Haircuts", beard: "Beard & Shave", extras: "Skincare & Extras" },
      items: {
        fade: {
          name: "Precision Skin Fade & Taper",
          desc: "Low taper fades, mid/high skin fades, and sharp hairline detailing tailored to your head shape.",
        },
        scissor: {
          name: "Classic Scissor Cut & Styling",
          desc: "Traditional textured scissor cuts, blow-dry styling, and finishing products.",
        },
        kids: {
          name: "Kids' Haircut",
          desc: "Patient, friendly cuts for children in a welcoming environment.",
        },
        shave: {
          name: "Hot Towel Straight-Razor Shave",
          desc: "Traditional Turkish/Arabic wet shave with hot towel prep and soothing aftershave.",
        },
        beard: {
          name: "Beard Trim & Lineup",
          desc: "Precision beard sculpting, fade blending, and razor edge definition.",
        },
        mask: {
          name: "Facial Cleansing & Mud Mask",
          desc: "Deep-cleansing clay/mud face mask (frequently included as a complimentary hospitality perk).",
        },
        wax: {
          name: "Ear & Nose Waxing",
          desc: "Quick, clean hot-wax grooming for ears and nose.",
        },
      },
    },
    about: {
      eyebrow: "Why Sukker Barber",
      title: "Classic Turkish craft, modern fades, real hospitality",
      body: "Tucked just steps away from Taksim Square, Sukker Barber blends classic Turkish barbering traditions with modern Arabic and European fade techniques. Led by master barber Yousef, our team speaks English, Arabic, and Turkish so you always get the exact cut you ask for. Whether you stop by for a late-night refresh at 1:00 AM or bring your kids for a weekend trim, you'll enjoy honest local pricing, complimentary face masks, and warm hospitality—complete with our two friendly shop cats.",
      points: [
        { title: "Master barber Yousef", text: "Every cut is led by Yousef and his team." },
        { title: "English · العربية · Türkçe", text: "Explain your cut in your own language." },
        { title: "Honest pricing", text: "One fair price for residents and tourists." },
        { title: "Two shop cats", text: "Friendly company while you wait." },
      ],
    },
    gallery: {
      eyebrow: "Gallery & Reviews",
      title: "Inside the shop",
      captions: {
        mirror: "Fresh cut, mirror check",
        cut: "In the chair",
        interior: "Gold mirrors & stations",
        team: "Happy clients",
        storefront: "Find our sign",
      },
      reviewsTitle: "What our clients say",
      reviewsNote: "Real reviews from Google, shown as written.",
      reviewsCta: "Read all reviews on Google",
      googleReview: "Google review",
    },
    visit: {
      eyebrow: "Location & Hours",
      title: "Find us near Taksim Square",
      addressLabel: "Address",
      landmark: "3–5 minutes on foot from Taksim Square and Istiklal Street.",
      hoursLabel: "Opening hours",
      today: "Today",
      contactLabel: "Contact",
      goodToKnow: "Good to know",
      days: ["Monday", "Tuesday", "Wednesday – Thursday", "Friday – Saturday", "Sunday"],
      amenities: [
        "Walk-ins welcome",
        "Appointments recommended",
        "Wheelchair-accessible entrance & parking lot",
        "Restroom available",
        "Kid & family-friendly",
        "Women-owned business",
      ],
      mapFallback: "Open the shop in Google Maps",
    },
    footer: {
      tagline: "Precision cuts and traditional shaves in the heart of Taksim.",
      rights: "All rights reserved.",
    },
  },
  ar: {
    nav: { services: "الخدمات", about: "لماذا سكر", gallery: "المعرض", visit: "الموقع" },
    book: "احجز عبر واتساب",
    bookShort: "احجز",
    directions: "الاتجاهات",
    bookMessage: "مرحباً سكر باربر، أود حجز موعد.",
    serviceMessage: (s) => `مرحباً سكر باربر، أود معرفة السعر والحجز: ${s}`,
    hero: {
      eyebrow: "صالون حلاقة · تقسيم، إسطنبول",
      title: "أفضل صالون حلاقة عربي وتركي في تقسيم — أسعار مناسبة للجميع مقيمين وسياحة.",
      sub: "تقييم 5.0 ★ من أكثر من 1,230 عميل. بدون أسعار سياحية وبدون حاجز لغة — حلاقة احترافية على يد يوسف وفريقه.",
      reviews: "+1,234 تقييم على جوجل",
      openLate: "مفتوح حتى 2:00 صباحاً",
      openUntil: (t) => `مفتوح الآن · حتى ${t}`,
      closedOpens: (t) => `مغلق الآن · يفتح ${t}`,
      walk: "3–5 دقائق مشياً من ميدان تقسيم",
    },
    services: {
      eyebrow: "الخدمات",
      title: "أسعار مناسبة للجميع",
      intro: "السعر نفسه للمقيمين والسياح. اختر الخدمة وسنرسل لك السعر عبر واتساب فوراً.",
      cta: "اعرف السعر واحجز",
      groups: {
        haircuts: "قصات الشعر",
        beard: "اللحية والحلاقة",
        extras: "العناية بالبشرة وخدمات إضافية",
      },
      items: {
        fade: {
          name: "قصة فيد وتدريج احترافية",
          desc: "تدريج منخفض، سكين فيد متوسط أو عالٍ، وتحديد دقيق لخط الشعر بما يناسب شكل رأسك.",
        },
        scissor: {
          name: "قصة مقص كلاسيكية وتصفيف",
          desc: "قصات مقص تقليدية، تصفيف بالسشوار ومنتجات تثبيت.",
        },
        kids: { name: "قصة أطفال", desc: "قصات هادئة ولطيفة للأطفال في أجواء مرحّبة." },
        shave: {
          name: "حلاقة بالموس مع منشفة ساخنة",
          desc: "حلاقة تركية/عربية تقليدية مع تحضير بالمنشفة الساخنة وعطر ما بعد الحلاقة.",
        },
        beard: {
          name: "تهذيب وتحديد اللحية",
          desc: "نحت دقيق للحية، دمج التدريج، وتحديد الحواف بالموس.",
        },
        mask: {
          name: "تنظيف البشرة وقناع الطين",
          desc: "قناع طين لتنظيف عميق للبشرة (يُقدَّم كثيراً كضيافة مجانية).",
        },
        wax: { name: "شمع الأذن والأنف", desc: "إزالة سريعة ونظيفة بالشمع الساخن للأذن والأنف." },
      },
    },
    about: {
      eyebrow: "لماذا سكر باربر",
      title: "حرفة تركية أصيلة، تدريجات عصرية، وضيافة حقيقية",
      body: "على بعد خطوات من ميدان تقسيم، يجمع سكر باربر بين تقاليد الحلاقة التركية الكلاسيكية وتقنيات الفيد العربية والأوروبية الحديثة. بقيادة الحلاق المحترف يوسف، يتحدث فريقنا العربية والإنجليزية والتركية لتحصل دائماً على القصة التي تطلبها بالضبط. سواء مررت لتجديد مظهرك في الواحدة بعد منتصف الليل أو أحضرت أطفالك لقصة في عطلة نهاية الأسبوع، ستجد أسعاراً محلية صادقة، أقنعة وجه مجانية، وضيافة دافئة — مع قطتَي المحل اللطيفتين.",
      points: [
        { title: "الحلاق المحترف يوسف", text: "كل قصة بإشراف يوسف وفريقه." },
        { title: "العربية · English · Türkçe", text: "اشرح قصتك بلغتك." },
        { title: "أسعار صادقة", text: "سعر واحد عادل للمقيمين والسياح." },
        { title: "قطتان في المحل", text: "رفقة لطيفة أثناء الانتظار." },
      ],
    },
    gallery: {
      eyebrow: "المعرض والتقييمات",
      title: "من داخل الصالون",
      captions: {
        mirror: "قصة جديدة أمام المرآة",
        cut: "على الكرسي",
        interior: "مرايا ذهبية ومحطات العمل",
        team: "عملاء سعداء",
        storefront: "ابحث عن لافتتنا",
      },
      reviewsTitle: "ماذا يقول عملاؤنا",
      reviewsNote: "تقييمات حقيقية من جوجل، كما كُتبت.",
      reviewsCta: "اقرأ كل التقييمات على جوجل",
      googleReview: "تقييم على جوجل",
    },
    visit: {
      eyebrow: "الموقع وساعات العمل",
      title: "تجدنا بالقرب من ميدان تقسيم",
      addressLabel: "العنوان",
      landmark: "3–5 دقائق مشياً من ميدان تقسيم وشارع الاستقلال.",
      hoursLabel: "ساعات العمل",
      today: "اليوم",
      contactLabel: "تواصل معنا",
      goodToKnow: "معلومات مفيدة",
      days: ["الإثنين", "الثلاثاء", "الأربعاء – الخميس", "الجمعة – السبت", "الأحد"],
      amenities: [
        "نستقبل بدون موعد",
        "يُفضَّل حجز موعد",
        "مدخل وموقف مناسبان للكراسي المتحركة",
        "دورة مياه متوفرة",
        "مناسب للأطفال والعائلات",
        "مشروع مملوك لسيدة",
      ],
      mapFallback: "افتح موقع الصالون في خرائط جوجل",
    },
    footer: {
      tagline: "قصات دقيقة وحلاقة تقليدية في قلب تقسيم.",
      rights: "جميع الحقوق محفوظة.",
    },
  },
  tr: {
    nav: { services: "Hizmetler", about: "Neden Sukker", gallery: "Galeri", visit: "Konum" },
    book: "WhatsApp'tan Randevu",
    bookShort: "Randevu",
    directions: "Yol Tarifi",
    bookMessage: "Merhaba Sukker Barber, randevu almak istiyorum.",
    serviceMessage: (s) => `Merhaba Sukker Barber, fiyat öğrenip randevu almak istiyorum: ${s}`,
    hero: {
      eyebrow: "Berber · Taksim, İstanbul",
      title: "Taksim’in Kalbinde Profesyonel Saç & Sakal Tasarımı — Gece 02:00’ye Kadar Açık.",
      sub: "1.230’dan fazla müşteriden 5,0 ★ puan. Turist fiyatı yok, dil engeli yok — sadece Yousef ve ekibinden usta berberlik.",
      reviews: "1.234+ Google Yorumu",
      openLate: "Gece 02:00’ye kadar açık",
      openUntil: (t) => `Şu an açık · ${t}’e kadar`,
      closedOpens: (t) => `Şu an kapalı · ${t}’de açılır`,
      walk: "Taksim Meydanı’na 3–5 dk yürüme",
    },
    services: {
      eyebrow: "Hizmetler",
      title: "Herkes için aynı, adil fiyat",
      intro:
        "Yerli ve turist aynı dürüst fiyatı öder. Hizmeti seçin, fiyatı hemen WhatsApp’tan gönderelim.",
      cta: "Fiyat Al & Randevu",
      groups: { haircuts: "Saç Kesimi", beard: "Sakal & Tıraş", extras: "Cilt Bakımı & Ekstralar" },
      items: {
        fade: {
          name: "Hassas Skin Fade & Taper",
          desc: "Low taper, orta/yüksek skin fade ve baş şeklinize göre keskin saç çizgisi detayı.",
        },
        scissor: {
          name: "Klasik Makas Kesim & Şekillendirme",
          desc: "Geleneksel dokulu makas kesimleri, fön ve şekillendirici ürünler.",
        },
        kids: {
          name: "Çocuk Saç Kesimi",
          desc: "Sıcak bir ortamda çocuklar için sabırlı ve güler yüzlü kesim.",
        },
        shave: {
          name: "Sıcak Havlulu Ustura Tıraşı",
          desc: "Sıcak havlu hazırlığı ve ferahlatıcı tıraş sonrası bakımla geleneksel Türk/Arap ıslak tıraşı.",
        },
        beard: {
          name: "Sakal Düzeltme & Çizgi",
          desc: "Hassas sakal şekillendirme, fade geçişi ve ustura ile net kenarlar.",
        },
        mask: {
          name: "Yüz Temizliği & Çamur Maskesi",
          desc: "Derin temizleyen kil/çamur maskesi (çoğu zaman ikram olarak sunulur).",
        },
        wax: {
          name: "Kulak & Burun Ağdası",
          desc: "Kulak ve burun için hızlı, temiz sıcak ağda.",
        },
      },
    },
    about: {
      eyebrow: "Neden Sukker Barber",
      title: "Klasik Türk ustalığı, modern fade, gerçek misafirperverlik",
      body: "Taksim Meydanı’na birkaç adım mesafedeki Sukker Barber, klasik Türk berberlik geleneğini modern Arap ve Avrupa fade teknikleriyle buluşturur. Usta berber Yousef önderliğindeki ekibimiz İngilizce, Arapça ve Türkçe konuşur; böylece tam istediğiniz kesimi alırsınız. İster gece 01:00’de hızlı bir yenilenme için uğrayın, ister hafta sonu çocuklarınızı getirin; dürüst yerel fiyatlar, ikram yüz maskeleri ve sıcak bir karşılama sizi bekler — iki sevimli dükkân kedimizle birlikte.",
      points: [
        { title: "Usta berber Yousef", text: "Her kesim Yousef ve ekibinin elinden." },
        { title: "Türkçe · English · العربية", text: "Kesiminizi kendi dilinizde anlatın." },
        { title: "Dürüst fiyat", text: "Yerli ve turiste tek, adil fiyat." },
        { title: "İki dükkân kedisi", text: "Beklerken sevimli arkadaşlar." },
      ],
    },
    gallery: {
      eyebrow: "Galeri & Yorumlar",
      title: "Dükkândan kareler",
      captions: {
        mirror: "Yeni kesim, ayna kontrolü",
        cut: "Koltukta",
        interior: "Altın aynalar & tezgâhlar",
        team: "Mutlu müşteriler",
        storefront: "Tabelamızı bulun",
      },
      reviewsTitle: "Müşterilerimiz ne diyor",
      reviewsNote: "Google’dan gerçek yorumlar, yazıldığı gibi.",
      reviewsCta: "Tüm yorumları Google’da oku",
      googleReview: "Google yorumu",
    },
    visit: {
      eyebrow: "Konum & Saatler",
      title: "Taksim Meydanı’nın hemen yanındayız",
      addressLabel: "Adres",
      landmark: "Taksim Meydanı ve İstiklal Caddesi’ne yürüyerek 3–5 dakika.",
      hoursLabel: "Çalışma saatleri",
      today: "Bugün",
      contactLabel: "İletişim",
      goodToKnow: "Bilmeniz gerekenler",
      days: ["Pazartesi", "Salı", "Çarşamba – Perşembe", "Cuma – Cumartesi", "Pazar"],
      amenities: [
        "Randevusuz gelebilirsiniz",
        "Randevu önerilir",
        "Tekerlekli sandalyeye uygun giriş ve otopark",
        "Tuvalet mevcut",
        "Çocuk ve aile dostu",
        "Kadın girişimci işletmesi",
      ],
      mapFallback: "Dükkânı Google Haritalar’da aç",
    },
    footer: {
      tagline: "Taksim’in kalbinde hassas kesimler ve geleneksel tıraş.",
      rights: "Tüm hakları saklıdır.",
    },
  },
};

// Real Google reviews supplied by the owner, shown word for word (complete reviews only).
export const REVIEWS: { name: string; text: string }[] = [
  {
    name: "Bruce Nisker",
    text: "Yusef did an amazing job. He gave me a good haircut, an eyebrow trim, a warm close straight edge shave and an earwaxing… all for less than 30 USD.",
  },
  {
    name: "Sohaib Khan",
    text: "I had a wonderful experience at this barber shop in Taksim. Even though I arrived quite late, they were incredibly accommodating and gave me a top-notch haircut. The service was excellent, and I left feeling very satisfied. Definitely a 5-star experience!",
  },
  {
    name: "Elaouri Ismail",
    text: "Amazing experience at Sukker Barber in Taksim 🔥\nClean low taper fade, good attention to detail, and very professional service. The staff was friendly and understood exactly the style I wanted. One of the best barber experiences I had in Istanbul. Highly recommended 👌",
  },
  {
    name: "Aj. Odeh",
    text: "Excellent experience with Yussuf. Barbershop exceeded my expectations. Haircut was perfect. Will be back for sure. Thank you.",
  },
  {
    name: "Shanzal Marwat",
    text: "I am coming here for more then 2 years he is a very nice man\nVery talented each and everything is very clean and in a very reasonable price\nI suggest you to di visit atleast one time",
  },
  {
    name: "Liviu Lazar",
    text: "Sukker barber îs on of The Best barber in Istanbul and specially in taksim his name is yousef and I would recommend everyone to come and get a cut at this barber",
  },
];
