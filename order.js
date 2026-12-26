(() => {
  const WA_NUMBER = '8801806240910';
  const serviceData = {
    business: { name:'Business Website', icon:'<svg class="lucide" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/></svg>', desc:'ব্যবসা বা প্রতিষ্ঠানের পরিচিতিমূলক ওয়েবসাইট', types:['দোকান / পাইকারি ব্যবসা','পোল্ট্রি / ফার্ম','কোম্পানি / কর্পোরেট অফিস','ফ্রিল্যান্সার / ব্যক্তিগত ব্র্যান্ড','সেবা প্রদানকারী প্রতিষ্ঠান','অন্যান্য ব্যবসা'], packages:[['Starter','প্রাথমিক অনলাইন পরিচিতি'],['Professional','বিস্তারিত ও সমৃদ্ধ ওয়েবসাইট'],['Custom','নিজের প্রয়োজন অনুযায়ী']], features:['আধুনিক মোবাইল-ফ্রেন্ডলি ডিজাইন','হোম, আমাদের সম্পর্কে ও সার্ভিস পেজ','পণ্য / কাজ / পোর্টফোলিও প্রদর্শন','যোগাযোগ ও ইনকোয়ারি ফর্ম','WhatsApp যোগাযোগ বাটন','SEO-এর প্রাথমিক সেটআপ','নিজস্ব ডোমেইন সংযুক্তি','গ্যালারি / ছবি বিভাগ'], presets:[['আধুনিক মোবাইল-ফ্রেন্ডলি ডিজাইন','হোম, আমাদের সম্পর্কে ও সার্ভিস পেজ','যোগাযোগ ও ইনকোয়ারি ফর্ম'],['আধুনিক মোবাইল-ফ্রেন্ডলি ডিজাইন','হোম, আমাদের সম্পর্কে ও সার্ভিস পেজ','পণ্য / কাজ / পোর্টফোলিও প্রদর্শন','যোগাযোগ ও ইনকোয়ারি ফর্ম','WhatsApp যোগাযোগ বাটন','SEO-এর প্রাথমিক সেটআপ'],[]] },
    ecommerce: { name:'E-commerce Website', icon:'<svg class="lucide" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0"/></svg>', desc:'অনলাইনে পণ্য প্রদর্শন ও অর্ডার গ্রহণ', types:['পোশাক / ফ্যাশন','ইলেকট্রনিক্স','কসমেটিকস','খাদ্য / মুদি পণ্য','ফার্মেসি / মেডিকেল স্টোর','অন্যান্য পণ্য ব্যবসা'], packages:[['Starter','পণ্য প্রদর্শন ও অর্ডারের শুরু'],['Professional','সম্পূর্ণ অনলাইন শপের অভিজ্ঞতা'],['Custom','বিশেষ বিক্রয় প্রক্রিয়া']], features:['পণ্য ও ক্যাটাগরি প্রদর্শন','পণ্যের ছবি, দাম ও বিবরণ','কার্ট ও অর্ডার ব্যবস্থা','অ্যাডমিন প্যানেল থেকে পণ্য পরিচালনা','অর্ডার স্ট্যাটাস ব্যবস্থাপনা','স্টক / ইনভেন্টরি ব্যবস্থাপনা','ক্যাশ অন ডেলিভারি','bKash / Nagad পেমেন্ট ইন্টিগ্রেশন (প্রযোজ্য শর্তসাপেক্ষে)','ডেলিভারি চার্জ / এলাকা সেটিং','কুপন / ডিসকাউন্ট ব্যবস্থা'], presets:[['পণ্য ও ক্যাটাগরি প্রদর্শন','পণ্যের ছবি, দাম ও বিবরণ','অর্ডার স্ট্যাটাস ব্যবস্থাপনা'],['পণ্য ও ক্যাটাগরি প্রদর্শন','পণ্যের ছবি, দাম ও বিবরণ','কার্ট ও অর্ডার ব্যবস্থা','অ্যাডমিন প্যানেল থেকে পণ্য পরিচালনা','অর্ডার স্ট্যাটাস ব্যবস্থাপনা','ক্যাশ অন ডেলিভারি'],[]] },
    education: { name:'Education Website', icon:'<svg class="lucide" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>', desc:'স্কুল, কোচিং ও শিক্ষা প্রতিষ্ঠানের ওয়েবসাইট', types:['স্কুল','কলেজ','কোচিং সেন্টার','মাদ্রাসা','ট্রেনিং / শিক্ষা প্রতিষ্ঠান','অন্যান্য'], packages:[['Starter','প্রতিষ্ঠানের পরিচিতি'],['Professional','তথ্য ও যোগাযোগভিত্তিক পূর্ণ ওয়েবসাইট'],['Custom','বিশেষ শিক্ষা-সংক্রান্ত প্রয়োজন']], features:['প্রতিষ্ঠানের পরিচিতি ও ইতিহাস','ভর্তি / ভর্তি-সংক্রান্ত তথ্য','শিক্ষক ও কর্মীদের পরিচিতি','নোটিশ ও ইভেন্ট বিভাগ','ক্লাস / কোর্সের তথ্য','ফটো গ্যালারি','অনলাইন ইনকোয়ারি ফর্ম','WhatsApp যোগাযোগ','শিক্ষার্থী লগইন / পোর্টাল (কাস্টম কাজ)'], presets:[['প্রতিষ্ঠানের পরিচিতি ও ইতিহাস','ভর্তি / ভর্তি-সংক্রান্ত তথ্য','যোগাযোগ ও ইনকোয়ারি ফর্ম'],['প্রতিষ্ঠানের পরিচিতি ও ইতিহাস','ভর্তি / ভর্তি-সংক্রান্ত তথ্য','শিক্ষক ও কর্মীদের পরিচিতি','নোটিশ ও ইভেন্ট বিভাগ','ক্লাস / কোর্সের তথ্য','ফটো গ্যালারি','অনলাইন ইনকোয়ারি ফর্ম'],[]] },
    management: { name:'Management System', icon:'<svg class="lucide" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 3v18h18M8 17v-4M13 17V8M18 17v-6"/></svg>', desc:'দৈনন্দিন কাজ, হিসাব ও তথ্য ব্যবস্থাপনা', types:['পোল্ট্রি ফার্ম / ফিড ব্যবসা','মুদি / পাইকারি দোকান','ফার্মেসি / মেডিকেল স্টোর','ট্রেডিং / ডিস্ট্রিবিউশন','কোম্পানি / অফিস','অন্যান্য ব্যবসা'], packages:[['Starter','প্রয়োজনীয় রেকর্ড ও হিসাব'],['Professional','বিস্তারিত ব্যবস্থাপনা ও রিপোর্ট'],['Custom','নিজস্ব কাজের ধারা অনুযায়ী']], features:['ড্যাশবোর্ড ও সারসংক্ষেপ','দৈনিক বিক্রয় ও ক্রয় হিসাব','স্টক / পণ্য ব্যবস্থাপনা','কাস্টমার / সাপ্লায়ার বকেয়া খাতা','দৈনিক খরচের হিসাব','লাভ-ক্ষতির রিপোর্ট','একাধিক ব্যবহারকারী ও আলাদা অ্যাকাউন্ট','পার্টনার / শেয়ার হিসাব','PDF / Excel রিপোর্ট ও ব্যাকআপ','ডেটাবেস / ক্লাউড সিঙ্ক'], presets:[['ড্যাশবোর্ড ও সারসংক্ষেপ','দৈনিক বিক্রয় ও ক্রয় হিসাব','দৈনিক খরচের হিসাব'],['ড্যাশবোর্ড ও সারসংক্ষেপ','দৈনিক বিক্রয় ও ক্রয় হিসাব','স্টক / পণ্য ব্যবস্থাপনা','কাস্টমার / সাপ্লায়ার বকেয়া খাতা','দৈনিক খরচের হিসাব','লাভ-ক্ষতির রিপোর্ট','PDF / Excel রিপোর্ট ও ব্যাকআপ'],[]] },
    custom: { name:'Custom Web App', icon:'<svg class="lucide" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>', desc:'আপনার নির্দিষ্ট কাজের জন্য কাস্টম ওয়েব অ্যাপ', types:['ব্যবসা পরিচালনা','হিসাব / ফাইন্যান্স','শিক্ষা / প্রশিক্ষণ','সেবা / বুকিং','অফিস / টিম ব্যবস্থাপনা','অন্যান্য আইডিয়া'], packages:[['Starter','মূল কাজের কার্যকর সংস্করণ'],['Professional','বর্ধিত ফিচার ও ব্যবহারকারী'],['Custom','সম্পূর্ণ কাস্টম পরিকল্পনা']], features:['ইউজার লগইন ও অ্যাকাউন্ট','অ্যাডমিন ড্যাশবোর্ড','ডেটা সংরক্ষণ ও ব্যবস্থাপনা','একাধিক ব্যবহারকারীর ভূমিকা','সার্চ / ফিল্টার','রিপোর্ট ও ডেটা এক্সপোর্ট','নোটিফিকেশন','ডেটাবেস / ক্লাউড সিঙ্ক','API / থার্ড-পার্টি ইন্টিগ্রেশন'], presets:[['ইউজার লগইন ও অ্যাকাউন্ট','অ্যাডমিন ড্যাশবোর্ড','ডেটা সংরক্ষণ ও ব্যবস্থাপনা'],['ইউজার লগইন ও অ্যাকাউন্ট','অ্যাডমিন ড্যাশবোর্ড','ডেটা সংরক্ষণ ও ব্যবস্থাপনা','একাধিক ব্যবহারকারীর ভূমিকা','সার্চ / ফিল্টার','রিপোর্ট ও ডেটা এক্সপোর্ট'],[]] },
    maintenance: { name:'Website Maintenance', icon:'<svg class="lucide" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.5 2.5-3-3Z"/></svg>', desc:'বিদ্যমান ওয়েবসাইটের আপডেট ও রক্ষণাবেক্ষণ', types:['Business Website','E-commerce Website','Education Website','Web App / System','অন্যান্য'], packages:[['এককালীন কাজ','নির্দিষ্ট সমস্যা / আপডেট'],['মাসিক রক্ষণাবেক্ষণ','নিয়মিত দেখভাল'],['Custom','প্রয়োজন অনুযায়ী']], features:['ছোটখাটো বাগ ফিক্স','টেক্সট / ছবি / কনটেন্ট আপডেট','ডিজাইন ও লেআউট পরিবর্তন','ওয়েবসাইট স্পিড অপটিমাইজেশন','নিরাপত্তা ও ব্যাকআপ পর্যালোচনা','মোবাইল রেসপন্সিভ সমস্যা সমাধান','নিয়মিত আপডেট ও টেকনিক্যাল সহায়তা'], presets:[['ছোটখাটো বাগ ফিক্স','টেক্সট / ছবি / কনটেন্ট আপডেট'],['ছোটখাটো বাগ ফিক্স','টেক্সট / ছবি / কনটেন্ট আপডেট','ওয়েবসাইট স্পিড অপটিমাইজেশন','নিরাপত্তা ও ব্যাকআপ পর্যালোচনা','নিয়মিত আপডেট ও টেকনিক্যাল সহায়তা'],[]] }
  };
  // English text for the Bangla source strings. Stored values stay unchanged.
  const EN = {
 "আপনার আইডিয়া,": "Your idea,",
 "আমাদের ডিজিটাল সমাধান": "our digital solution",
 "আপনার প্রয়োজনীয় সার্ভিস বেছে নিন। আমরা আপনার নির্বাচনের ভিত্তিতে প্রয়োজনীয় প্রশ্ন ও অপশন দেখাব।": "Choose the services you need. We will show the relevant questions and options based on your choice.",
 "সহজ নির্বাচন": "Easy selection",
 "নিজের মতো কাস্টমাইজ": "Customise your way",
 "WhatsApp-এ অর্ডার": "Order on WhatsApp",
 "ধাপ ১ / ৪": "Step 1 of 4",
 "আপনার প্রয়োজনীয় সার্ভিস বেছে নিন": "Choose the services you need",
 "২৫%": "25%",
 "একাধিক সার্ভিসও নির্বাচন করতে পারবেন। যেগুলো নির্বাচন করবেন, শুধু সেগুলোর বিস্তারিত পরের ধাপে দেখানো হবে।": "You can select more than one service. Only the services you pick are detailed in the next step.",
 "ব্যবসা বা প্রতিষ্ঠানের পরিচিতিমূলক ওয়েবসাইট": "An introductory website for a business or organisation",
 "অনলাইনে পণ্য প্রদর্শন ও অর্ডার গ্রহণ": "Show products online and take orders",
 "স্কুল, কোচিং ও শিক্ষা প্রতিষ্ঠানের ওয়েবসাইট": "Websites for schools, coaching centres and institutions",
 "দৈনন্দিন কাজ, হিসাব ও তথ্য ব্যবস্থাপনা": "Manage daily work, accounts and information",
 "আপনার নির্দিষ্ট কাজের জন্য কাস্টম ওয়েব অ্যাপ": "A custom web app for your specific work",
 "বিদ্যমান ওয়েবসাইটের আপডেট ও রক্ষণাবেক্ষণ": "Updates and upkeep for an existing website",
 "প্রতিটি সার্ভিসের জন্য আলাদা প্যাকেজ ও ফিচার নির্বাচন করতে পারবেন। প্যাকেজ বেছে নিলে প্রস্তাবিত ফিচারগুলো নিজে থেকেই সিলেক্ট হবে।": "Choose a package and features for each service. Picking a package selects its suggested features.",
 "আপনার বাজেট ও সময় জানালে প্রজেক্টের উপযুক্ত পরিকল্পনা করতে সুবিধা হবে। সঠিক বাজেট না জানলেও সমস্যা নেই।": "Your budget and timing help us plan the project. It is fine if you are not sure of the exact budget.",
 "আপনার নাম": "Your name",
 "ব্যবসা / প্রতিষ্ঠানের নাম": "Business / organisation name",
 "WhatsApp নম্বর": "WhatsApp number",
 "ইমেইল (ঐচ্ছিক)": "Email (optional)",
 "আপনার আনুমানিক বাজেট": "Your estimated budget",
 "এখনো নির্ধারণ করিনি": "Not decided yet",
 "৳ ৩,০০০ – ৫,০০০": "BDT 3,000 – 5,000",
 "৳ ৫,০০০ – ১০,০০০": "BDT 5,000 – 10,000",
 "৳ ১০,০০০ – ২০,০০০": "BDT 10,000 – 20,000",
 "৳ ২০,০০০ – ৫০,০০০": "BDT 20,000 – 50,000",
 "৳ ৫০,০০০+": "BDT 50,000+",
 "আলোচনা সাপেক্ষে": "Open to discussion",
 "কখনের মধ্যে প্রয়োজন?": "When do you need it?",
 "সময় নিয়ে করা যাবে": "No fixed rush",
 "১–২ সপ্তাহের মধ্যে": "Within 1–2 weeks",
 "৩–৪ সপ্তাহের মধ্যে": "Within 3–4 weeks",
 "১–২ মাসের মধ্যে": "Within 1–2 months",
 "জরুরি": "Urgent",
 "পছন্দের ওয়েবসাইটের লিংক (ঐচ্ছিক)": "Link to a website you like (optional)",
 "অতিরিক্ত কোনো নির্দেশনা (ঐচ্ছিক)": "Any extra instructions (optional)",
 "WhatsApp-এ পাঠানোর আগে আপনার অর্ডারের তথ্য ভালোভাবে দেখে নিন। কোনো পরিবর্তন করতে চাইলে আগের ধাপে ফিরে যেতে পারবেন।": "Check your order details before sending on WhatsApp. You can go back to make changes.",
 "শেষ ধাপ:": "Last step:",
 "“WhatsApp-এ অর্ডার পাঠান” চাপলে আপনার তথ্যসহ WhatsApp খুলবে। সেখানে আপনাকে নিজে Send চাপতে হবে।": "Choosing “Send order on WhatsApp” opens WhatsApp with your details. You still need to press Send there.",
 "আগের ধাপ": "Previous step",
 "পরবর্তী ধাপ": "Next step",
 "WhatsApp-এ অর্ডার পাঠান": "Send order on WhatsApp",
 "অর্ডার সারাংশ": "Order summary",
 "সার্ভিস নির্বাচন করলে আপনার অর্ডারের সারাংশ এখানে দেখা যাবে।": "Select a service to see your order summary here.",
 "প্রাথমিক মূল্য": "Starting price",
 "চূড়ান্ত মূল্য কাজের পরিধি বুঝে জানানো হবে।": "The final price is confirmed once the scope is clear.",
 "পরামর্শ প্রয়োজন? WhatsApp-এ কথা বলুন": "Need advice? Talk on WhatsApp",
 "প্রযোজ্য হলে লিখুন": "Enter if applicable",
 "বিশেষ কোনো প্রয়োজন থাকলে সংক্ষেপে লিখুন...": "Briefly describe any special requirement...",
 "দোকান / পাইকারি ব্যবসা": "Shop / wholesale business",
 "পোল্ট্রি / ফার্ম": "Poultry / farm",
 "কোম্পানি / কর্পোরেট অফিস": "Company / corporate office",
 "ফ্রিল্যান্সার / ব্যক্তিগত ব্র্যান্ড": "Freelancer / personal brand",
 "সেবা প্রদানকারী প্রতিষ্ঠান": "Service provider",
 "অন্যান্য ব্যবসা": "Other business",
 "প্রাথমিক অনলাইন পরিচিতি": "Basic online presence",
 "বিস্তারিত ও সমৃদ্ধ ওয়েবসাইট": "A detailed, fuller website",
 "নিজের প্রয়োজন অনুযায়ী": "Built to your needs",
 "আধুনিক মোবাইল-ফ্রেন্ডলি ডিজাইন": "Modern mobile-friendly design",
 "হোম, আমাদের সম্পর্কে ও সার্ভিস পেজ": "Home, about and service pages",
 "পণ্য / কাজ / পোর্টফোলিও প্রদর্শন": "Product / work / portfolio showcase",
 "যোগাযোগ ও ইনকোয়ারি ফর্ম": "Contact and inquiry form",
 "WhatsApp যোগাযোগ বাটন": "WhatsApp contact button",
 "SEO-এর প্রাথমিক সেটআপ": "Basic SEO setup",
 "নিজস্ব ডোমেইন সংযুক্তি": "Custom domain connection",
 "গ্যালারি / ছবি বিভাগ": "Gallery / image section",
 "পোশাক / ফ্যাশন": "Clothing / fashion",
 "ইলেকট্রনিক্স": "Electronics",
 "কসমেটিকস": "Cosmetics",
 "খাদ্য / মুদি পণ্য": "Food / grocery",
 "ফার্মেসি / মেডিকেল স্টোর": "Pharmacy / medical store",
 "অন্যান্য পণ্য ব্যবসা": "Other product business",
 "পণ্য প্রদর্শন ও অর্ডারের শুরু": "Start showing products and taking orders",
 "সম্পূর্ণ অনলাইন শপের অভিজ্ঞতা": "A complete online shop experience",
 "বিশেষ বিক্রয় প্রক্রিয়া": "A special sales process",
 "পণ্য ও ক্যাটাগরি প্রদর্শন": "Product and category listing",
 "পণ্যের ছবি, দাম ও বিবরণ": "Product images, prices and details",
 "কার্ট ও অর্ডার ব্যবস্থা": "Cart and ordering system",
 "অ্যাডমিন প্যানেল থেকে পণ্য পরিচালনা": "Product management from an admin panel",
 "অর্ডার স্ট্যাটাস ব্যবস্থাপনা": "Order status management",
 "স্টক / ইনভেন্টরি ব্যবস্থাপনা": "Stock / inventory management",
 "ক্যাশ অন ডেলিভারি": "Cash on delivery",
 "bKash / Nagad পেমেন্ট ইন্টিগ্রেশন (প্রযোজ্য শর্তসাপেক্ষে)": "bKash / Nagad payment integration (conditions apply)",
 "ডেলিভারি চার্জ / এলাকা সেটিং": "Delivery charge / area settings",
 "কুপন / ডিসকাউন্ট ব্যবস্থা": "Coupon / discount system",
 "স্কুল": "School",
 "কলেজ": "College",
 "কোচিং সেন্টার": "Coaching centre",
 "মাদ্রাসা": "Madrasa",
 "ট্রেনিং / শিক্ষা প্রতিষ্ঠান": "Training / educational institution",
 "অন্যান্য": "Other",
 "প্রতিষ্ঠানের পরিচিতি": "Institution profile",
 "তথ্য ও যোগাযোগভিত্তিক পূর্ণ ওয়েবসাইট": "A full website for information and contact",
 "বিশেষ শিক্ষা-সংক্রান্ত প্রয়োজন": "Special education-related needs",
 "প্রতিষ্ঠানের পরিচিতি ও ইতিহাস": "Institution profile and history",
 "ভর্তি / ভর্তি-সংক্রান্ত তথ্য": "Admission information",
 "শিক্ষক ও কর্মীদের পরিচিতি": "Teacher and staff profiles",
 "নোটিশ ও ইভেন্ট বিভাগ": "Notice and event section",
 "ক্লাস / কোর্সের তথ্য": "Class / course information",
 "ফটো গ্যালারি": "Photo gallery",
 "অনলাইন ইনকোয়ারি ফর্ম": "Online inquiry form",
 "WhatsApp যোগাযোগ": "WhatsApp contact",
 "শিক্ষার্থী লগইন / পোর্টাল (কাস্টম কাজ)": "Student login / portal (custom work)",
 "পোল্ট্রি ফার্ম / ফিড ব্যবসা": "Poultry farm / feed business",
 "মুদি / পাইকারি দোকান": "Grocery / wholesale shop",
 "ট্রেডিং / ডিস্ট্রিবিউশন": "Trading / distribution",
 "কোম্পানি / অফিস": "Company / office",
 "প্রয়োজনীয় রেকর্ড ও হিসাব": "Essential records and accounts",
 "বিস্তারিত ব্যবস্থাপনা ও রিপোর্ট": "Detailed management and reports",
 "নিজস্ব কাজের ধারা অনুযায়ী": "Built around your workflow",
 "ড্যাশবোর্ড ও সারসংক্ষেপ": "Dashboard and overview",
 "দৈনিক বিক্রয় ও ক্রয় হিসাব": "Daily sales and purchase accounts",
 "স্টক / পণ্য ব্যবস্থাপনা": "Stock / product management",
 "কাস্টমার / সাপ্লায়ার বকেয়া খাতা": "Customer / supplier dues ledger",
 "দৈনিক খরচের হিসাব": "Daily expense tracking",
 "লাভ-ক্ষতির রিপোর্ট": "Profit and loss report",
 "একাধিক ব্যবহারকারী ও আলাদা অ্যাকাউন্ট": "Multiple users with separate accounts",
 "পার্টনার / শেয়ার হিসাব": "Partner / share accounts",
 "PDF / Excel রিপোর্ট ও ব্যাকআপ": "PDF / Excel reports and backup",
 "ডেটাবেস / ক্লাউড সিঙ্ক": "Database / cloud sync",
 "ব্যবসা পরিচালনা": "Business operations",
 "হিসাব / ফাইন্যান্স": "Accounting / finance",
 "শিক্ষা / প্রশিক্ষণ": "Education / training",
 "সেবা / বুকিং": "Services / booking",
 "অফিস / টিম ব্যবস্থাপনা": "Office / team management",
 "অন্যান্য আইডিয়া": "Other idea",
 "মূল কাজের কার্যকর সংস্করণ": "A working version of the core task",
 "বর্ধিত ফিচার ও ব্যবহারকারী": "More features and users",
 "সম্পূর্ণ কাস্টম পরিকল্পনা": "A fully custom plan",
 "ইউজার লগইন ও অ্যাকাউন্ট": "User login and accounts",
 "অ্যাডমিন ড্যাশবোর্ড": "Admin dashboard",
 "ডেটা সংরক্ষণ ও ব্যবস্থাপনা": "Data storage and management",
 "একাধিক ব্যবহারকারীর ভূমিকা": "Multiple user roles",
 "সার্চ / ফিল্টার": "Search / filter",
 "রিপোর্ট ও ডেটা এক্সপোর্ট": "Reports and data export",
 "নোটিফিকেশন": "Notifications",
 "API / থার্ড-পার্টি ইন্টিগ্রেশন": "API / third-party integration",
 "এককালীন কাজ": "One-time work",
 "নির্দিষ্ট সমস্যা / আপডেট": "A specific problem or update",
 "মাসিক রক্ষণাবেক্ষণ": "Monthly maintenance",
 "নিয়মিত দেখভাল": "Regular care",
 "প্রয়োজন অনুযায়ী": "As required",
 "ছোটখাটো বাগ ফিক্স": "Minor bug fixes",
 "টেক্সট / ছবি / কনটেন্ট আপডেট": "Text / image / content updates",
 "ডিজাইন ও লেআউট পরিবর্তন": "Design and layout changes",
 "ওয়েবসাইট স্পিড অপটিমাইজেশন": "Website speed optimisation",
 "নিরাপত্তা ও ব্যাকআপ পর্যালোচনা": "Security and backup review",
 "মোবাইল রেসপন্সিভ সমস্যা সমাধান": "Mobile responsive fixes",
 "নিয়মিত আপডেট ও টেকনিক্যাল সহায়তা": "Regular updates and technical support",
 "বর্তমান ওয়েবসাইটের লিংক": "Current website link",
 "ব্যবহার / মালিকানার ধরন": "Type of use / ownership",
 "নির্বাচন করুন": "Select",
 "একক মালিক": "Single owner",
 "পার্টনারশিপ / যৌথ ব্যবসা": "Partnership / joint business",
 "একাধিক কর্মী / ব্যবহারকারী": "Multiple staff / users",
 "প্রতিষ্ঠান / সংস্থা": "Institution / organisation",
 "আপনার প্যাকেজ বেছে নিন": "Choose your package",
 "যে ফিচারগুলো প্রয়োজন": "Features you need",
 "সব নির্বাচন": "Select all",
 "বাতিল": "Clear",
 "সার্ভিস অনুযায়ী বিস্তারিত নির্বাচন": "Details for each service",
 "যোগাযোগ ও প্রজেক্টের তথ্য": "Contact and project information",
 "অর্ডারটি পর্যালোচনা করুন": "Review your order",
 "সার্ভিস নির্বাচন": "Service selection",
 "প্যাকেজ ও ফিচার": "Package and features",
 "যোগাযোগের তথ্য": "Contact details",
 "অর্ডার নিশ্চিতকরণ": "Order confirmation",
 "ওয়েবসাইটের ধরন": "Website type",
 "প্রতিষ্ঠান / কাজের ধরন": "Organisation / work type",
 "নির্ধারণ করিনি": "Not decided yet"
};
  const isBn = () => document.documentElement.getAttribute('lang') === 'bn';
  const tr = (s) => (isBn() ? s : (EN[s] || s));
  const L = (bn, en) => (isBn() ? bn : en);
  const num = (n) => (isBn() ? new Intl.NumberFormat('bn-BD').format(n) : String(n));
  const $ = (id) => document.getElementById(id);
  const form = $('smartOrderForm');
  if (!form) return;
  let step = 1;
  const selected = new Set();
  const detailState = {};
  const query = new URLSearchParams(location.search);
  const requestedPackage = query.get('package');
  const packagePreference = requestedPackage === 'starter' ? 'Starter' : (requestedPackage === 'business' || requestedPackage === 'system' ? 'Professional' : null);
  const headings = ['আপনার প্রয়োজনীয় সার্ভিস বেছে নিন','সার্ভিস অনুযায়ী বিস্তারিত নির্বাচন','যোগাযোগ ও প্রজেক্টের তথ্য','অর্ডারটি পর্যালোচনা করুন'];
  const stepNames = ['সার্ভিস নির্বাচন','প্যাকেজ ও ফিচার','যোগাযোগের তথ্য','অর্ডার নিশ্চিতকরণ'];
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const selectedNames = () => [...selected].map(k => serviceData[k].name);

  function renderDetails() {
    const host = $('serviceDetails');
    host.innerHTML = [...selected].map(key => {
      const d=serviceData[key], state=detailState[key] || (detailState[key]={package:'Professional',features:[...d.presets[1]],type:'',url:''});
      const packageHtml=d.packages.map(([name,desc],i)=>`<label class="package-option"><input type="radio" name="pkg-${key}" value="${i}" ${state.package===name?'checked':''}><span><strong>${esc(tr(name))}</strong><small>${esc(tr(desc))}</small></span></label>`).join('');
      const features=d.features.map((feature,i)=>`<label class="feature-option"><input type="checkbox" data-feature="${i}" ${state.features.includes(feature)?'checked':''}><span>${esc(tr(feature))}</span></label>`).join('');
      const typeOptions=d.types.map(t=>`<option value="${esc(t)}" ${state.type===t?'selected':''}>${esc(tr(t))}</option>`).join('');
      const extra=key==='maintenance'?`<div class="form-group full"><label class="order-field-label" for="site-${key}">${tr('বর্তমান ওয়েবসাইটের লিংক')}</label><input class="form-input" id="site-${key}" data-detail-url="${key}" type="url" placeholder="https://example.com" value="${esc(state.url||'')}"></div>`:'';
      const ownership=(key==='management'||key==='custom')?`<div class="form-group full"><label class="order-field-label" for="owner-${key}">${tr('ব্যবহার / মালিকানার ধরন')}</label><select class="form-input" id="owner-${key}" data-detail-owner="${key}"><option value="">${tr('নির্বাচন করুন')}</option><option value="একক মালিক" ${state.ownership==='একক মালিক'?'selected':''}>${tr('একক মালিক')}</option><option value="পার্টনারশিপ / যৌথ ব্যবসা" ${state.ownership==='পার্টনারশিপ / যৌথ ব্যবসা'?'selected':''}>${tr('পার্টনারশিপ / যৌথ ব্যবসা')}</option><option value="একাধিক কর্মী / ব্যবহারকারী" ${state.ownership==='একাধিক কর্মী / ব্যবহারকারী'?'selected':''}>${tr('একাধিক কর্মী / ব্যবহারকারী')}</option><option value="প্রতিষ্ঠান / সংস্থা" ${state.ownership==='প্রতিষ্ঠান / সংস্থা'?'selected':''}>${tr('প্রতিষ্ঠান / সংস্থা')}</option></select></div>`:'';
      return `<article class="service-detail-card" data-service-card="${key}"><div class="service-detail-head"><span class="service-detail-icon">${d.icon}</span><div><h3>${d.name}</h3><p>${tr(d.desc)}</p></div></div><div class="detail-fields"><div class="form-group"><label class="order-field-label" for="type-${key}">${tr(key==='maintenance'?'ওয়েবসাইটের ধরন':'প্রতিষ্ঠান / কাজের ধরন')}</label><select class="form-input" id="type-${key}" data-detail-type="${key}"><option value="">${tr('নির্বাচন করুন')}</option>${typeOptions}</select></div>${extra}${ownership}</div><span class="order-field-label">${tr('আপনার প্যাকেজ বেছে নিন')}</span><div class="package-grid">${packageHtml}</div><div class="feature-toolbar"><span class="order-field-label">${tr('যে ফিচারগুলো প্রয়োজন')}</span><div class="feature-actions"><button type="button" data-select-all="${key}">${tr('সব নির্বাচন')}</button><button type="button" data-clear-all="${key}">${tr('বাতিল')}</button></div></div><div class="feature-grid">${features}</div></article>`;
    }).join('');
    host.querySelectorAll('[data-service-card]').forEach(card=>{
      const key=card.dataset.serviceCard;
      card.querySelectorAll(`input[name="pkg-${key}"]`).forEach(r=>r.addEventListener('change',()=>{
        const idx=Number(r.value),d=serviceData[key]; detailState[key].package=d.packages[idx][0];
        detailState[key].features=idx<2?[...d.presets[idx]]:[];
        renderDetails(); updateSummary();
      }));
      card.querySelectorAll('[data-feature]').forEach(cb=>cb.addEventListener('change',()=>{
        const feature=serviceData[key].features[Number(cb.dataset.feature)];
        const arr=detailState[key].features;
        detailState[key].features=cb.checked?[...new Set([...arr,feature])]:arr.filter(x=>x!==feature);
        updateSummary();
      }));
      card.querySelector('[data-detail-type]')?.addEventListener('change',e=>{detailState[key].type=e.target.value;e.target.style.borderColor='';updateSummary();});
      card.querySelector('[data-detail-owner]')?.addEventListener('change',e=>{detailState[key].ownership=e.target.value;updateSummary();});
      card.querySelector('[data-detail-url]')?.addEventListener('input',e=>{detailState[key].url=e.target.value;});
      card.querySelector('[data-select-all]')?.addEventListener('click',()=>{detailState[key].features=[...serviceData[key].features];renderDetails();updateSummary();});
      card.querySelector('[data-clear-all]')?.addEventListener('click',()=>{detailState[key].features=[];renderDetails();updateSummary();});
    });
  }
  const none = () => L('উল্লেখ করা হয়নি', 'Not specified');
  function updateSummary(){
    const host=$('liveSummary');
    if(!selected.size){host.innerHTML=`<p class="summary-empty">${L('সার্ভিস নির্বাচন করলে আপনার অর্ডারের সারাংশ এখানে দেখা যাবে।','Select a service to see your order summary here.')}</p>`;return;}
    host.innerHTML=[...selected].map(k=>{const d=serviceData[k],s=detailState[k]||{};return `<div class="summary-service"><strong>${d.icon} ${d.name}</strong><small>${L('প্যাকেজ','Package')}: ${esc(s.package?tr(s.package):none())}<br>${L('ফিচার','Features')}: ${num((s.features||[]).length)} ${L('টি নির্বাচিত','selected')}${s.type?'<br>'+L('ধরন','Type')+': '+esc(tr(s.type)):''}${s.ownership?'<br>'+L('মালিকানা','Ownership')+': '+esc(tr(s.ownership)):''}</small></div>`;}).join('');
  }
  function renderFinalSummary(){
    const val=id=>$(id).value.trim();
    const row=(label,value)=>`<p><b>${label}:</b> ${esc(value)}</p>`;
    const blocks=[...selected].map(k=>{const d=serviceData[k],s=detailState[k]||{};const f=s.features||[];return `<div class="final-summary-block"><h3>${d.icon} ${d.name}</h3>${row(L('ধরন','Type'),s.type?tr(s.type):none())}${row(L('প্যাকেজ','Package'),s.package?tr(s.package):none())}${s.ownership?row(L('মালিকানা / ব্যবহার','Ownership / use'),tr(s.ownership)):''}<p><b>${L('ফিচার','Features')}:</b></p><ul>${f.length?f.map(x=>`<li>${esc(tr(x))}</li>`).join(''):`<li>${L('এখনো কোনো ফিচার নির্বাচন করা হয়নি','No features selected yet')}</li>`}</ul>${s.url?row(L('ওয়েবসাইট','Website'),s.url):''}</div>`;}).join('');
    const contact=`<div class="final-summary-block"><h3>${L('যোগাযোগ ও প্রজেক্ট','Contact and project')}</h3>${row(L('নাম','Name'),val('clientName'))}${row(L('প্রতিষ্ঠান','Organisation'),val('orgName')||none())}${row('WhatsApp',val('clientPhone'))}${row(L('ইমেইল','Email'),val('clientEmail')||none())}${row(L('বাজেট','Budget'),tr(val('budget')))}${row(L('সময়সীমা','Timeline'),tr(val('timeline')))}${val('referenceUrl')?row(L('রেফারেন্স','Reference'),val('referenceUrl')):''}${val('extraNote')?row(L('অতিরিক্ত নির্দেশনা','Extra notes'),val('extraNote')):''}</div>`;
    $('finalSummary').innerHTML=blocks+contact;
  }
  function paintStep(){
    $('stepKicker').textContent=L(`ধাপ ${num(step)} / ৪ · ${stepNames[step-1]}`,`Step ${step} of 4: ${tr(stepNames[step-1])}`);
    $('stepHeading').textContent=tr(headings[step-1]);
    $('stepPercent').textContent=`${num(step*25)}%`;
  }
  function setStep(n){step=n;document.querySelectorAll('.order-step').forEach(el=>el.classList.toggle('active',Number(el.dataset.step)===step));paintStep();$('progressFill').style.width=`${step*25}%`;$('backStep').disabled=step===1;$('nextStep').hidden=step===4;$('sendOrder').hidden=step!==4;if(step===4)renderFinalSummary();document.querySelector('.order-main-card').scrollIntoView({behavior:'smooth',block:'start'});}
  function validateStep(){
    if(step===1){if(!selected.size){$('serviceError').textContent=L('অনুগ্রহ করে অন্তত একটি সার্ভিস নির্বাচন করুন।','Please select at least one service.');return false;}$('serviceError').textContent='';return true;}
    if(step===2){const missing=[...selected].filter(k=>!detailState[k]?.type);if(missing.length){const first=document.querySelector(`[data-service-card="${missing[0]}"]`);first?.scrollIntoView({behavior:'smooth',block:'center'});const select=first?.querySelector('[data-detail-type]');select?.focus();if(select)select.style.borderColor='#dc2626';return false;}return true;}
    if(step===3){const name=$('clientName'),phone=$('clientPhone');if(!name.value.trim()){name.focus();$('contactError').textContent=L('আপনার নাম লিখুন।','Please enter your name.');return false;}const digits=phone.value.replace(/\D/g,'');if(digits.length<10||digits.length>15){phone.focus();$('contactError').textContent=L('সঠিক WhatsApp নম্বর লিখুন।','Please enter a valid WhatsApp number.');return false;}if($('clientEmail').value && !$('clientEmail').checkValidity()){$('clientEmail').focus();$('contactError').textContent=L('সঠিক ইমেইল ঠিকানা লিখুন।','Please enter a valid email address.');return false;}$('contactError').textContent='';return true;}
    return true;
  }
  document.querySelectorAll('input[name="service"]').forEach(cb=>cb.addEventListener('change',()=>{const key=cb.value;if(cb.checked){selected.add(key);const d=serviceData[key];detailState[key] ||= {package:packagePreference||'Professional',features:[...(d.presets[packagePreference==='Starter'?0:1]||[])],type:'',url:'',ownership:''};}else{selected.delete(key);delete detailState[key];}updateSummary();}));
  $('nextStep').addEventListener('click',()=>{if(!validateStep())return;if(step===1)renderDetails();if(step<4)setStep(step+1);});
  $('backStep').addEventListener('click',()=>{if(step>1)setStep(step-1);});
  form.addEventListener('submit',e=>{
    e.preventDefault();if(step!==4||!validateStep())return;
    const v=id=>$(id).value.trim();
    const na=L('উল্লেখ করা হয়নি','Not specified');
    const lines=[L('আসসালামু আলাইকুম! NYM TECH-এ আমি একটি প্রজেক্টের অর্ডার দিতে চাই।','Hello NYM TECH, I would like to start a project.'),'',`${L('নাম','Name')}: ${v('clientName')}`,`${L('প্রতিষ্ঠান','Organisation')}: ${v('orgName')||na}`,`WhatsApp: ${v('clientPhone')}`,`${L('ইমেইল','Email')}: ${v('clientEmail')||na}`,'',L('নির্বাচিত সার্ভিস:','Selected services:')];
    [...selected].forEach(k=>{const d=serviceData[k],s=detailState[k]||{};lines.push('',d.name,`- ${L('ধরন','Type')}: ${s.type?tr(s.type):na}`,`- ${L('প্যাকেজ','Package')}: ${s.package?tr(s.package):na}`,...(s.ownership?[`- ${L('মালিকানা / ব্যবহার','Ownership / use')}: ${tr(s.ownership)}`]:[]),`- ${L('ফিচার','Features')}:`,...(s.features||[]).map(f=>`  - ${tr(f)}`));if(s.url)lines.push(`- ${L('ওয়েবসাইট','Website')}: ${s.url}`);});
    lines.push('',`${L('বাজেট','Budget')}: ${tr(v('budget'))}`,`${L('সময়সীমা','Timeline')}: ${tr(v('timeline'))}`);if(v('referenceUrl'))lines.push(`${L('রেফারেন্স','Reference')}: ${v('referenceUrl')}`);if(v('extraNote'))lines.push(`${L('অতিরিক্ত নির্দেশনা','Extra notes')}: ${v('extraNote')}`);lines.push('',L('ধন্যবাদ।','Thank you.'));
    const url=`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    const win=window.open(url,'_blank');if(win)win.opener=null;else window.location.href=url;
  });
  // Support links from service cards and the package page.
  const requested=query.get('service');
  if(requested && serviceData[requested]){const cb=document.querySelector(`input[name="service"][value="${requested}"]`);if(cb){cb.checked=true;cb.dispatchEvent(new Event('change'));}}
  function localise(){
    document.querySelectorAll('[data-ph-en]').forEach(el=>{el.placeholder=isBn()?el.dataset.phBn:el.dataset.phEn;});
    const help=document.querySelector('.side-help');
    if(help)help.href=`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(L('আসসালামু আলাইকুম। অর্ডার ফর্ম নিয়ে পরামর্শ চাই।','Hello, I need some advice about the order form.'))}`;
  }
  new MutationObserver(()=>{localise();renderDetails();updateSummary();paintStep();if(step===4)renderFinalSummary();$('serviceError').textContent='';$('contactError').textContent='';}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  localise();updateSummary();setStep(1);
})();
