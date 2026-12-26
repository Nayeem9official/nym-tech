/* NYM AI Assistant Widget — Premium Dark + Gradient + Soft Glow
   NYM TECH | Midnight Navy · Electric Blue · Electric Purple */
(function () {
  const WORKER_URL = "https://nym-tech-ai.md-nayeem9official-cd2.workers.dev/";
  const WHATSAPP_NUMBER = "8801806240910";

  // ---------- Text in both languages ----------
  const TEXT = {
    "en": {
      "status": "Online | NYM TECH Virtual Assistant",
      "greet": "Hello! I am <b>NYM AI</b>, the NYM TECH virtual assistant. How can I help with a website, online store or custom software for your business?",
      "services": "Services",
      "portfolio": "Live portfolio",
      "quote": "Start a project",
      "whatsapp": "WhatsApp",
      "placeholder": "Type your question...",
      "send": "Send",
      "close": "Close chat",
      "open": "Open NYM AI chat",
      "typing": "Typing...",
      "aServices": "Our main services:\n1. Business Website\n2. E-commerce Website\n3. Education Website\n4. Management System\n5. Custom Web App\n6. Website Maintenance\n\nWhich kind of project are you interested in?",
      "aPortfolio": "Live demo projects:\n- Business Khata Demo\n- Global Translator Pro MAX\n- SchoolHub\n- MarketFlow\n- DineFlow App\n- NYM Store\n\nSee the Portfolio page for details.",
      "aQuote": "Briefly describe your idea: the type of website or app, the features you need and your approximate budget.",
      "aWhatsapp": "To talk directly or confirm an order, use this link:\n",
      "waLink": "Message us on WhatsApp",
      "noReply": "Sorry, no answer was received. Please use the Contact page or WhatsApp.",
      "netError": "The assistant could not connect because of a network problem. Please use the WhatsApp button below."
    },
    "bn": {
      "status": "অনলাইন | NYM TECH ভার্চুয়াল অ্যাসিস্ট্যান্ট",
      "greet": "আসসালামু আলাইকুম! আমি <b>NYM AI</b>, NYM TECH-এর ভার্চুয়াল অ্যাসিস্ট্যান্ট। আপনার ব্যবসার ওয়েবসাইট, অনলাইন শপ বা কাস্টম সফটওয়্যারে কীভাবে সাহায্য করতে পারি?",
      "services": "সার্ভিস সমূহ",
      "portfolio": "লাইভ পোর্টফোলিও",
      "quote": "প্রজেক্ট শুরু করুন",
      "whatsapp": "WhatsApp",
      "placeholder": "আপনার প্রশ্ন লিখুন...",
      "send": "পাঠান",
      "close": "চ্যাট বন্ধ করুন",
      "open": "NYM AI চ্যাট খুলুন",
      "typing": "টাইপ করছে...",
      "aServices": "আমাদের প্রধান সার্ভিস:\n1. বিজনেস ওয়েবসাইট\n2. ই-কমার্স ওয়েবসাইট\n3. এডুকেশন ওয়েবসাইট\n4. ম্যানেজমেন্ট সিস্টেম\n5. কাস্টম ওয়েব অ্যাপ\n6. ওয়েবসাইট রক্ষণাবেক্ষণ\n\nকোন ধরনের প্রজেক্টে আগ্রহী?",
      "aPortfolio": "লাইভ ডেমো প্রজেক্ট:\n- Business Khata Demo\n- Global Translator Pro MAX\n- SchoolHub\n- MarketFlow\n- DineFlow App\n- NYM Store\n\nবিস্তারিত দেখতে Portfolio পেজ দেখুন।",
      "aQuote": "আপনার আইডিয়া সংক্ষেপে লিখুন: কী ধরনের ওয়েবসাইট বা অ্যাপ, কী ফিচার লাগবে এবং আনুমানিক বাজেট।",
      "aWhatsapp": "সরাসরি কথা বলতে বা অর্ডার কনফার্ম করতে এই লিংক ব্যবহার করুন:\n",
      "waLink": "WhatsApp-এ মেসেজ পাঠান",
      "noReply": "দুঃখিত, উত্তর পাওয়া যায়নি। Contact পেজ বা WhatsApp ব্যবহার করুন।",
      "netError": "নেটওয়ার্ক সমস্যার কারণে সংযোগ হয়নি। নিচের WhatsApp বাটন ব্যবহার করুন।"
    }
  };
  const lang = () => (document.documentElement.getAttribute("lang") === "bn" ? "bn" : "en");

  // ---------- CSS (Dark + Gradient + Soft Glow) ----------
  const css = `
  #nym-chat-widget {
    position: fixed; bottom: 80px; right: 20px; z-index: 9999;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'DM Sans', sans-serif;
  }
  #nym-chat-toggle {
    width: 54px; height: 54px; padding: 0; margin: 0;
    border-radius: 50%;
    background: linear-gradient(135deg, #0a1128 0%, #1e40af 55%, #7c3aed 100%);
    color: #fff; border: 1px solid rgba(124,58,237,.45);
    box-shadow: 0 0 0 1px rgba(37,99,235,.25), 0 10px 30px rgba(37,99,235,.45), 0 0 40px rgba(124,58,237,.35);
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: transform .25s ease, box-shadow .25s ease;
  }
  #nym-chat-toggle svg {
    width: 24px; height: 24px; display: block; margin: 0;
  }
  #nym-chat-toggle:hover {
    transform: scale(1.07);
    box-shadow: 0 0 0 1px rgba(124,58,237,.5), 0 14px 36px rgba(37,99,235,.55), 0 0 55px rgba(124,58,237,.5);
  }
  #nym-chat-box {
    display: none; position: fixed; bottom: 145px; right: 20px;
    width: 360px; max-width: calc(100vw - 40px);
    height: 500px; max-height: calc(100vh - 130px);
    background: linear-gradient(160deg, #0a1128 0%, #0f172a 45%, #101a3a 100%);
    border-radius: 18px; overflow: hidden;
    border: 1px solid rgba(99,102,241,.28);
    box-shadow: 0 24px 60px rgba(2,6,23,.75), 0 0 45px rgba(37,99,235,.22);
    flex-direction: column;
  }
  #nym-chat-header {
    background: linear-gradient(135deg, #0a1128 0%, #1e3a8a 55%, #6d28d9 100%);
    color: #fff; padding: 14px 16px;
    display: flex; justify-content: space-between; align-items: center;
    border-bottom: 1px solid rgba(147,197,253,.18);
  }
  #nym-chat-header h4 { margin: 0; font-size: 15px; font-weight: 700; letter-spacing: -.2px; }
  #nym-chat-header span {
    font-size: 11px; color: #bfdbfe; display: block; margin-top: 2px;
  }
  #nym-chat-header span::before { content: ""; display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 6px; background: #34d399; }
  #nym-chat-close {
    background: rgba(255,255,255,.08); border: none; color: #e2e8f0;
    width: 28px; height: 28px; border-radius: 8px; font-size: 18px; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
  }
  #nym-chat-close:hover { background: rgba(255,255,255,.16); }
  #nym-chat-messages {
    flex: 1; padding: 14px; overflow-y: auto;
    display: flex; flex-direction: column; gap: 10px;
    background:
      radial-gradient(600px 300px at 100% 0%, rgba(124,58,237,.12), transparent 60%),
      radial-gradient(500px 300px at 0% 100%, rgba(37,99,235,.12), transparent 60%),
      #070c1c;
    font-size: 13.5px; line-height: 1.55; color: #e2e8f0;
  }
  #nym-chat-messages::-webkit-scrollbar { width: 6px; }
  #nym-chat-messages::-webkit-scrollbar-thumb {
    background: linear-gradient(#3b82f6, #8b5cf6); border-radius: 6px;
  }
  .nym-msg {
    max-width: 84%; padding: 10px 13px; border-radius: 12px;
    word-wrap: break-word; white-space: pre-wrap;
  }
  .nym-bot {
    background: rgba(30,41,59,.85); color: #e2e8f0;
    border: 1px solid rgba(99,102,241,.28);
    align-self: flex-start; border-bottom-left-radius: 4px;
    box-shadow: 0 4px 16px rgba(2,6,23,.35);
  }
  .nym-bot a { color: #93c5fd; font-weight: 600; text-decoration: underline; }
  .nym-user {
    background: linear-gradient(135deg, #2563eb, #7c3aed);
    color: #fff; align-self: flex-end; border-bottom-right-radius: 4px;
    box-shadow: 0 6px 18px rgba(124,58,237,.35);
  }
  #nym-quick-btns {
    padding: 9px 12px; background: rgba(15,23,42,.85);
    display: flex; gap: 6px; overflow-x: auto;
    border-top: 1px solid rgba(99,102,241,.22);
  }
  .nym-qbtn {
    background: rgba(30,41,59,.9); border: 1px solid rgba(99,102,241,.35);
    color: #c7d2fe; padding: 5px 10px; border-radius: 20px;
    font-size: 11.5px; white-space: nowrap; cursor: pointer;
    transition: all .2s;
  }
  .nym-qbtn:hover {
    background: linear-gradient(135deg, #2563eb, #7c3aed);
    color: #fff; border-color: transparent;
    box-shadow: 0 0 18px rgba(124,58,237,.45);
  }
  #nym-chat-form {
    display: flex; padding: 10px; background: #0a1128;
    border-top: 1px solid rgba(99,102,241,.22); gap: 8px;
  }
  #nym-chat-input {
    flex: 1; border: 1px solid rgba(99,102,241,.32);
    background: #0f172a; color: #e2e8f0;
    border-radius: 9px; padding: 9px 12px; font-size: 13px; outline: none;
  }
  #nym-chat-input::placeholder { color: #64748b; }
  #nym-chat-input:focus {
    border-color: #60a5fa;
    box-shadow: 0 0 0 3px rgba(37,99,235,.18);
  }
  #nym-chat-send {
    background: linear-gradient(135deg, #2563eb, #7c3aed);
    color: #fff; border: none; border-radius: 9px;
    padding: 0 15px; font-size: 13px; font-weight: 600; cursor: pointer;
    box-shadow: 0 6px 18px rgba(124,58,237,.35);
  }
  #nym-chat-send:hover { filter: brightness(1.1); }
  @media (max-width: 480px) {
    #nym-chat-widget { bottom: 74px; right: 14px; }
    #nym-chat-box { width: calc(100vw - 24px); right: 12px; bottom: 136px; height: 74vh; }
    #nym-chat-toggle { width: 54px; height: 54px; right: 0; bottom: 0; }
  }
  `;

  // ---------- HTML ----------
  const html = `
  <div id="nym-chat-widget">
    <div id="nym-chat-box">
      <div id="nym-chat-header">
        <div>
          <h4>NYM AI</h4>
          <span data-chat="status"></span>
        </div>
        <button id="nym-chat-close" aria-label="Close chat"><svg class="lucide" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
      </div>
      <div id="nym-chat-messages">
        <div class="nym-msg nym-bot" data-chat="greet"></div>
      </div>
      <div id="nym-quick-btns">
        <button class="nym-qbtn" data-key="services" data-chat="services"></button>
        <button class="nym-qbtn" data-key="portfolio" data-chat="portfolio"></button>
        <button class="nym-qbtn" data-key="quote" data-chat="quote"></button>
        <button class="nym-qbtn" data-key="whatsapp" data-chat="whatsapp"></button>
      </div>
      <form id="nym-chat-form">
        <input type="text" id="nym-chat-input" autocomplete="off" required />
        <button type="submit" id="nym-chat-send" data-chat="send"></button>
      </form>
    </div>
    <button id="nym-chat-toggle" aria-label="Open NYM AI Chat"><svg class="lucide" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg></button>
  </div>
  `;

  // ---------- Inject ----------
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);
  document.body.insertAdjacentHTML("beforeend", html);

  // ---------- JS ----------
  const toggleBtn = document.getElementById("nym-chat-toggle");
  const closeBtn = document.getElementById("nym-chat-close");
  const chatBox = document.getElementById("nym-chat-box");
  const messagesDiv = document.getElementById("nym-chat-messages");
  const chatForm = document.getElementById("nym-chat-form");
  const chatInput = document.getElementById("nym-chat-input");

  function paint(el) {
    const key = el.getAttribute("data-chat");
    const t = TEXT[lang()];
    if (key === "greet") el.innerHTML = t.greet;
    else if (key === "aWhatsapp") {
      el.textContent = t.aWhatsapp;
      const link = document.createElement("a");
      link.href = "https://wa.me/" + WHATSAPP_NUMBER;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = t.waLink;
      el.appendChild(link);
    } else el.textContent = t[key];
  }

  function localise() {
    const t = TEXT[lang()];
    document.querySelectorAll("#nym-chat-widget [data-chat]").forEach(paint);
    chatInput.placeholder = t.placeholder;
    closeBtn.setAttribute("aria-label", t.close);
    toggleBtn.setAttribute("aria-label", t.open);
  }

  toggleBtn.addEventListener("click", () => {
    chatBox.style.display = chatBox.style.display === "flex" ? "none" : "flex";
  });
  closeBtn.addEventListener("click", () => { chatBox.style.display = "none"; });

  function appendMessage(content, sender, isHTML = false) {
    const div = document.createElement("div");
    div.className = "nym-msg " + (sender === "user" ? "nym-user" : "nym-bot");
    if (isHTML) div.innerHTML = content; else div.textContent = content;
    messagesDiv.appendChild(div);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    return div;
  }

  function appendFixed(key, sender) {
    const div = appendMessage("", sender);
    div.setAttribute("data-chat", key);
    paint(div);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    return div;
  }

  const answers = { services: "aServices", portfolio: "aPortfolio", quote: "aQuote", whatsapp: "aWhatsapp" };

  document.querySelectorAll(".nym-qbtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-key");
      appendFixed(key, "user");
      setTimeout(() => appendFixed(answers[key], "bot"), 200);
    });
  });

  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    appendMessage(text, "user");
    chatInput.value = "";
    const loadingMsg = appendFixed("typing", "bot");
    const language = lang();
    try {
      const res = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: language === "en" ? text + "\n\n(Please reply in English.)" : text, language })
      });
      const data = await res.json();
      if (data.reply) {
        loadingMsg.removeAttribute("data-chat");
        loadingMsg.textContent = data.reply;
      } else {
        loadingMsg.setAttribute("data-chat", "noReply");
        paint(loadingMsg);
      }
    } catch (err) {
      loadingMsg.setAttribute("data-chat", "netError");
      paint(loadingMsg);
    }
  });

  new MutationObserver(localise).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  localise();
})();