  // =========================================================
  //  NYM TECH — Main Script (Vanilla JS + Firebase)
  // =========================================================

  // ---------- Firebase Config (আপনার আসল config) ----------
  const firebaseConfig = {
    apiKey: "AIzaSyCr0d7y5xtWxTWR6Yabl9uce8N-X6e_AO4",
    authDomain: "nymtech-portfolio.firebaseapp.com",
    projectId: "nymtech-portfolio",
    storageBucket: "nymtech-portfolio.firebasestorage.app",
    messagingSenderId: "143783262842",
    appId: "1:143783262842:web:eaa5ada6a0ea348f6fd9c3"
  };

  // ---------- WhatsApp Number ----------
  // দেশের কোডসহ নম্বর (ওয়েবসাইটে সরাসরি দেখাবে না)
  const WHATSAPP_NUMBER = "8801806240910";

  // ---------- DOM Helpers ----------
  const $ = (id) => document.getElementById(id);
  const $$ = (sel, root = document) => root.querySelectorAll(sel);

  const toastEl = $("toast");
  function toast(msg, duration = 2800) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => toastEl.classList.remove("show"), duration);
  }

  // =========================================================
  //  1. THEME TOGGLE (Light / Dark)
  // =========================================================
  const themeToggle = $("themeToggle");
  const mobileThemeToggle = $("mobileThemeToggle");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", theme === "dark" ? "#050814" : "#F8FAFC");
    try { localStorage.setItem("nym_theme", theme); } catch (e) {}
    if (themeToggle) themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
    if (mobileThemeToggle) {
      const isBangla = document.documentElement.getAttribute("lang") === "bn";
      mobileThemeToggle.textContent = theme === "dark"
        ? (isBangla ? "☀️ লাইট" : "☀️ Light")
        : (isBangla ? "🌙 ডার্ক" : "🌙 Dark");
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
  }

  themeToggle?.addEventListener("click", toggleTheme);
  mobileThemeToggle?.addEventListener("click", toggleTheme);

  // Initialize theme UI
  (function initTheme() {
    const t = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(t);
  })();

  // =========================================================
  //  2. LANGUAGE SWITCHER (BN <-> EN)
  // =========================================================
  const translations = {
    bn: {
      "splash.tagline": "Building Digital Experiences...",
      "nav.home": "হোম",
      "nav.about": "আমাদের সম্পর্কে",
      "nav.services": "সার্ভিস",
      "nav.portfolio": "পোর্টফোলিও",
      "nav.pricing": "প্যাকেজ",
      "pricing.pill": "নমনীয় প্যাকেজ",
      "pricing.title": "আপনার লক্ষ্যের জন্য সঠিক সমাধান।",
      "pricing.sub": "প্রতিটি প্রজেক্ট আলাদা। একটি প্যাকেজ বেছে নিন, বিস্তারিত আলোচনা করে কাস্টম কোট নিন।",
      "pricing.p1.kicker": "শুরু করার জন্য",
      "pricing.p1.title": "স্টার্টার ওয়েবসাইট",
      "pricing.p1.desc": "ব্যক্তিগত ব্র্যান্ড বা ছোট ব্যবসার জন্য পরিচ্ছন্ন অনলাইন উপস্থিতি।",
      "pricing.p1.f1": "আধুনিক রেসপন্সিভ ডিজাইন",
      "pricing.p1.f2": "প্রয়োজনীয় পেজ ও সেকশন",
      "pricing.p1.f3": "যোগাযোগ ও সোশ্যাল লিংক",
      "pricing.p1.f4": "বেসিক SEO সেটআপ",
      "pricing.p2.kicker": "বর্ধনশীল ব্যবসার জন্য",
      "pricing.p2.title": "বিজনেস ওয়েবসাইট",
      "pricing.p2.desc": "সার্ভিস, প্রজেক্ট ও ব্র্যান্ড তুলে ধরার জন্য পরিপাটি ওয়েবসাইট।",
      "pricing.p2.f1": "কাস্টম মাল্টি-সেকশন লেআউট",
      "pricing.p2.f2": "পোর্টফোলিও বা পণ্য প্রদর্শন",
      "pricing.p2.f3": "ইনকোয়ারি ও যোগাযোগ ব্যবস্থা",
      "pricing.p2.f4": "পারফরম্যান্স ও SEO পর্যালোচনা",
      "pricing.p3.kicker": "বিশেষ চাহিদার জন্য",
      "pricing.p3.title": "ওয়েব অ্যাপ / সিস্টেম",
      "pricing.p3.desc": "আপনার কাজের ধারা ও চাহিদা অনুযায়ী তৈরি কাস্টম অ্যাপ্লিকেশন।",
      "pricing.p3.f1": "কাস্টম ফিচার ও ইন্টারফেস",
      "pricing.p3.f2": "ডেটা ও কাজের ধারা পরিকল্পনা",
      "pricing.p3.f3": "প্রয়োজনে ডেটাবেস ইন্টিগ্রেশন",
      "pricing.p3.f4": "টেস্টিং ও হস্তান্তর",
      "pricing.cta": "কোটেশন নিন",
      "pricing.popular": "জনপ্রিয় পছন্দ",
      "pricing.note": "আলোচনার পর চূড়ান্ত কাজের পরিধি, সময় ও মূল্য নিশ্চিত করা হবে।",
      "nav.process": "কাজের ধাপ",
      "nav.contact": "যোগাযোগ",
      "nav.order": "অর্ডার করুন",
      "hero.order": "অর্ডার শুরু করুন",
      "nav.cta": "কথা বলি",

      "home.discover.pill": "NYM TECH ঘুরে দেখুন",
      "home.discover.title": "আপনার প্রয়োজনীয় সবকিছু, এক ক্লিকেই।",
      "home.discover.sub": "প্রথমবার এসেছেন? আমাদের কাজ, সার্ভিস ও পদ্ধতি জানতে নিচের যেকোনো পেজ বেছে নিন।",
      "home.discover.about": "আমাদের সম্পর্কে জানুন",
      "home.card.about": "আমরা কারা এবং কী আমাদের অনুপ্রাণিত করে",
      "home.card.services": "আমরা কী তৈরি করতে পারি দেখুন",
      "home.card.portfolio": "নির্বাচিত ডিজিটাল কাজ দেখুন",
      "home.card.pricing": "শুরুর জন্য প্যাকেজ বেছে নিন",
      "home.card.process": "আমরা কীভাবে কাজ করি জানুন",
      "home.card.contact": "কথোপকথন শুরু করুন",
      "home.services.pill": "আমরা যা করি",
      "home.services.title": "আপনার প্রয়োজন অনুযায়ী ডিজিটাল সমাধান।",
      "home.services.sub": "অনলাইন পরিচিতি থেকে কাস্টম ওয়েব সিস্টেম—ব্যবহারিক সমাধানগুলো দেখুন।",
      "home.services.s1": "আপনার ব্র্যান্ড, পণ্য ও সার্ভিসের জন্য পেশাদার অনলাইন ঠিকানা।",
      "home.services.s2": "পণ্য প্রদর্শন করুন এবং ক্রেতাদের অর্ডার করা সহজ করুন।",
      "home.services.s3": "আপনার কাজের ধরন অনুযায়ী তৈরি প্রয়োজনভিত্তিক টুল ও সিস্টেম।",
      "home.learn": "সার্ভিস দেখুন →",
      "home.services.all": "সব সার্ভিস দেখুন",
      "home.projects.pill": "নির্বাচিত কাজ",
      "home.projects.title": "আইডিয়া থেকে কার্যকর ডিজিটাল পণ্য।",
      "home.projects.sub": "ব্যবহারিক ডিজিটাল অভিজ্ঞতার প্রতি আমাদের মনোযোগের কিছু উদাহরণ।",
      "home.projects.all": "সব প্রজেক্ট দেখুন",
      "home.project.open": "প্রজেক্টের বিস্তারিত দেখুন ↗",
      "home.process.pill": "পরিষ্কার কর্মপদ্ধতি",
      "home.process.title": "প্রথম আলোচনা থেকে চূড়ান্ত প্রকাশ পর্যন্ত।",
      "home.process.sub": "প্রতিটি ধাপে আপনি আপডেট থাকবেন। আমরা পরিকল্পনা করি, তৈরি করি, পরীক্ষা করি এবং বুঝিয়ে হস্তান্তর করি।",
      "home.process.cta": "কাজের ধাপ দেখুন",
      "home.cta.pill": "কোনো আইডিয়া আছে?",
      "home.cta.title": "চলুন অর্থবহ কিছু তৈরি করি।",
      "home.cta.sub": "আপনার পরিকল্পনার কথা জানান। সঠিক ডিজিটাল সমাধান খুঁজে পেতে আমরা সাহায্য করব।",
      "home.cta.button": "কথা শুরু করুন →",
      "explorer.pill": "আরও ঘুরে দেখুন",
      "explorer.title": "এবার কোথায় যেতে চান?",
      "explorer.sub": "সব পেজ এখানেই রয়েছে—আপনার প্রয়োজনীয় তথ্য বেছে নিন।",
      "explorer.home": "হোমপেজে ফিরে যান",


      "hero.tag": "ব্যবসার জন্য ডিজিটাল সলিউশন",
      "hero.title1": "আমরা তৈরি করি",
      "hero.title2": "ব্যবসার জন্য",
      "hero.title3": "ডিজিটাল সমাধান",
      "hero.im": "NYM TECH —",
      "hero.desc": "ব্যবসার ওয়েবসাইট, ই-কমার্স প্ল্যাটফর্ম এবং কাস্টম ওয়েব অ্যাপ্লিকেশনের মাধ্যমে আপনার ব্যবসার ডিজিটাল কার্যক্রমকে আরও কার্যকর করতে সাহায্য করি।",
      "hero.cta1": "আমাদের সঙ্গে যোগাযোগ করুন",
      "hero.cta2": "পোর্টফোলিও দেখুন",
      "hero.cta3": "সব পেজ ঘুরে দেখুন ↓",

      "about.pill": "NYM TECH সম্পর্কে",
      "about.model.pill": "স্বতন্ত্রভাবে পরিচালিত",
      "about.model.title": "সরাসরি যোগাযোগ। স্পষ্ট দায়িত্ব।",
      "about.model.desc": "NYM TECH বর্তমানে প্রতিষ্ঠাতার নেতৃত্বে পরিচালিত হয়, তাই যোগাযোগ সরাসরি এবং দায়িত্ব পরিষ্কার। প্রতিটি প্রজেক্ট সম্মত কাজের পরিধি ও বাস্তবসম্মত সক্ষমতা অনুযায়ী পরিকল্পনা করা হয়। স্টুডিও বড় হলে প্রয়োজন অনুযায়ী বিশেষজ্ঞ যুক্ত হতে পারেন—এ ধরনের সহযোগিতার পরিবর্তন ক্লায়েন্টকে আগে থেকেই জানানো হবে।",
      "about.model.point1": "✓ সরাসরি একজনের সঙ্গে যোগাযোগ",
      "about.model.point2": "✓ কাজের পরিধি ও প্রত্যাশা পরিষ্কার",
      "about.model.point3": "✓ নিয়মিত অগ্রগতি ও হস্তান্তর",
      "about.model.cta": "প্রজেক্ট নিয়ে কথা বলুন ↗",

      "about.title1": "আইডিয়াকে নিয়ে আসি",
      "about.title2": "বাস্তবতায়।",
      "about.subtitle": "আমরা আধুনিক ডিজিটাল সমাধান তৈরি করি যা আইডিয়াকে অর্থবহ অভিজ্ঞতায় রূপ দেয়।",
      "about.desc": "কাস্টম টুল থেকে Progressive Web App ও ম্যানেজমেন্ট সিস্টেম—আপনার চাহিদা অনুযায়ী ব্যবহারযোগ্য ও নির্ভরযোগ্য ডিজিটাল প্রোডাক্ট তৈরি করি।",
      "about.f1.title": "আধুনিক ডেভেলপমেন্ট",
      "about.f1.desc": "আধুনিক ওয়েব প্রযুক্তি ও বাস্তবসম্মত সমাধান।",
      "about.f2.title": "রেসপন্সিভ ডিজাইন",
      "about.f2.desc": "মোবাইল, ট্যাবলেট ও ডেস্কটপের জন্য অভিজ্ঞতা।",
      "about.f3.title": "পারফরম্যান্স ফোকাস",
      "about.f3.desc": "হালকা ও কার্যকর অ্যাপ্লিকেশন।",
      "about.f4.title": "ক্রিয়েটিভ চিন্তা",
      "about.f4.desc": "আইডিয়াকে কাজের ডিজিটাল প্রোডাক্টে রূপান্তর।",
      "about.mission.title": "🎯 আমাদের লক্ষ্য",
      "about.mission.desc": "সৃজনশীল ও বাস্তবসম্মত ডিজিটাল সমাধানের মাধ্যমে আধুনিক প্রযুক্তিকে সবার জন্য সহজলভ্য করা।",
      "about.vision.title": "👁️ আমাদের ভিশন",
      "about.vision.desc": "এমন কাজের ডিজিটাল অভিজ্ঞতা তৈরি করা যা দৈনন্দিন কাজকে সহজ করে।",

      "services.pill": "আমাদের সার্ভিস",
      "services.title": "পরিকল্পনা। ডিজাইন। নির্মাণ। উন্নতি।",
      "services.sub": "আধুনিক চাহিদার জন্য বাস্তবসম্মত ডিজিটাল সমাধান।",
      "services.s1.title": "বিজনেস ওয়েবসাইট",
      "services.s1.desc": "আধুনিক ওয়েবসাইট যা আপনার ব্র্যান্ড পরিচয় তৈরি করে ও অনলাইন উপস্থিতি শক্তিশালী করে।",
      "services.s2.title": "ই-কমার্স ওয়েবসাইট",
      "services.s2.desc": "প্রোডাক্ট ডিসপ্লে, ক্যাটাগরি ও সহজ অর্ডারিং সুবিধাসহ অনলাইন স্টোর।",
      "services.s3.title": "এডুকেশন ওয়েবসাইট",
      "services.s3.desc": "স্কুল, কোচিং সেন্টার ও শিক্ষা প্রতিষ্ঠানের জন্য ডিজিটাল প্ল্যাটফর্ম।",
      "services.s4.title": "ম্যানেজমেন্ট সিস্টেম",
      "services.s4.desc": "ব্যবসার ডেটা, রেকর্ড ও দৈনিক কাজ গোছানোর ওয়েব-ভিত্তিক সিস্টেম।",
      "services.s5.title": "কাস্টম ওয়েব অ্যাপ",
      "services.s5.desc": "আপনার নির্দিষ্ট চাহিদা অনুযায়ী তৈরি ওয়েব অ্যাপ্লিকেশন।",
      "services.s6.title": "ওয়েবসাইট মেইনটেন্যান্স",
      "services.s6.desc": "ওয়েবসাইট আপডেট, বাগ ফিক্স, উন্নতি ও প্রযুক্তিগত সহায়তা।",
      "services.cta.title": "মনে কোনো প্রজেক্ট আছে?",
      "services.cta.desc": "চলুন আপনার আইডিয়া নিয়ে কথা বলি এবং একসাথে অর্থবহ কিছু তৈরি করি।",
      "services.cta.btn": "প্রজেক্ট শুরু করুন",

      "portfolio.pill": "সাম্প্রতিক প্রজেক্ট",
      "portfolio.title": "আইডিয়া থেকে বাস্তবতা।",
      "portfolio.sub": "সৃজনশীলতা ও আধুনিক প্রযুক্তি দিয়ে তৈরি কিছু ডিজিটাল প্রজেক্ট দেখুন।",
      "portfolio.p1.title": "Business Khata Demo",
      "portfolio.p1.desc": "ব্যবসার দৈনন্দিন হিসাব, আয়-ব্যয় ও রেকর্ড ব্যবস্থাপনার জন্য একটি ডেমো ওয়েব অ্যাপ।",
      "portfolio.p2.title": "Global Translator Pro MAX",
      "portfolio.p2.desc": "বহুভাষিক অনুবাদ প্রকল্প—সহজলভ্য ভাষা টুল ও সরল ব্যবহারকারী অভিজ্ঞতায় মনোযোগী।",
      "portfolio.p3.title": "SchoolHub",
      "portfolio.p3.desc": "স্কুল-সংশ্লিষ্ট তথ্য গোছানো ও ব্যবহারকারী-বান্ধব অভিজ্ঞতা দেওয়ার শিক্ষামূলক ওয়েব প্ল্যাটফর্ম।",
      "portfolio.p4.title": "MarketFlow",
      "portfolio.p4.desc": "পণ্য ব্রাউজ করা ও অফার খুঁজে পাওয়ার অভিজ্ঞতা সহজ করতে তৈরি একটি আধুনিক মার্কেটপ্লেস প্রজেক্ট।",
      "portfolio.p5.title": "DineFlow App",
      "portfolio.p5.desc": "রেস্টুরেন্ট ও খাবার-সংক্রান্ত অভিজ্ঞতাকে সহজ ও গোছানো করার উদ্দেশ্যে তৈরি একটি ডিজিটাল অ্যাপ প্রজেক্ট।",
      "portfolio.p6.title": "NYM Store",
      "portfolio.p6.desc": "ব্র্যান্ডেড অনলাইন শপিং অভিজ্ঞতায় পণ্য দেখার জন্য তৈরি একটি অনলাইন স্টোর প্রজেক্ট।",
      "portfolio.live": "লাইভ ডেমো",
      "portfolio.details": "বিস্তারিত দেখুন",
      "portfolio.filter.all": "সব প্রজেক্ট",
      "portfolio.filter.web": "ওয়েবসাইট",
      "portfolio.filter.app": "ওয়েব অ্যাপ",
      "portfolio.filter.store": "ই-কমার্স",
      "portfolio.modal.close": "বন্ধ করুন",


      "trust.pill": "কাজের স্বচ্ছতা",
      "trust.title": "প্রতিটি ধাপে পরিষ্কার ধারণা।",
      "trust.sub": "ভরসা তৈরি হয় স্পষ্ট যোগাযোগ, সম্মত পরিকল্পনা এবং কাজের প্রমাণ থেকে।",
      "trust.s1.title": "শুরুতেই লিখিত পরিধি",
      "trust.s1.desc": "কাজ শুরুর আগে ফিচার, ডেলিভারেবল, সময় ও খরচ নিয়ে একমত হওয়া হবে।",
      "trust.s2.title": "ধাপে ধাপে অনুমোদন",
      "trust.s2.desc": "গুরুত্বপূর্ণ পর্যায়ে আপনার মতামত ও অনুমোদন নিয়ে পরের ধাপে এগোনো হবে।",
      "trust.s3.title": "দৃশ্যমান অগ্রগতি",
      "trust.s3.desc": "প্রজেক্টের অগ্রগতি, পরিবর্তন এবং প্রয়োজনীয় সিদ্ধান্ত আপনাকে জানানো হবে।",
      "trust.s4.title": "পরীক্ষা ও হস্তান্তর",
      "trust.s4.desc": "চুক্তিতে থাকা কাজ পরীক্ষা করে প্রয়োজনীয় অ্যাক্সেস ও ব্যবহার নির্দেশনা বুঝিয়ে দেওয়া হবে।",
      "trust.note": "অতিরিক্ত ফিচার, তৃতীয় পক্ষের সার্ভিস বা চলমান মেইনটেন্যান্সের শর্ত আলাদাভাবে আলোচনা করে নিশ্চিত করা হবে.",

      "process.pill": "আমরা যেভাবে কাজ করি",
      "process.title": "আইডিয়া থেকে লঞ্চ।",
      "process.sub": "আপনার আইডিয়াকে বাস্তবসম্মত ডিজিটাল সমাধানে রূপ দিতে আমরা একটি সহজ প্রক্রিয়া অনুসরণ করি।",
      "process.s1.title": "আইডিয়া",
      "process.s1.desc": "আপনার লক্ষ্য ও চাহিদা বোঝা।",
      "process.s2.title": "ডিজাইন",
      "process.s2.desc": "স্ট্রাকচার, UI ও ইউজার এক্সপেরিয়েন্স পরিকল্পনা।",
      "process.s3.title": "ডেভেলপমেন্ট",
      "process.s3.desc": "আধুনিক ওয়েব প্রযুক্তি দিয়ে সমাধান নির্মাণ।",
      "process.s4.title": "টেস্টিং",
      "process.s4.desc": "পারফরম্যান্স, রেসপন্সিভনেস ও বাগ পরীক্ষা।",
      "process.s5.title": "ডেলিভারি",
      "process.s5.desc": "চূড়ান্ত প্রোডাক্ট লঞ্চ ও সাপোর্ট প্রদান।",

      "contact.pill": "যোগাযোগ — আপনার প্রজেক্ট নিয়ে কথা বলি",
      "contact.title": "চলুন যুক্ত হই",
      "contact.sub": "প্রশ্ন আছে বা প্রজেক্ট নিয়ে আলোচনা করতে চান? নিচের চ্যানেলগুলোর মাধ্যমে যোগাযোগ করুন।",
      "contact.info.title": "আপনার প্রজেক্ট নিয়ে কথা বলি।",
      "contact.info.desc": "কথোপকথন শুরু করতে আপনার পছন্দের মাধ্যম বেছে নিন।",
      "contact.email": "ইমেইল",
      "contact.whatsapp": "হোয়াটসঅ্যাপ",
      "contact.whatsapp.value": "কথোপকথন শুরু করুন",

      "form.title": "প্রজেক্ট ইনকুইরি",
      "form.sub": "ফর্ম পূরণ করুন, যত দ্রুত সম্ভব উত্তর দেওয়ার চেষ্টা করব।",
      "form.name": "পুরো নাম",
      "form.email": "ইমেইল ঠিকানা",
      "form.phone": "ফোন / হোয়াটসঅ্যাপ (ঐচ্ছিক)",
      "form.service": "প্রয়োজনীয় সার্ভিস",
      "form.service.choose": "সার্ভিস বেছে নিন",
      "form.package": "নির্বাচিত প্যাকেজ",
      "form.package.choose": "প্যাকেজ বেছে নিন (ঐচ্ছিক)",
      "form.package.starter": "স্টার্টার ওয়েবসাইট",
      "form.package.business": "বিজনেস ওয়েবসাইট",
      "form.package.system": "ওয়েব অ্যাপ / সিস্টেম",
      "form.package.help": "প্যাকেজ বেছে নিলে সংশ্লিষ্ট সার্ভিস স্বয়ংক্রিয়ভাবে নির্বাচন হবে। চাইলে পরিবর্তন করতে পারবেন।",
      "form.message": "প্রজেক্টের বিবরণ",
      "form.submit": "মেসেজ পাঠান",
      "form.note": "সাবমিট করার মাধ্যমে আপনি আমাদের শর্তাবলী ও প্রাইভেসি পলিসিতে সম্মত হচ্ছেন।",

      "footer.tag1": "আমরা ডিজিটাল অভিজ্ঞতা তৈরি করি।",
      "footer.tag2": "আইডিয়াকে শক্তিশালী ডিজিটাল সমাধানে রূপান্তর।",
      "footer.quick": "কুইক লিংক",
      "footer.services": "সার্ভিস",
      "footer.contact": "যোগাযোগ",
      "footer.copy": "© 2026 NYM TECH. All Rights Reserved.",
      "footer.credit": "ভালোবাসা ও দক্ষতা দিয়ে তৈরি।"
    },
    en: {
      "splash.tagline": "Building Digital Experiences...",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.portfolio": "Portfolio",
      "nav.pricing": "Packages",
      "pricing.pill": "Flexible Packages",
      "pricing.title": "The Right Solution for Your Goals.",
      "pricing.sub": "Every project is different. Choose a starting point and get a clear, custom quote.",
      "pricing.p1.kicker": "FOR A STRONG START",
      "pricing.p1.title": "Starter Website",
      "pricing.p1.desc": "A clean online presence for a personal brand or small business.",
      "pricing.p1.f1": "Responsive modern design",
      "pricing.p1.f2": "Essential pages and sections",
      "pricing.p1.f3": "Contact and social links",
      "pricing.p1.f4": "Basic SEO setup",
      "pricing.p2.kicker": "FOR GROWING BUSINESSES",
      "pricing.p2.title": "Business Website",
      "pricing.p2.desc": "A polished website to showcase your services, projects and brand.",
      "pricing.p2.f1": "Custom multi-section layout",
      "pricing.p2.f2": "Portfolio or product showcase",
      "pricing.p2.f3": "Inquiry and contact flow",
      "pricing.p2.f4": "Performance and SEO review",
      "pricing.p3.kicker": "FOR CUSTOM REQUIREMENTS",
      "pricing.p3.title": "Web App / System",
      "pricing.p3.desc": "A tailored application built around your workflow and requirements.",
      "pricing.p3.f1": "Custom features and interface",
      "pricing.p3.f2": "Data and workflow planning",
      "pricing.p3.f3": "Optional database integration",
      "pricing.p3.f4": "Testing and handover",
      "pricing.cta": "Request a Quote",
      "pricing.popular": "POPULAR CHOICE",
      "pricing.note": "Final scope, timeline and pricing are confirmed after discussing your project.",
      "nav.process": "Process",
      "nav.contact": "Contact",
      "nav.order": "Order Now",
      "hero.order": "Start Order",
      "nav.cta": "Let's Talk",

      "home.discover.pill": "Explore NYM TECH",
      "home.discover.title": "Everything you need, one click away.",
      "home.discover.sub": "New here? Choose a page below to learn about our work, services and process.",
      "home.discover.about": "Get to know us",
      "home.card.about": "Who we are and what drives us",
      "home.card.services": "Explore what we can build",
      "home.card.portfolio": "See selected digital projects",
      "home.card.pricing": "Find a starting package",
      "home.card.process": "Understand how we work",
      "home.card.contact": "Start a conversation",
      "home.services.pill": "What we do",
      "home.services.title": "Digital solutions built around your needs.",
      "home.services.sub": "From a strong online presence to custom web systems, explore practical ways we can help.",
      "home.services.s1": "A professional online home for your brand, products and services.",
      "home.services.s2": "Showcase products and make it easier for customers to place orders.",
      "home.services.s3": "Purpose-built tools and systems designed for your workflow.",
      "home.learn": "Explore service →",
      "home.services.all": "View all services",
      "home.projects.pill": "Selected work",
      "home.projects.title": "Ideas turned into useful products.",
      "home.projects.sub": "A few projects that reflect our focus on practical digital experiences.",
      "home.projects.all": "View portfolio",
      "home.project.open": "View project details ↗",
      "home.process.pill": "A clear process",
      "home.process.title": "From first conversation to final launch.",
      "home.process.sub": "You stay informed at every stage. We plan, build, test and hand over with clarity.",
      "home.process.cta": "See our process",
      "home.cta.pill": "Have an idea?",
      "home.cta.title": "Let's build something meaningful.",
      "home.cta.sub": "Tell us what you have in mind. We'll help you find the right digital direction.",
      "home.cta.button": "Start a conversation →",
      "explorer.pill": "Explore more",
      "explorer.title": "Where would you like to go next?",
      "explorer.sub": "All pages are available here—choose the information you need.",
      "explorer.home": "Back to homepage",


      "hero.tag": "DIGITAL SOLUTIONS FOR GROWING BUSINESSES",
      "hero.title1": "We Build Digital Solutions for",
      "hero.title2": "Growing Businesses",
      "hero.title3": "That Need to Move Forward",
      "hero.im": "NYM TECH —",
      "hero.desc": "We build business websites, e-commerce experiences and custom web applications that help teams serve customers, manage work and grow online.",
      "hero.cta1": "Contact Us",
      "hero.cta2": "View Portfolio",
      "hero.cta3": "Explore Pages ↓",

      "about.pill": "About NYM TECH",
      "about.model.pill": "Independent & founder-led",
      "about.model.title": "Direct collaboration. Clear ownership.",
      "about.model.desc": "NYM TECH is currently led by its founder, keeping communication direct and responsibility clear. Each project is planned around an agreed scope and realistic capacity. As the studio grows, specialist roles can be added when needed—with any change in project collaboration communicated clearly.",
      "about.model.point1": "✓ One direct point of contact",
      "about.model.point2": "✓ Clear scope and expectations",
      "about.model.point3": "✓ Progress updates and handover",
      "about.model.cta": "Discuss your project ↗",

      "about.title1": "Bringing ideas to",
      "about.title2": "reality.",
      "about.subtitle": "We create modern digital solutions that help ideas grow into meaningful experiences.",
      "about.desc": "From custom tools to Progressive Web Apps and management systems, we turn your requirements into practical, reliable, and user-friendly digital products.",
      "about.f1.title": "Modern Development",
      "about.f1.desc": "Modern web technologies and practical solutions.",
      "about.f2.title": "Responsive Design",
      "about.f2.desc": "Experiences for mobile, tablet and desktop.",
      "about.f3.title": "Performance Focus",
      "about.f3.desc": "Lightweight and efficient applications.",
      "about.f4.title": "Creative Thinking",
      "about.f4.desc": "Turning ideas into useful digital products.",
      "about.mission.title": "🎯 Our Mission",
      "about.mission.desc": "Making modern technology accessible through creative and practical digital solutions.",
      "about.vision.title": "👁️ Our Vision",
      "about.vision.desc": "Building useful digital experiences that make everyday tasks easier.",

      "services.pill": "Our Services",
      "services.title": "Strategy. Design. Build. Scale.",
      "services.sub": "Practical digital solutions built for modern needs.",
      "services.s1.title": "Business Website",
      "services.s1.desc": "Modern websites that build your brand identity and strengthen your online presence.",
      "services.s2.title": "E-commerce Website",
      "services.s2.desc": "Online stores with product displays, categories and convenient ordering features.",
      "services.s3.title": "Education Website",
      "services.s3.desc": "Digital platforms for schools, coaching centres and educational institutions.",
      "services.s4.title": "Management System",
      "services.s4.desc": "Web-based systems to organize business data, records and daily operations.",
      "services.s5.title": "Custom Web App",
      "services.s5.desc": "Tailored web applications built around your specific requirements.",
      "services.s6.title": "Website Maintenance",
      "services.s6.desc": "Website updates, bug fixes, improvements and technical assistance.",
      "services.cta.title": "Have a Project in Mind?",
      "services.cta.desc": "Let's discuss your idea and build something meaningful together.",
      "services.cta.btn": "Start a Project",

      "portfolio.pill": "Our Recent Projects",
      "portfolio.title": "Ideas Into Reality.",
      "portfolio.sub": "Explore some of the digital projects we've built with creativity and modern technology.",
      "portfolio.p1.title": "Business Khata Demo",
      "portfolio.p1.desc": "A demo web app for managing daily business accounts, income, expenses and records.",
      "portfolio.p2.title": "Global Translator Pro MAX",
      "portfolio.p2.desc": "A multilingual translation project focused on accessible language tools and a simple user experience.",
      "portfolio.p3.title": "SchoolHub",
      "portfolio.p3.desc": "An educational web platform designed to organize school-related information and provide a user-friendly experience.",
      "portfolio.p4.title": "MarketFlow",
      "portfolio.p4.desc": "A modern marketplace project designed to make browsing products and discovering offers simple and convenient.",
      "portfolio.p5.title": "DineFlow App",
      "portfolio.p5.desc": "A restaurant-focused digital app concept created to offer a smooth and organized dining experience.",
      "portfolio.p6.title": "NYM Store",
      "portfolio.p6.desc": "An online store project showcasing a branded shopping experience for browsing products.",
      "portfolio.live": "Live Demo",
      "portfolio.details": "View details",
      "portfolio.filter.all": "All projects",
      "portfolio.filter.web": "Websites",
      "portfolio.filter.app": "Web apps",
      "portfolio.filter.store": "E-commerce",
      "portfolio.modal.close": "Close",


      "trust.pill": "Project Clarity",
      "trust.title": "Clarity at every stage.",
      "trust.sub": "Trust is built through clear communication, agreed plans and visible work.",
      "trust.s1.title": "Written scope first",
      "trust.s1.desc": "Features, deliverables, timeline and cost are agreed before work begins.",
      "trust.s2.title": "Milestone approvals",
      "trust.s2.desc": "Your feedback and approval are collected at key stages before moving forward.",
      "trust.s3.title": "Visible progress",
      "trust.s3.desc": "You are kept informed about progress, changes and decisions that need your input.",
      "trust.s4.title": "QA and handover",
      "trust.s4.desc": "Included work is checked, then relevant access and usage guidance are handed over.",
      "trust.note": "Additional features, third-party services and ongoing maintenance are discussed and confirmed separately.",

      "process.pill": "How We Work",
      "process.title": "From Idea to Launch.",
      "process.sub": "We follow a simple process to turn your ideas into practical digital solutions.",
      "process.s1.title": "Idea",
      "process.s1.desc": "Understanding your goals and requirements.",
      "process.s2.title": "Design",
      "process.s2.desc": "Planning the structure, UI and user experience.",
      "process.s3.title": "Development",
      "process.s3.desc": "Building the solution with modern web technologies.",
      "process.s4.title": "Testing",
      "process.s4.desc": "Checking performance, responsiveness and fixing bugs.",
      "process.s5.title": "Delivery",
      "process.s5.desc": "Launching the final product and providing support.",

      "contact.pill": "Contact — Let's Talk About Your Project",
      "contact.title": "Let's Connect",
      "contact.sub": "Have questions or want to discuss a project? Reach out through the channels below.",
      "contact.info.title": "Let's Talk About Your Project.",
      "contact.info.desc": "Choose your preferred channel to start a conversation.",
      "contact.email": "Email",
      "contact.whatsapp": "WhatsApp",
      "contact.whatsapp.value": "Start a conversation",

      "form.title": "Project Inquiry",
      "form.sub": "Fill out the form and we'll get back to you as soon as possible.",
      "form.name": "Full Name",
      "form.email": "Email Address",
      "form.phone": "Phone / WhatsApp (optional)",
      "form.service": "Service Needed",
      "form.service.choose": "Choose a service",
      "form.package": "Selected Package",
      "form.package.choose": "Choose a package (optional)",
      "form.package.starter": "Starter Website",
      "form.package.business": "Business Website",
      "form.package.system": "Web App / System",
      "form.package.help": "Choosing a package will automatically suggest the related service. You can change it anytime.",
      "form.message": "Project Details",
      "form.submit": "Send Message",
      "form.note": "By submitting, you agree to our Terms of Use & Privacy Policy.",

      "footer.tag1": "We Build Digital Experiences.",
      "footer.tag2": "Turning Ideas Into Powerful Digital Solutions.",
      "footer.quick": "Quick Links",
      "footer.services": "Services",
      "footer.contact": "Contact",
      "footer.copy": "© 2026 NYM TECH. All Rights Reserved.",
      "footer.credit": "Designed & Developed with Passion."
    }
  };

  let currentLang = (localStorage.getItem("nym_lang") || "bn");
  if (!translations[currentLang]) currentLang = "bn";

  function applyLanguage(lang) {
    currentLang = lang;
    try { localStorage.setItem("nym_lang", lang); } catch (e) {}
    document.documentElement.setAttribute("lang", lang);

    const dict = translations[lang] || translations.bn;
    $$("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    // Keep the copyright year current in both languages.
    const year = new Date().getFullYear();
    const localizedYear = lang === "bn"
      ? new Intl.NumberFormat("bn-BD", { useGrouping: false }).format(year)
      : String(year);
    $$('[data-i18n="footer.copy"]').forEach(el => {
      el.textContent = lang === "bn"
        ? `© ${localizedYear} NYM TECH। সর্বস্বত্ব সংরক্ষিত।`
        : `© ${localizedYear} NYM TECH. All Rights Reserved.`;
    });

    // Keep language and theme controls localized too.
    const langToggle = $("langToggle");
    if (langToggle) langToggle.textContent = lang === "bn" ? "EN" : "BN";
    if (mobileLangToggle) mobileLangToggle.textContent = lang === "bn" ? "🌐 English" : "🌐 বাংলা";
    const activeTheme = document.documentElement.getAttribute("data-theme") || "light";
    if (mobileThemeToggle) mobileThemeToggle.textContent = activeTheme === "dark"
      ? (lang === "bn" ? "☀️ লাইট" : "☀️ Light")
      : (lang === "bn" ? "🌙 ডার্ক" : "🌙 Dark");

    // Update typing words
    typingWords = lang === "bn"
      ? ["আধুনিক ওয়েবসাইট", "কাস্টম ওয়েব অ্যাপ", "ডিজিটাল সিস্টেম", "PWA সমাধান"]
      : ["Modern Websites", "Custom Web Apps", "Digital Systems", "PWA Solutions"];
    resetTyping();
  }

  const langToggle = $("langToggle");
  const mobileLangToggle = $("mobileLangToggle");
  langToggle?.addEventListener("click", () => applyLanguage(currentLang === "bn" ? "en" : "bn"));
  mobileLangToggle?.addEventListener("click", () => applyLanguage(currentLang === "bn" ? "en" : "bn"));

  // =========================================================
  //  3. MOBILE FULL-SCREEN MENU
  // =========================================================
  const mobileMenu = $("mobileMenu");
  const menuToggle = $("menuToggle");
  const menuClose = $("menuClose");

  function openMenu() {
    mobileMenu.classList.add("open");
    mobileMenu.setAttribute("aria-hidden", "false");
    menuToggle?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  menuToggle?.addEventListener("click", openMenu);
  menuClose?.addEventListener("click", closeMenu);
  $$(".mobile-menu-links a, .mobile-menu-footer a").forEach(a => {
    a.addEventListener("click", () => setTimeout(closeMenu, 150));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("open")) closeMenu();
  });

  // =========================================================
  //  4. TYPING EFFECT
  // =========================================================
  const typedEl = $("typedText");
  let typingWords = currentLang === "bn"
    ? ["আধুনিক ওয়েবসাইট", "কাস্টম ওয়েব অ্যাপ", "ডিজিটাল সিস্টেম", "PWA সমাধান"]
    : ["Modern Websites", "Custom Web Apps", "Digital Systems", "PWA Solutions"];
  let typingIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingTimer = null;

  function typeLoop() {
    if (!typedEl) return;
    const word = typingWords[typingIndex % typingWords.length];

    if (!isDeleting) {
      charIndex++;
      typedEl.textContent = word.slice(0, charIndex);
      if (charIndex >= word.length) {
        isDeleting = true;
        typingTimer = setTimeout(typeLoop, 1800);
        return;
      }
      typingTimer = setTimeout(typeLoop, 75);
    } else {
      charIndex--;
      typedEl.textContent = word.slice(0, charIndex);
      if (charIndex <= 0) {
        isDeleting = false;
        typingIndex++;
        typingTimer = setTimeout(typeLoop, 300);
        return;
      }
      typingTimer = setTimeout(typeLoop, 40);
    }
  }
  function resetTyping() {
    clearTimeout(typingTimer);
    charIndex = 0;
    isDeleting = false;
    if (typedEl) typedEl.textContent = "";
    typingTimer = setTimeout(typeLoop, 500);
  }

  // =========================================================
  //  5. SPLASH SCREEN (Session-based, max 1.5s)
  // =========================================================
  const splashScreen = $("splashScreen");
  function closeSplash() {
    if (!splashScreen) {
      document.documentElement.classList.remove("splash-active");
      document.body.style.overflow = "";
      return;
    }
    if (splashScreen.dataset.closing === "1") return;
    splashScreen.dataset.closing = "1";
    splashScreen.classList.add("splash-hide");
    document.body.style.overflow = "";
    // Keep the splash visible during its fade animation, then remove it completely.
    window.setTimeout(() => {
      document.documentElement.classList.remove("splash-active");
      splashScreen.remove();
    }, 500);
  }

  (function initSplash() {
    let alreadyShown = false;
    try { alreadyShown = sessionStorage.getItem("nym_splash_shown") === "1"; } catch (e) {}

    if (alreadyShown || !splashScreen) {
      if (splashScreen) splashScreen.remove();
      return;
    }

    document.documentElement.classList.add("splash-active");
    document.body.style.overflow = "hidden";

    const start = Date.now();
    const minDuration = 1100; // ১.১ সেকেন্ড
    const maxDuration = 1600; // ১.৬ সেকেন্ড

    function finish() {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, minDuration - elapsed);
      setTimeout(() => {
        closeSplash();
        try { sessionStorage.setItem("nym_splash_shown", "1"); } catch (e) {}
      }, remaining);
    }

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    // Fallback max time
    setTimeout(() => {
      closeSplash();
      try { sessionStorage.setItem("nym_splash_shown", "1"); } catch (e) {}
    }, maxDuration + 200);
  })();

  // =========================================================
  //  6. HERO PARTICLES
  // =========================================================
  function initHeroParticles() {
    const container = $("heroParticles");
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = window.innerWidth < 640 ? 16 : 28;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "particle";
      const size = (Math.random() * 4 + 1.5).toFixed(1);
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${(Math.random() * 100).toFixed(1)}%`;
      p.style.bottom = `${(Math.random() * 30).toFixed(1)}%`;
      const duration = (Math.random() * 6 + 5).toFixed(1);
      const delay = (Math.random() * -10).toFixed(1);
      p.style.animationDuration = `${duration}s`;
      p.style.animationDelay = `${delay}s`;
      const colors = ["#00E5FF", "#6366F1", "#A78BFA"];
      const c = colors[Math.floor(Math.random() * colors.length)];
      p.style.background = c;
      p.style.boxShadow = `0 0 ${Number(size) * 2.5}px ${c}`;
      container.appendChild(p);
    }
  }

  // =========================================================
  //  7. SCROLL REVEAL + SCROLL-TO-TOP
  // =========================================================
  const scrollTopBtn = $("scrollTop");
  window.addEventListener("scroll", () => {
    if (!scrollTopBtn) return;
    if (window.scrollY > 400) scrollTopBtn.classList.add("show");
    else scrollTopBtn.classList.remove("show");
  }, { passive: true });
  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function initScrollReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(el => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
  }

  // =========================================================
  //  8. FLOATING WHATSAPP + CHANNEL LINKS
  // =========================================================
  const defaultWaMsg = "আসসালামু আলাইকুম! আমি NYM TECH-এর সার্ভিস সম্পর্কে জানতে চাই।";
  const waChannelUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(defaultWaMsg)}`;

  // Add one consistent floating WhatsApp action on every app page.
  if (!$("whatsappFloat")) {
    const waFloat = document.createElement("a");
    waFloat.id = "whatsappFloat";
    waFloat.className = "whatsapp-float";
    waFloat.href = waChannelUrl;
    waFloat.target = "_blank";
    waFloat.rel = "noopener noreferrer";
    waFloat.setAttribute("aria-label", "Chat with NYM TECH on WhatsApp");
    waFloat.setAttribute("title", "Chat with NYM TECH");
    waFloat.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16.02 3.2A12.7 12.7 0 0 0 5.1 22.36L3.4 28.6l6.4-1.68A12.7 12.7 0 1 0 16.02 3.2Zm0 23.1c-1.9 0-3.77-.5-5.4-1.46l-.39-.23-3.8 1 1.02-3.7-.25-.4a10.53 10.53 0 1 1 8.82 4.79Zm5.78-7.9c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.52-.16-.74.16-.22.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.59-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.71s1.17 3.14 1.33 3.36c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.55 1.86.7.78.25 1.49.22 2.05.13.63-.1 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.14-.3-.22-.62-.38Z"/></svg><span class="whatsapp-float-label">Chat with us</span>`;
    document.body.appendChild(waFloat);
  }

  const whatsappChannel = $("whatsappChannel");
  const whatsappFooter = $("whatsappFooter");
  [whatsappChannel, whatsappFooter].forEach(a => {
    if (!a) return;
    a.href = waChannelUrl;
  });

  // =========================================================
  //  9. FIREBASE INIT + FIRESTORE INQUIRY
  // =========================================================
  let db = null;
  let firebaseReady = false;

  // Firestore collection name
  const INQUIRIES_COLLECTION = "inquiries";

  async function initFirebase() {
    try {
      const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
      const { getFirestore } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");

      if (!firebaseConfig || !firebaseConfig.apiKey || firebaseConfig.apiKey.startsWith("YOUR_")) {
        console.warn("Firebase config is not set. The inquiry form will open WhatsApp only.");
        return;
      }

      const app = initializeApp(firebaseConfig);
      db = getFirestore(app);
      firebaseReady = true;
    } catch (err) {
      console.warn("Firebase init failed:", err);
    }
  }

  async function saveInquiryToFirestore(data) {
    if (!firebaseReady || !db) throw new Error("Firebase not ready");
    const { collection, addDoc, serverTimestamp } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");
    const ref = collection(db, INQUIRIES_COLLECTION);
    await addDoc(ref, {
      name: data.name,
      email: data.email,
      phone: data.phone || "",
      package: data.package || "",
      service: data.service,
      message: data.message,
      budget: data.budget || "",
      timeline: data.timeline || "",
      status: "new",
      source: "portfolio-website",
      createdAt: serverTimestamp()
    });
  }

  // =========================================================
  //  10. INQUIRY FORM LOGIC
  // =========================================================
  const inquiryForm = $("inquiryForm");
  const submitBtn = $("submitBtn");
  const formLoadedAt = $("formLoadedAt");
  const packageSelect = $("package");
  const serviceSelect = $("service");

  // Package -> recommended service mapping. Visitors can still change the service.
  const packageServiceMap = {
    starter: "Business Website",
    business: "Business Website",
    system: "Custom Web App"
  };
  const packageLabels = {
    starter: "Starter Website",
    business: "Business Website",
    system: "Web App / System"
  };

  function applySelectedPackage(packageId) {
    if (!packageSelect || !serviceSelect) return;
    const selectedPackage = packageServiceMap[packageId] ? packageId : "";
    packageSelect.value = selectedPackage;
    if (selectedPackage) serviceSelect.value = packageServiceMap[selectedPackage];
  }

  // Read package selection passed from the Pricing page URL.
  if (packageSelect && serviceSelect) {
    const requestedPackage = new URLSearchParams(window.location.search).get("package");
    if (requestedPackage) applySelectedPackage(requestedPackage);

    packageSelect.addEventListener("change", () => {
      const mappedService = packageServiceMap[packageSelect.value];
      if (mappedService) serviceSelect.value = mappedService;
    });
  }

  if (formLoadedAt) formLoadedAt.value = Date.now().toString();

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function buildWaMessage(d) {
    return `নতুন প্রজেক্ট ইনকুইরি 📩\n━━━━━━━━━━━━━━━\n👤 নাম: ${d.name}\n📧 ইমেইল: ${d.email}\n📞 ফোন: ${d.phone || "দেওয়া হয়নি"}\n📦 প্যাকেজ: ${d.package || "নির্বাচন করা হয়নি"}\n🛠️ সার্ভিস: ${d.service}\n💰 বাজেট: ${d.budget || "নির্ধারিত নয়"}\n🗓️ সময়সীমা: ${d.timeline || "নির্ধারিত নয়"}\n📝 বার্তা: ${d.message}\n━━━━━━━━━━━━━━━\nNYM TECH-এর ওয়েবসাইট থেকে পাঠানো হয়েছে।`;
  }

  inquiryForm?.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Honeypot check
    const honeypot = $("website");
    if (honeypot && honeypot.value.trim() !== "") {
      return;
    }

    // Time check (form must be open at least 2.5s)
    const loadedAt = Number(formLoadedAt?.value || 0);
    if (loadedAt && Date.now() - loadedAt < 2500) {
      toast(currentLang === "bn" ? "⚠️ অনুগ্রহ করে একটু অপেক্ষা করে জমা দিন।" : "⚠️ Please wait a moment before submitting.");
      return;
    }

    const name = ($("name")?.value || "").trim();
    const email = ($("email")?.value || "").trim();
    const phone = ($("phone")?.value || "").trim();
    const service = ($("service")?.value || "").trim();
    const selectedPackageId = (packageSelect?.value || "").trim();
    const selectedPackage = packageLabels[selectedPackageId] || "";
    const message = ($("message")?.value || "").trim();
    const budget = ($("budget")?.value || "").trim();
    const timeline = ($("timeline")?.value || "").trim();

    // Validation
    if (name.length < 2) {
      return toast(currentLang === "bn" ? "নাম কমপক্ষে ২ অক্ষরের হতে হবে।" : "Name must be at least 2 characters.");
    }
    if (!isValidEmail(email)) {
      return toast(currentLang === "bn" ? "সঠিক ইমেইল দিন।" : "Please enter a valid email.");
    }
    if (!service) {
      return toast(currentLang === "bn" ? "একটি সার্ভিস নির্বাচন করুন।" : "Please choose a service.");
    }
    if (message.length < 10) {
      return toast(currentLang === "bn" ? "বার্তা কমপক্ষে ১০ অক্ষরের হতে হবে।" : "Message must be at least 10 characters.");
    }

    const payload = { name, email, phone, package: selectedPackage, service, budget, timeline, message };

    // Button loading state
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.dataset.oldText = submitBtn.textContent;
      submitBtn.textContent = currentLang === "bn" ? "পাঠানো হচ্ছে..." : "Sending...";
    }

    let saved = false;

    try {
      await saveInquiryToFirestore(payload);
      saved = true;
    } catch (err) {
      console.warn("Firestore save failed:", err);
    }

    // Success toast
    if (saved) {
      toast(currentLang === "bn" ? "✅ ইনকোয়ারি ডেটাবেসে সেভ হয়েছে। WhatsApp-এও পাঠাতে পারেন।" : "✅ Inquiry saved to the database. You can also send it via WhatsApp.");
    } else {
      toast(currentLang === "bn" ? "⚠️ ডেটাবেসে সেভ হয়নি — WhatsApp-এ পাঠানোর জন্য খুলছি।" : "⚠️ Database save failed — opening WhatsApp to send your inquiry.");
    }

    // Reset form
    inquiryForm.reset();
    if (formLoadedAt) formLoadedAt.value = Date.now().toString();

    // Restore button
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = submitBtn.dataset.oldText || (currentLang === "bn" ? "মেসেজ পাঠান" : "Send Message");
    }

    // Open WhatsApp with prefilled message
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWaMessage(payload))}`;
    setTimeout(() => window.open(waUrl, "_blank"), 700);
  });

  // =========================================================
  //  11. SERVICE WORKER (PWA)
  // =========================================================
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
    });
  }

  // =========================================================
  //  12. INIT EVERYTHING
  // =========================================================
  (function initApp() {
    applyLanguage(currentLang);
    initHeroParticles();
    initScrollReveal();
    if (inquiryForm) initFirebase();
    resetTyping();

    applyTheme(document.documentElement.getAttribute("data-theme") || "light");
  })();

  // Handle same-page hash navigation for smooth scroll
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        closeMenu();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });


  // =========================================================
  //  13. PORTFOLIO FILTERS & SAME-PAGE PROJECT DETAILS
  // =========================================================
  const portfolioCards = [...document.querySelectorAll(".project-card[data-category]")];
  const portfolioFilters = [...document.querySelectorAll(".portfolio-filter[data-filter]")];
  portfolioFilters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      portfolioFilters.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      portfolioCards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  const projectModal = $("projectModal");
  const modalTitle = $("projectModalTitle");
  const modalDescription = $("projectModalDescription");
  const modalTech = $("projectModalTech");
  const modalLive = $("projectModalLive");
  let lastProjectTrigger = null;
  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    lastProjectTrigger?.focus();
  }
  document.querySelectorAll("[data-project-details]").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".project-card");
      if (!card || !projectModal) return;
      lastProjectTrigger = button;
      modalTitle.textContent = card.querySelector("h3")?.textContent.trim() || "Project";
      modalDescription.textContent = card.querySelector(".project-body p")?.textContent.trim() || "";
      modalTech.replaceChildren();
      card.querySelectorAll(".tech-badge").forEach((badge) => {
        const item = document.createElement("span");
        item.className = "tech-badge"; item.textContent = badge.textContent; modalTech.append(item);
      });
      const live = card.querySelector(".project-cta[href]");
      if (live) modalLive.href = live.href;
      projectModal.classList.add("is-open");
      projectModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      projectModal.querySelector(".project-modal-close")?.focus();
    });
  });
  projectModal?.querySelectorAll("[data-modal-close]").forEach((el) => el.addEventListener("click", closeProjectModal));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && projectModal?.classList.contains("is-open")) closeProjectModal();
  });
