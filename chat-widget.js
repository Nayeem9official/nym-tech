/* NYM AI Assistant Widget — Premium Dark + Gradient + Soft Glow
   NYM TECH | Midnight Navy · Electric Blue · Electric Purple */
(function () {
  if (document.getElementById("nym-chat-widget")) return;
  const WORKER_URL = "https://nym-tech-ai.nym-tech.workers.dev/";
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
    "aServices": "Our main services:\n1. Business Website\n2. E-commerce Website\n3. Education Website\n4. Management System\n5. Custom Web App\n6. Website Maintenance\n7. Restaurant Software\n8. Multi-Vendor Marketplace\n\nWhich kind of project are you interested in?",
    "aPortfolio": "Live demo projects:\n- Moniria Enterprise\n- Business Khata Demo\n- Global Translator Pro MAX\n- SchoolHub\n- MarketFlow\n- DineFlow App\n- NYM Store\n\nSee the Portfolio page for details.",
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
    "aServices": "আমাদের প্রধান সার্ভিস:\n1. বিজনেস ওয়েবসাইট\n2. ই-কমার্স ওয়েবসাইট\n3. এডুকেশন ওয়েবসাইট\n4. ম্যানেজমেন্ট সিস্টেম\n5. কাস্টম ওয়েব অ্যাপ\n6. ওয়েবসাইট রক্ষণাবেক্ষণ\n7. রেস্টুরেন্ট সফটওয়্যার\n8. মাল্টি-ভেন্ডর মার্কেটপ্লেস\n\nকোন ধরনের প্রজেক্টে আগ্রহী?",
    "aPortfolio": "লাইভ ডেমো প্রজেক্ট:\n- Moniria Enterprise\n- Business Khata Demo\n- Global Translator Pro MAX\n- SchoolHub\n- MarketFlow\n- DineFlow App\n- NYM Store\n\nবিস্তারিত দেখতে Portfolio পেজ দেখুন।",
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
    position: fixed; bottom: 85px; right: 22px; z-index: 9999;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'DM Sans', sans-serif;
  }
  #nym-chat-toggle {
    width: 52px; height: 52px; border-radius: 50%;
    background: linear-gradient(135deg, #0a1128 0%, #1e40af 55%, #7c3aed 100%);
    color: #fff; border: 1px solid rgba(124,58,237,.45);
    box-shadow: 0 0 0 1px rgba(37,99,235,.25), 0 10px 30px rgba(37,99,235,.45), 0 0 40px rgba(124,58,237,.35);
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    font-size: 24px; transition: transform .25s ease, box-shadow .25s ease;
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
    #nym-chat-box { width: calc(100vw - 24px); right: 12px; bottom: 155px; height: 70vh; max-height: calc(100vh - 170px); max-height: calc(100dvh - 170px); }
    #nym-chat-toggle { right: 12px; bottom: 12px; }
  }
    #nym-chat-toggle:focus-visible, #nym-chat-close:focus-visible, #nym-chat-send:focus-visible, .nym-qbtn:focus-visible, #nym-chat-input:focus-visible { outline: 2px solid #93c5fd; outline-offset: 3px; }
    #nym-chat-send:disabled { opacity: .6; cursor: wait; }
    @media (max-width: 480px) { #nym-chat-box { height: min(70dvh, 620px); } }
  `;

  // ---------- Formatted replies and typing dots ----------
  const extraCss = `
  .nym-msg.nym-md { white-space: normal; }
  .nym-md p { margin: 0 0 8px; }
  .nym-md ul, .nym-md ol { margin: 0 0 8px; padding-left: 18px; }
  .nym-md li { margin: 2px 0; }
  .nym-md > :last-child { margin-bottom: 0; }
  .nym-md a { overflow-wrap: anywhere; }
  @property --nym-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
  .nym-msg.nym-loading {
    padding: 1.5px; border: 0; white-space: normal; flex-shrink: 0;
    border-radius: 15px 15px 15px 6px;
    background: conic-gradient(from var(--nym-angle), #22d3ee, #3b82f6, #8b5cf6, #ec4899, #22d3ee);
    box-shadow: 0 0 14px rgba(99, 102, 241, .45);
    animation: nym-spin 2.8s linear infinite;
  }
  .nym-typing { display: flex; gap: 5px; align-items: center; padding: 10px 14px; background: #11172e; border-radius: 14px 14px 14px 5px; }
  .nym-typing svg { width: 14px; height: 14px; margin-right: 3px; color: #a5b4fc; animation: nym-spark 1.8s ease-in-out infinite; }
  .nym-typing i { width: 6px; height: 6px; border-radius: 50%; background: linear-gradient(135deg, #22d3ee, #8b5cf6); animation: nym-dot 1.2s infinite ease-in-out; }
  .nym-typing i:nth-of-type(2) { animation-delay: .15s; }
  .nym-typing i:nth-of-type(3) { animation-delay: .3s; }
  .nym-msg:not(.nym-loading) { animation: nym-fade .28s ease-out; }
  @keyframes nym-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  @media (prefers-reduced-motion: reduce) { .nym-msg:not(.nym-loading) { animation: none; } }
  #nym-chat-widget :has(> .nym-qbtn) { scrollbar-width: none; }
  #nym-chat-widget :has(> .nym-qbtn)::-webkit-scrollbar { display: none; }
  @keyframes nym-spin { to { --nym-angle: 360deg; } }
  @keyframes nym-spark { 50% { transform: rotate(90deg) scale(.8); } }
  @keyframes nym-dot { 0%, 60%, 100% { opacity: .4; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-3px); } }
  @media (prefers-reduced-motion: reduce) {
    .nym-msg.nym-loading, .nym-typing i, .nym-typing svg { animation: none; }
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
      <div id="nym-chat-messages" role="log" aria-live="polite" aria-relevant="additions text">
        <div class="nym-msg nym-bot" data-chat="greet"></div>
      </div>
      <div id="nym-quick-btns">
        <button class="nym-qbtn" data-key="services" data-chat="services"></button>
        <button class="nym-qbtn" data-key="portfolio" data-chat="portfolio"></button>
        <button class="nym-qbtn" data-key="quote" data-chat="quote"></button>
        <button class="nym-qbtn" data-key="whatsapp" data-chat="whatsapp"></button>
      </div>
      <form id="nym-chat-form">
        <input type="text" id="nym-chat-input" maxlength="1000" autocomplete="off" required />
        <button type="submit" id="nym-chat-send" data-chat="send"></button>
      </form>
    </div>
    <button id="nym-chat-toggle" aria-label="Open NYM AI Chat"><svg class="lucide" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg></button>
  </div>
  `;

  // ---------- Inject ----------
  const style = document.createElement("style");
  style.textContent = css + extraCss;
  document.head.appendChild(style);
  document.body.insertAdjacentHTML("beforeend", html);

  // ---------- JS ----------
  const toggleBtn = document.getElementById("nym-chat-toggle");
  const closeBtn = document.getElementById("nym-chat-close");
  const chatBox = document.getElementById("nym-chat-box");
  const messagesDiv = document.getElementById("nym-chat-messages");
  const chatForm = document.getElementById("nym-chat-form");
  const chatInput = document.getElementById("nym-chat-input");

  // Fixed messages carry a data-chat key, so they can be redrawn when the language changes.
  function paint(el) {
    const key = el.getAttribute("data-chat");
    const t = TEXT[lang()];
    if (key === "greet") el.innerHTML = t.greet;
    else if (key === "aWhatsapp") renderMarkdown(el, t.aWhatsapp + "[" + t.waLink + "](https://wa.me/" + WHATSAPP_NUMBER + ")");
    else if (el.classList.contains("nym-bot")) renderMarkdown(el, t[key]);
    else el.textContent = t[key];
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

  function scrollDown() {
    messagesDiv.scrollTo({ top: messagesDiv.scrollHeight, behavior: "smooth" });
  }

  // Builds DOM nodes instead of HTML strings, so a reply can never inject markup.
  function addInline(parent, text) {
    const pattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s<>()]*[^\s<>().,!?:;"'*\u0964])|(\border\.html\b)|(\bWhatsApp\b|হোয়াটসঅ্যাপ)/g;
    let last = 0;
    let match;
    while ((match = pattern.exec(text))) {
      parent.append(text.slice(last, match.index));
      last = pattern.lastIndex;
      if (match[1]) {
        const strong = document.createElement("strong");
        addInline(strong, match[1]);
        parent.append(strong);
        continue;
      }
      const url = match[3] || match[4] || match[5] || "https://wa.me/" + WHATSAPP_NUMBER;
      const label = match[2] || match[6] || url;
      // Only web links and the site's own pages become clickable.
      if (!/^(https?:\/\/|(\.\/)?[a-z0-9-]+\.html([?#].*)?$)/i.test(url)) {
        parent.append(label);
        continue;
      }
      const link = document.createElement("a");
      link.href = url;
      link.textContent = label.replace(/\*\*/g, "");
      if (/^https?:/i.test(url)) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      parent.append(link);
    }
    parent.append(text.slice(last));
  }

  function renderMarkdown(el, source) {
    el.textContent = "";
    el.classList.add("nym-md");
    let list = null;
    let paragraph = null;
    source.split(/\r?\n/).forEach(raw => {
      const line = raw.trim().replace(/^#{1,6}\s+/, "");
      const bullet = line.match(/^[-*\u2022]\s+(.*)$/);
      const numbered = line.match(/^\d+[.)]\s+(.*)$/);
      if (bullet || numbered) {
        const tag = bullet ? "UL" : "OL";
        if (!list || list.tagName !== tag) {
          list = document.createElement(tag);
          if (numbered) list.start = parseInt(line, 10);
          el.append(list);
        }
        const item = document.createElement("li");
        addInline(item, (bullet || numbered)[1]);
        list.append(item);
        paragraph = null;
      } else if (!line) {
        list = null;
        paragraph = null;
      } else {
        list = null;
        if (paragraph) paragraph.append(document.createElement("br"));
        else {
          paragraph = document.createElement("p");
          el.append(paragraph);
        }
        addInline(paragraph, line);
      }
    });
  }

  function appendMessage(content, sender) {
    const div = document.createElement("div");
    div.className = "nym-msg " + (sender === "user" ? "nym-user" : "nym-bot");
    div.textContent = content;
    messagesDiv.appendChild(div);
    scrollDown();
    return div;
  }

  function appendTyping() {
    const div = appendMessage("", "bot");
    const dots = document.createElement("span");
    dots.className = "nym-typing";
    dots.setAttribute("role", "status");
    dots.setAttribute("aria-label", TEXT[lang()].typing);
    dots.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2Z"/></svg><i></i><i></i><i></i>';
    div.classList.add("nym-loading");
    div.append(dots);
    scrollDown();
    return div;
  }

  // Recent turns sent to the server.
  const chatHistory = [];
  function remember(role, text) {
    chatHistory.push({ role, text: text.slice(0, 600) });
    if (chatHistory.length > 10) chatHistory.splice(0, chatHistory.length - 10);
  }

  // The conversation is kept for this browser tab only.
  const STORE_KEY = "nym_chat";
  function saveChat() {
    const messages = Array.from(messagesDiv.querySelectorAll(".nym-msg:not(.nym-loading)")).slice(1).slice(-30).map(el => ({
      user: el.classList.contains("nym-user"),
      key: el.getAttribute("data-chat"),
      text: el.dataset.raw || el.textContent
    }));
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify({ messages, history: chatHistory })); } catch (e) {}
  }

  function restoreChat() {
    let saved = null;
    try { saved = JSON.parse(sessionStorage.getItem(STORE_KEY)); } catch (e) {}
    if (!saved || !Array.isArray(saved.messages)) return;
    saved.messages.forEach(item => {
      const el = appendMessage("", item.user ? "user" : "bot");
      if (item.key) el.setAttribute("data-chat", item.key);
      else if (item.user) el.textContent = item.text;
      else {
        el.dataset.raw = item.text;
        renderMarkdown(el, item.text);
      }
    });
    if (Array.isArray(saved.history)) {
      saved.history.slice(-10).forEach(item => {
        if (item && (item.role === "user" || item.role === "model") && typeof item.text === "string") {
          chatHistory.push({ role: item.role, text: item.text.slice(0, 600) });
        }
      });
    }
  }

  function appendFixed(key, sender) {
    const div = appendMessage("", sender);
    div.setAttribute("data-chat", key);
    paint(div);
    scrollDown();
    return div;
  }

  const answers = { services: "aServices", portfolio: "aPortfolio", quote: "aQuote", whatsapp: "aWhatsapp" };
  const sendBtn = document.getElementById("nym-chat-send");
  let busy = false;

  document.querySelectorAll(".nym-qbtn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (busy) return;
      busy = true;
      const key = btn.getAttribute("data-key");
      appendFixed(key, "user");
      setTimeout(() => {
        const reply = appendFixed(answers[key], "bot");
        remember("user", btn.textContent);
        remember("model", reply.textContent);
        saveChat();
        busy = false;
      }, 200);
    });
  });

  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text || busy) return;
    busy = true;
    sendBtn.disabled = true;
    appendMessage(text, "user");
    chatInput.value = "";
    const loadingMsg = appendTyping();
    const language = lang();
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 26000);
      let res;
      try {
        res = await fetch(WORKER_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, language, greeted: true, history: chatHistory }),
          signal: controller.signal
        });
      } finally {
        clearTimeout(timeoutId);
      }
      let data = null;
      try {
        data = await res.json();
      } catch (_) {
        data = null;
      }
      if (res.ok && data && typeof data.reply === "string" && data.reply.trim()) {
        loadingMsg.dataset.raw = data.reply;
        renderMarkdown(loadingMsg, data.reply);
        remember("user", text);
        remember("model", data.reply);
      } else {
        // Keep the user's message available so they can retry without retyping.
        chatInput.value = text;
        loadingMsg.textContent = "";
        loadingMsg.setAttribute("data-chat", "noReply");
        paint(loadingMsg);
      }
    } catch (err) {
      // Network/CORS/timeout failures should never discard the user's message.
      chatInput.value = text;
      loadingMsg.textContent = "";
      loadingMsg.setAttribute("data-chat", "netError");
      paint(loadingMsg);
    } finally {
      loadingMsg.classList.remove("nym-loading");
      busy = false;
      sendBtn.disabled = false;
      saveChat();
      scrollDown();
    }
  });

  new MutationObserver(localise).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  restoreChat();
  localise();
})();
