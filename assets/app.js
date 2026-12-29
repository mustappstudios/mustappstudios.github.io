import { jsxRuntime, React, createRoot } from "./react-vendor.js";

const { jsx, jsxs } = jsxRuntime;
const { useState, useEffect } = React;

/* ---------- Apps: shown in this order. `hidden: true` keeps an app off the site. ---------- */
const APPS = [
  {
    id: "money-manager",
    name: "Money Manager: Budget Expense",
    icon: "/icons/harcamatakip_icon.png",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.mustapp.harcama_takip",
    color: "#30D158",
    en: {
      tagline: "Your personal spending notebook — manual, private, and always in your control.",
      description: [
        "Money Manager is a digital notebook for recording and organizing your own expenses. You enter every item manually — there are no bank connections, no automatic syncing, no financial analysis. It is purely a tool to help you keep track of what you spend, your way.",
        "Not a financial application. Money Manager does not provide financial advice, connect to banks, or process real money. It is a personal record-keeping tool, nothing more.",
      ],
      features: ["Create your own custom categories", "Filter by any date range", "Visual charts & breakdowns", "Export as PDF or Excel", "Multi-currency support", "Edit or delete any entry anytime"],
    },
    tr: {
      name: "Gelir Gider: Para Yönetimi",
      tagline: "Kişisel harcama defteriniz: elle girilir, gizli kalır, kontrol hep sizde.",
      description: [
        "Gelir Gider, kendi harcamalarınızı kaydedip düzenlemeniz için dijital bir defterdir. Her kaydı elle girersiniz; banka bağlantısı, otomatik eşitleme veya finansal analiz yoktur. Harcamalarınızı kendi yönteminizle takip etmenize yardımcı olur.",
        "Finansal bir uygulama değildir. Gelir Gider finansal tavsiye vermez, bankalara bağlanmaz ve gerçek para işlemi yapmaz. Yalnızca kişisel bir kayıt tutma aracıdır.",
      ],
      features: ["Kendi kategorilerinizi oluşturun", "Tarih aralığına göre filtreleyin", "Grafikler ve dağılımlar", "PDF veya Excel olarak dışa aktarın", "Çoklu para birimi desteği", "Kayıtları istediğiniz zaman düzenleyin veya silin"],
    },
  },
  {
    id: "islami-yardimci",
    name: "İslami Yardımcı: Namaz Vakti",
    icon: "/icons/islamiyardimci_icon.png",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.mtuncer.islamiyardimci",
    color: "#2CC5B0",
    en: {
      tagline: "Your daily worship routine in one place, from prayer times and the Quran to the Qibla and a dhikr counter.",
      description: [
        "A simple app with no ads and no membership. Your location is sent to the map service only when you use the Mosque Finder. Prayer times are calculated astronomically on your device, so no internet connection is required. You can choose from different calculation methods, including Diyanet, and get a notification for each prayer time.",
        "Read all 114 surahs with Arabic text and Turkish translation, find the Qibla with the compass, and track your fasts through Ramadan. Audio recitation and the mosque finder need an internet connection.",
      ],
      features: ["Prayer times & notifications", "Quran with Turkish translation", "Audio recitation", "Qibla compass", "Digital prayer beads", "Ramadan & fasting tracker", "Prayers & hadiths", "Mosque finder"],
    },
    tr: {
      tagline: "Namaz vakitlerinden Kur'an'a, kıbleden zikirmatiğe kadar günlük ibadet düzeniniz tek bir yerde.",
      description: [
        "Reklamsız ve üyeliksiz, sade bir uygulama. Konumunuz yalnızca Cami Bulucu'yu kullandığınızda harita servisine gönderilir. Namaz vakitleri cihazınızda astronomik olarak hesaplanır, internet bağlantısı gerekmez. Diyanet dahil farklı hesaplama yöntemleri arasından seçim yapabilir, her vakit için bildirim alabilirsiniz.",
        "114 surenin tamamını Arapça metni ve Türkçe mealiyle okuyun, pusulayla kıble yönünü bulun, Ramazan boyunca oruçlarınızı takip edin. Sesli okuma ve cami bulucu internet bağlantısı gerektirir.",
      ],
      features: ["Namaz vakitleri ve bildirimler", "Türkçe mealli Kur'an-ı Kerim", "Sesli okuma", "Kıble pusulası", "Zikirmatik", "Ramazan ve oruç takibi", "Dua ve hadisler", "Cami bulucu"],
    },
  },
  {
    id: "level-c-5",
    name: "Level C-5",
    icon: "/icons/levelc5_icon.png",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.mtuncer.levelc5",
    color: "#5AA9FF",
    en: {
      tagline: "Grab your slingshot, take aim, and fire!",
      description: [
        "Level C-5 is a level-based arcade game that tests your aim, timing, and reflexes. Progress through dozens of challenging stages, starting from the A series and advancing through the B and C series.",
        "Each series introduces new obstacles: magnets that pull your arrow off course, wind, birds, rocks, lasers, and pendulums. Reaching C-5 won't be easy. Are you ready?",
      ],
      features: ["Free to play", "No internet connection required", "3 different series: A, B, and C", "Increasingly challenging levels", "Simple controls, deep strategy"],
    },
    tr: {
      tagline: "Sapanınızı alın, nişan alın ve ateşleyin!",
      description: [
        "Level C-5, ok fırlatma becerinizi ve reflekslerinizi test eden bölüm bazlı bir arcade oyunudur. A serisinden başlayarak B ve C serilerine uzanan onlarca zorlu bölümü geçin.",
        "Her seride yeni engeller sizi bekliyor: okunuzu rotasından çıkaran mıknatıslar, rüzgâr, kuşlar, taşlar, lazerler ve sarkaçlar. C-5'e ulaşmak kolay değil. Hazır mısınız?",
      ],
      features: ["Ücretsiz oynanış", "İnternet bağlantısı gerekmez", "A, B ve C olmak üzere 3 farklı seri", "Giderek zorlaşan bölümler", "Basit kontroller, derin strateji"],
    },
  },
  {
    id: "kismet",
    name: "Kismet: Heads or Tails & Wheel",
    icon: "/icons/kismet_icon.png",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.mustapp.kismet",
    color: "#FF9F0A",
    en: {
      tagline: "Can't decide? Let Kismet decide for you — fast, fair, and fun.",
      description: [
        "Kismet makes quick, fair decisions so you don't have to. Whether you're stuck on what to eat, which movie to watch, who goes first, or anything else you'd rather leave to fate — Kismet gives you an instant answer.",
      ],
      features: ["Coin Flip — realistic animation & sound", "Decision Wheel — spin with your own options", "Add or remove choices freely", "Unlimited spins & flips", "Haptic feedback support", "Works fully offline", "Turkish & English language support"],
    },
    tr: {
      name: "Kısmet: Yazı Tura & Çark",
      tagline: "Karar veremiyor musunuz? Bırakın Kısmet karar versin: hızlı, adil ve eğlenceli.",
      description: [
        "Kısmet sizin yerinize hızlı ve adil kararlar verir. Ne yiyeceğinize, hangi filmi izleyeceğinize, kimin başlayacağına ya da kadere bırakmak istediğiniz başka bir şeye karar veremediğinizde anında yanıt verir.",
      ],
      features: ["Yazı Tura: gerçekçi animasyon ve ses", "Karar Çarkı: kendi seçeneklerinizle çevirin", "Seçenekleri dilediğiniz gibi ekleyin veya silin", "Sınırsız çevirme ve atış", "Titreşim desteği", "Tamamen çevrimdışı çalışır", "Türkçe ve İngilizce dil desteği"],
    },
  },
  {
    // Not released yet: stays hidden on purpose. Has no Turkish text yet, so `tr` falls back to `en`.
    hidden: true,
    id: "nihilist-penguin",
    name: "Nihilist Penguin",
    icon: "/icons/nihilistpenguin_icon.png",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.anonymous.NihilistPenguinGame",
    color: "#0A84FF",
    en: {
      tagline: "A quirky survival game set in a frozen world that does not care.",
      description: [
        "Nihilist Penguin is a fictional survival game set in a stylized, hostile frozen environment. Freezing temperatures, predator encounters, and treacherous ice hazards are entirely fictional game mechanics — designed purely for entertainment and not intended to be replicated in real life.",
        "This is an independent creative project. It is not affiliated with, endorsed by, or connected to any documentary, production company, or third-party intellectual property. All game scenarios are virtual — always prioritize your real-world safety.",
      ],
      features: ["Stylized survival gameplay", "Atmospheric frozen world", "Fictional game mechanics", "Independent creative project"],
    },
  },
];

/* ---------- Page texts ---------- */
const TEXT = {
  en: {
    title: "MustApp Studio — Mobile App, Game & Web Studio",
    metaDescription: "MustApp Studio is a mobile app, game & web studio. On Google Play: Money Manager: Budget Expense, İslami Yardımcı: Namaz Vakti, Level C-5 and Kismet: Heads or Tails & Wheel.",
    navLabel: "Main navigation",
    navApps: "Apps",
    navContact: "Contact",
    langLabel: "Language",
    studio: "Mobile app, game & web studio",
    heroSubtitle: "We build thoughtfully designed mobile apps, games, and websites.",
    heroCta: "Explore Our Apps",
    appsTitle: "Our Apps",
    appsSubtitle: "Available on Google Play",
    iconAlt: "app icon",
    getItOn: "Get it on",
    contactTitle: "Get in Touch",
    contactText: "Questions, feedback, or just want to say hello? We'd love to hear from you.",
    socialLabel: "Social media",
  },
  tr: {
    title: "MustApp Studio — Mobil Uygulama, Oyun ve Web Geliştirme Stüdyosu",
    metaDescription: "MustApp Studio, mobil uygulama, oyun ve web geliştirme stüdyosu. Google Play'de: Gelir Gider: Para Yönetimi, İslami Yardımcı: Namaz Vakti, Level C-5 ve Kısmet: Yazı Tura & Çark.",
    navLabel: "Ana menü",
    navApps: "Uygulamalar",
    navContact: "İletişim",
    langLabel: "Dil",
    studio: "Mobil uygulama, oyun ve web geliştirme stüdyosu",
    heroSubtitle: "Özenle düşünülmüş mobil uygulamalar, oyunlar ve web siteleri geliştiriyoruz.",
    heroCta: "Uygulamalarımızı Keşfedin",
    appsTitle: "Uygulamalarımız",
    appsSubtitle: "Google Play'de yayında",
    iconAlt: "uygulama simgesi",
    getItOn: "Hemen indirin",
    contactTitle: "Bize Ulaşın",
    contactText: "Sorunuz, öneriniz mi var ya da sadece merhaba mı demek istiyorsunuz? Sizden haber almak isteriz.",
    socialLabel: "Sosyal medya",
  },
};

const SOCIAL = [
  { name: "Instagram", url: "https://www.instagram.com/mustappstudio", path: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" },
  { name: "X", url: "https://x.com/mustappstudio", path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" },
  { name: "TikTok", url: "https://www.tiktok.com/@mustappstudio", path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" },
  { name: "YouTube", url: "https://www.youtube.com/@mustappstudio", path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
];

/* ---------- Language: saved choice first, then the browser's language ---------- */
const LANG_KEY = "mustapp-lang";

function initialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "tr" || saved === "en") return saved;
  } catch {}
  return /^tr\b/i.test(navigator.language || "") ? "tr" : "en";
}

function applyLang(lang) {
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  document.querySelector('meta[name="description"]').content = t.metaDescription;
}

/* ---------- Components ---------- */
function PlayStoreButton({ link, color, label }) {
  return jsxs("a", {
    href: link, target: "_blank", rel: "noopener noreferrer", className: "play-store-btn", style: { "--btn-color": color },
    children: [
      jsx("svg", { viewBox: "0 0 512 512", fill: "currentColor", width: "18", height: "18", "aria-hidden": "true", children: jsx("path", { d: "M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256-256L47 0zm425.6 225.6l-58.9-34-66.7 66.7 66.7 66.7 60.1-34.3c17.1-9.8 17.1-34.9-.2-45.1zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" }) }),
      jsxs("span", { children: [jsx("small", { children: label }), "Google Play"] }),
    ],
  });
}

function AppCard({ app, index, lang }) {
  const t = TEXT[lang];
  const copy = app[lang] || app.en;
  const name = copy.name || app.name;
  return jsxs("article", {
    className: "app-card", style: { "--accent": app.color },
    children: [
      jsx("div", { className: "app-card-top-line" }),
      jsxs("div", { className: "app-card-inner", children: [
        jsxs("div", { className: "app-card-header", children: [
          jsx("img", { src: app.icon, alt: `${name} ${t.iconAlt}`, className: "app-icon" }),
          jsxs("div", { children: [
            jsxs("div", { className: "app-number", children: ["0", index + 1] }),
            jsx("h3", { className: "app-name", children: name }),
            jsx("p", { className: "app-tagline", children: copy.tagline }),
          ] }),
        ] }),
        jsx("div", { className: "app-description", children: copy.description.map((p, i) => jsx("p", { children: p }, i)) }),
        jsx("ul", { className: "app-features", children: copy.features.map((f, i) => jsxs("li", { children: [jsx("span", { className: "feature-dot", "aria-hidden": "true" }), f] }, i)) }),
        jsx(PlayStoreButton, { link: app.playStoreLink, color: app.color, label: t.getItOn }),
      ] }),
    ],
  });
}

function LangSwitch({ lang, onChange }) {
  return jsx("div", {
    className: "lang-switch", role: "group", "aria-label": TEXT[lang].langLabel,
    children: [["tr", "Türkçe"], ["en", "English"]].map(([code, name]) =>
      jsx("button", { type: "button", lang: code, title: name, "aria-label": `${code.toUpperCase()} – ${name}`, "aria-pressed": lang === code, onClick: () => onChange(code), children: code.toUpperCase() }, code)),
  });
}

function SocialLinks({ label }) {
  return jsx("ul", {
    className: "social", "aria-label": label,
    children: SOCIAL.map((s) => jsx("li", { children: jsx("a", {
      href: s.url, target: "_blank", rel: "noopener noreferrer", "aria-label": s.name, title: s.name,
      children: jsx("svg", { viewBox: "0 0 24 24", fill: "currentColor", width: "18", height: "18", "aria-hidden": "true", children: jsx("path", { d: s.path }) }),
    }) }, s.name)),
  });
}

function Site() {
  const [lang, setLang] = useState(initialLang);
  const t = TEXT[lang];
  useEffect(() => applyLang(lang), [lang]);

  function chooseLang(next) {
    try { localStorage.setItem(LANG_KEY, next); } catch {}
    setLang(next);
  }

  return jsxs("div", { className: "page", children: [
    jsx("header", { className: "header", children: jsxs("div", { className: "header-inner container", children: [
      jsx("a", { href: "#top", className: "logo", children: jsx("img", { src: "/mustapp-logo-koyu-zemin.svg", alt: "MustApp Studio", width: "202", height: "32", className: "logo-img" }) }),
      jsxs("div", { className: "header-actions", children: [
        jsxs("nav", { className: "nav", "aria-label": t.navLabel, children: [
          jsx("a", { href: "#apps", children: t.navApps }),
          jsx("a", { href: "#contact", children: t.navContact }),
        ] }),
        jsx(LangSwitch, { lang, onChange: chooseLang }),
      ] }),
    ] }) }),
    jsxs("section", { id: "top", className: "hero", children: [
      jsx("div", { className: "hero-glow", "aria-hidden": "true" }),
      jsxs("div", { className: "container hero-content", children: [
        jsx("p", { className: "hero-eyebrow", children: t.studio }),
        jsx("h1", { className: "hero-title", children: "MustApp Studio" }),
        jsx("p", { className: "hero-subtitle", children: t.heroSubtitle }),
        jsxs("a", { href: "#apps", className: "hero-cta", children: [
          t.heroCta,
          jsx("svg", { viewBox: "0 0 20 20", fill: "currentColor", width: "16", height: "16", "aria-hidden": "true", children: jsx("path", { fillRule: "evenodd", d: "M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z", clipRule: "evenodd" }) }),
        ] }),
      ] }),
    ] }),
    jsx("section", { id: "apps", className: "apps-section", children: jsxs("div", { className: "container", children: [
      jsxs("header", { className: "section-header", children: [
        jsx("h2", { className: "section-title", children: t.appsTitle }),
        jsx("p", { className: "section-subtitle", children: t.appsSubtitle }),
      ] }),
      jsx("div", { className: "apps-list", children: APPS.filter((a) => !a.hidden).map((app, index) => jsx(AppCard, { app, index, lang }, app.id)) }),
    ] }) }),
    jsx("section", { id: "contact", className: "contact-section", children: jsxs("div", { className: "container contact-inner", children: [
      jsx("h2", { className: "section-title", children: t.contactTitle }),
      jsx("p", { className: "contact-text", children: t.contactText }),
      jsx("a", { href: "mailto:mustappofficial@gmail.com", className: "contact-email", children: "mustappofficial@gmail.com" }),
    ] }) }),
    jsx("footer", { className: "footer", children: jsxs("div", { className: "container footer-inner", children: [
      jsxs("p", { className: "footer-copy", children: ["© ", new Date().getFullYear(), " MustApp Studio"] }),
      jsx(SocialLinks, { label: t.socialLabel }),
      jsx("p", { className: "footer-tagline", children: t.studio }),
    ] }) }),
  ] });
}

applyLang(initialLang());
createRoot(document.getElementById("root")).render(jsx(React.StrictMode, { children: jsx(Site, {}) }));
