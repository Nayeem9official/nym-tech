/* NYM AI Assistant Widget — Premium Dark + Gradient + Soft Glow
   NYM TECH | Midnight Navy · Electric Blue · Electric Purple */
(function () {
  const WORKER_URL = "https://nym-tech-ai.md-nayeem9official-cd2.workers.dev/";
  const WHATSAPP_NUMBER = "8801806240910";

  // ---------- CSS (Dark + Gradient + Soft Glow) ----------
  const css = `
  #nym-chat-widget {
    position: fixed; bottom: 85px; right: 22px; z-index: 9999;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'DM Sans', sans-serif;
  }
  #nym-chat-toggle {
    width: 48px; height: 60px; border-radius: 50%;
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
  #nym-chat-header span::before { content: "● "; color: #34d399; }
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
    #nym-chat-box { width: calc(100vw - 24px); right: 12px; bottom: 84px; height: 76vh; }
    #nym-chat-toggle { right: 12px; bottom: 12px; }
  }
  `;

  // ---------- HTML ----------
  const html = `
  <div id="nym-chat-widget">
    <div id="nym-chat-box">
      <div id="nym-chat-header">
        <div>
          <h4>NYM AI</h4>
          <span>Online | NYM TECH Virtual Assistant</span>
        </div>
        <button id="nym-chat-close" aria-label="Close chat">&times;</button>
      </div>
      <div id="nym-chat-messages">
        <div class="nym-msg nym-bot">আসসালামু আলাইকুম! 👋 আমি <b>NYM AI</b>, NYM TECH-এর ভার্চুয়াল অ্যাসিস্ট্যান্ট। আপনার ব্যবসার জন্য ওয়েবসাইট, ই-কমার্স বা কাস্টম সফটওয়্যার তৈরিতে কীভাবে সাহায্য করতে পারি?</div>
      </div>
      <div id="nym-quick-btns">
        <button class="nym-qbtn" data-key="services">🛠 সার্ভিস সমূহ</button>
        <button class="nym-qbtn" data-key="portfolio">💼 লাইভ পোর্টফোলিও</button>
        <button class="nym-qbtn" data-key="quote">🚀 প্রজেক্ট শুরু করুন</button>
        <button class="nym-qbtn" data-key="whatsapp">💬 WhatsApp</button>
      </div>
      <form id="nym-chat-form">
        <input type="text" id="nym-chat-input" placeholder="আপনার প্রশ্ন লিখুন..." autocomplete="off" required />
        <button type="submit" id="nym-chat-send">Send</button>
      </form>
    </div>
    <button id="nym-chat-toggle" aria-label="Open NYM AI Chat">💬</button>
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

  const quickReplies = {
    services: "আমাদের প্রধান সার্ভিসসমূহ:\n1. Business & Agency Website\n2. E-Commerce Store\n3. Custom Web App (SaaS, POS, Restaurant)\n4. Business Management Software\n\nআপনি কোন ধরনের প্রজেক্ট বানাতে আগ্রহী?",
    portfolio: "আমাদের সাম্প্রতিক লাইভ ডেমো প্রজেক্টসমূহ:\n• MarketFlow (Multi-Vendor SaaS)\n• DineFlow (Restaurant QR App)\n• Moniria Enterprise (Business System)\n• SchoolHub (Student Toolkit)\n\nবিস্তারিত দেখতে পেজের Portfolio সেকশন দেখুন!",
    quote: "দারুণ! আপনার প্রজেক্টের আইডিয়াটি সংক্ষেপে লিখুন (যেমন: কী ধরনের ওয়েবসাইট/অ্যাপ, কী কী ফিচার লাগবে এবং আনুমানিক বাজেট)—আমি আপনাকে সেরা সমাধানটি সাজেস্ট করছি।",
    whatsapp: `সরাসরি কথা বলতে ও অর্ডার কনফার্ম করতে নিচের লিংকে ক্লিক করুন:\n👉 <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener">WhatsApp-এ মেসেজ পাঠান</a>`
  };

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

  document.querySelectorAll(".nym-qbtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-key");
      appendMessage(btn.textContent, "user");
      setTimeout(() => appendMessage(quickReplies[key], "bot", key === "whatsapp"), 200);
    });
  });

  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    appendMessage(text, "user");
    chatInput.value = "";
    const loadingMsg = appendMessage("টাইপ করছে...", "bot");
    try {
      const res = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });
      const data = await res.json();
      loadingMsg.textContent = data.reply || "দুঃখিত, উত্তর পাওয়া যায়নি। দয়া করে Contact সেকশন বা WhatsApp ব্যবহার করুন।";
    } catch (err) {
      loadingMsg.textContent = "নেটওয়ার্ক সমস্যার কারণে AI সংযুক্ত হতে পারেনি। সরাসরি যোগাযোগের জন্য নিচের 'WhatsApp' বাটনে ক্লিক করুন।";
    }
  });
})();
