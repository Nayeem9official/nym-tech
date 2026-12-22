(() => {
  const WA_NUMBER = '8801806240910';
  const serviceData = {
    business: { name:'Business Website', icon:'🌐', desc:'ব্যবসা বা প্রতিষ্ঠানের পরিচিতিমূলক ওয়েবসাইট', types:['দোকান / পাইকারি ব্যবসা','পোল্ট্রি / ফার্ম','কোম্পানি / কর্পোরেট অফিস','ফ্রিল্যান্সার / ব্যক্তিগত ব্র্যান্ড','সেবা প্রদানকারী প্রতিষ্ঠান','অন্যান্য ব্যবসা'], packages:[['Starter','প্রাথমিক অনলাইন পরিচিতি'],['Professional','বিস্তারিত ও সমৃদ্ধ ওয়েবসাইট'],['Custom','নিজের প্রয়োজন অনুযায়ী']], features:['আধুনিক মোবাইল-ফ্রেন্ডলি ডিজাইন','হোম, আমাদের সম্পর্কে ও সার্ভিস পেজ','পণ্য / কাজ / পোর্টফোলিও প্রদর্শন','যোগাযোগ ও ইনকোয়ারি ফর্ম','WhatsApp যোগাযোগ বাটন','SEO-এর প্রাথমিক সেটআপ','নিজস্ব ডোমেইন সংযুক্তি','গ্যালারি / ছবি বিভাগ'], presets:[['আধুনিক মোবাইল-ফ্রেন্ডলি ডিজাইন','হোম, আমাদের সম্পর্কে ও সার্ভিস পেজ','যোগাযোগ ও ইনকোয়ারি ফর্ম'],['আধুনিক মোবাইল-ফ্রেন্ডলি ডিজাইন','হোম, আমাদের সম্পর্কে ও সার্ভিস পেজ','পণ্য / কাজ / পোর্টফোলিও প্রদর্শন','যোগাযোগ ও ইনকোয়ারি ফর্ম','WhatsApp যোগাযোগ বাটন','SEO-এর প্রাথমিক সেটআপ'],[]] },
    ecommerce: { name:'E-commerce Website', icon:'🛒', desc:'অনলাইনে পণ্য প্রদর্শন ও অর্ডার গ্রহণ', types:['পোশাক / ফ্যাশন','ইলেকট্রনিক্স','কসমেটিকস','খাদ্য / মুদি পণ্য','ফার্মেসি / মেডিকেল স্টোর','অন্যান্য পণ্য ব্যবসা'], packages:[['Starter','পণ্য প্রদর্শন ও অর্ডারের শুরু'],['Professional','সম্পূর্ণ অনলাইন শপের অভিজ্ঞতা'],['Custom','বিশেষ বিক্রয় প্রক্রিয়া']], features:['পণ্য ও ক্যাটাগরি প্রদর্শন','পণ্যের ছবি, দাম ও বিবরণ','কার্ট ও অর্ডার ব্যবস্থা','অ্যাডমিন প্যানেল থেকে পণ্য পরিচালনা','অর্ডার স্ট্যাটাস ব্যবস্থাপনা','স্টক / ইনভেন্টরি ব্যবস্থাপনা','ক্যাশ অন ডেলিভারি','bKash / Nagad পেমেন্ট ইন্টিগ্রেশন (প্রযোজ্য শর্তসাপেক্ষে)','ডেলিভারি চার্জ / এলাকা সেটিং','কুপন / ডিসকাউন্ট ব্যবস্থা'], presets:[['পণ্য ও ক্যাটাগরি প্রদর্শন','পণ্যের ছবি, দাম ও বিবরণ','অর্ডার স্ট্যাটাস ব্যবস্থাপনা'],['পণ্য ও ক্যাটাগরি প্রদর্শন','পণ্যের ছবি, দাম ও বিবরণ','কার্ট ও অর্ডার ব্যবস্থা','অ্যাডমিন প্যানেল থেকে পণ্য পরিচালনা','অর্ডার স্ট্যাটাস ব্যবস্থাপনা','ক্যাশ অন ডেলিভারি'],[]] },
    education: { name:'Education Website', icon:'🎓', desc:'স্কুল, কোচিং ও শিক্ষা প্রতিষ্ঠানের ওয়েবসাইট', types:['স্কুল','কলেজ','কোচিং সেন্টার','মাদ্রাসা','ট্রেনিং / শিক্ষা প্রতিষ্ঠান','অন্যান্য'], packages:[['Starter','প্রতিষ্ঠানের পরিচিতি'],['Professional','তথ্য ও যোগাযোগভিত্তিক পূর্ণ ওয়েবসাইট'],['Custom','বিশেষ শিক্ষা-সংক্রান্ত প্রয়োজন']], features:['প্রতিষ্ঠানের পরিচিতি ও ইতিহাস','ভর্তি / ভর্তি-সংক্রান্ত তথ্য','শিক্ষক ও কর্মীদের পরিচিতি','নোটিশ ও ইভেন্ট বিভাগ','ক্লাস / কোর্সের তথ্য','ফটো গ্যালারি','অনলাইন ইনকোয়ারি ফর্ম','WhatsApp যোগাযোগ','শিক্ষার্থী লগইন / পোর্টাল (কাস্টম কাজ)'], presets:[['প্রতিষ্ঠানের পরিচিতি ও ইতিহাস','ভর্তি / ভর্তি-সংক্রান্ত তথ্য','যোগাযোগ ও ইনকোয়ারি ফর্ম'],['প্রতিষ্ঠানের পরিচিতি ও ইতিহাস','ভর্তি / ভর্তি-সংক্রান্ত তথ্য','শিক্ষক ও কর্মীদের পরিচিতি','নোটিশ ও ইভেন্ট বিভাগ','ক্লাস / কোর্সের তথ্য','ফটো গ্যালারি','অনলাইন ইনকোয়ারি ফর্ম'],[]] },
    management: { name:'Management System', icon:'📊', desc:'দৈনন্দিন কাজ, হিসাব ও তথ্য ব্যবস্থাপনা', types:['পোল্ট্রি ফার্ম / ফিড ব্যবসা','মুদি / পাইকারি দোকান','ফার্মেসি / মেডিকেল স্টোর','ট্রেডিং / ডিস্ট্রিবিউশন','কোম্পানি / অফিস','অন্যান্য ব্যবসা'], packages:[['Starter','প্রয়োজনীয় রেকর্ড ও হিসাব'],['Professional','বিস্তারিত ব্যবস্থাপনা ও রিপোর্ট'],['Custom','নিজস্ব কাজের ধারা অনুযায়ী']], features:['ড্যাশবোর্ড ও সারসংক্ষেপ','দৈনিক বিক্রয় ও ক্রয় হিসাব','স্টক / পণ্য ব্যবস্থাপনা','কাস্টমার / সাপ্লায়ার বকেয়া খাতা','দৈনিক খরচের হিসাব','লাভ-ক্ষতির রিপোর্ট','একাধিক ব্যবহারকারী ও আলাদা অ্যাকাউন্ট','পার্টনার / শেয়ার হিসাব','PDF / Excel রিপোর্ট ও ব্যাকআপ','ডেটাবেস / ক্লাউড সিঙ্ক'], presets:[['ড্যাশবোর্ড ও সারসংক্ষেপ','দৈনিক বিক্রয় ও ক্রয় হিসাব','দৈনিক খরচের হিসাব'],['ড্যাশবোর্ড ও সারসংক্ষেপ','দৈনিক বিক্রয় ও ক্রয় হিসাব','স্টক / পণ্য ব্যবস্থাপনা','কাস্টমার / সাপ্লায়ার বকেয়া খাতা','দৈনিক খরচের হিসাব','লাভ-ক্ষতির রিপোর্ট','PDF / Excel রিপোর্ট ও ব্যাকআপ'],[]] },
    custom: { name:'Custom Web App', icon:'⚙️', desc:'আপনার নির্দিষ্ট কাজের জন্য কাস্টম ওয়েব অ্যাপ', types:['ব্যবসা পরিচালনা','হিসাব / ফাইন্যান্স','শিক্ষা / প্রশিক্ষণ','সেবা / বুকিং','অফিস / টিম ব্যবস্থাপনা','অন্যান্য আইডিয়া'], packages:[['Starter','মূল কাজের কার্যকর সংস্করণ'],['Professional','বর্ধিত ফিচার ও ব্যবহারকারী'],['Custom','সম্পূর্ণ কাস্টম পরিকল্পনা']], features:['ইউজার লগইন ও অ্যাকাউন্ট','অ্যাডমিন ড্যাশবোর্ড','ডেটা সংরক্ষণ ও ব্যবস্থাপনা','একাধিক ব্যবহারকারীর ভূমিকা','সার্চ / ফিল্টার','রিপোর্ট ও ডেটা এক্সপোর্ট','নোটিফিকেশন','ডেটাবেস / ক্লাউড সিঙ্ক','API / থার্ড-পার্টি ইন্টিগ্রেশন'], presets:[['ইউজার লগইন ও অ্যাকাউন্ট','অ্যাডমিন ড্যাশবোর্ড','ডেটা সংরক্ষণ ও ব্যবস্থাপনা'],['ইউজার লগইন ও অ্যাকাউন্ট','অ্যাডমিন ড্যাশবোর্ড','ডেটা সংরক্ষণ ও ব্যবস্থাপনা','একাধিক ব্যবহারকারীর ভূমিকা','সার্চ / ফিল্টার','রিপোর্ট ও ডেটা এক্সপোর্ট'],[]] },
    maintenance: { name:'Website Maintenance', icon:'🛠️', desc:'বিদ্যমান ওয়েবসাইটের আপডেট ও রক্ষণাবেক্ষণ', types:['Business Website','E-commerce Website','Education Website','Web App / System','অন্যান্য'], packages:[['এককালীন কাজ','নির্দিষ্ট সমস্যা / আপডেট'],['মাসিক রক্ষণাবেক্ষণ','নিয়মিত দেখভাল'],['Custom','প্রয়োজন অনুযায়ী']], features:['ছোটখাটো বাগ ফিক্স','টেক্সট / ছবি / কনটেন্ট আপডেট','ডিজাইন ও লেআউট পরিবর্তন','ওয়েবসাইট স্পিড অপটিমাইজেশন','নিরাপত্তা ও ব্যাকআপ পর্যালোচনা','মোবাইল রেসপন্সিভ সমস্যা সমাধান','নিয়মিত আপডেট ও টেকনিক্যাল সহায়তা'], presets:[['ছোটখাটো বাগ ফিক্স','টেক্সট / ছবি / কনটেন্ট আপডেট'],['ছোটখাটো বাগ ফিক্স','টেক্সট / ছবি / কনটেন্ট আপডেট','ওয়েবসাইট স্পিড অপটিমাইজেশন','নিরাপত্তা ও ব্যাকআপ পর্যালোচনা','নিয়মিত আপডেট ও টেকনিক্যাল সহায়তা'],[]] }
  };
  const $ = (id) => document.getElementById(id);
  const form = $('smartOrderForm');
  if (!form) return;
  let step = 1;
  const selected = new Set();
  const detailState = {};
  const query = new URLSearchParams(location.search);
  const requestedPackage = query.get('package');
  const packagePreference = requestedPackage === 'starter' ? 'Starter' : (requestedPackage === 'business' || requestedPackage === 'system' ? 'Professional' : null);
  const headings = ['আপনার প্রয়োজনীয় সার্ভিস বেছে নিন','সার্ভিস অনুযায়ী বিস্তারিত নির্বাচন','যোগাযোগ ও প্রজেক্টের তথ্য','অর্ডারটি পর্যালোচনা করুন'];
  const stepNames = ['সার্ভিস নির্বাচন','প্যাকেজ ও ফিচার','যোগাযোগের তথ্য','অর্ডার নিশ্চিতকরণ'];
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const selectedNames = () => [...selected].map(k => serviceData[k].name);

  function renderDetails() {
    const host = $('serviceDetails');
    host.innerHTML = [...selected].map(key => {
      const d=serviceData[key], state=detailState[key] || (detailState[key]={package:'Professional',features:[...d.presets[1]],type:'',url:''});
      const packageHtml=d.packages.map(([name,desc],i)=>`<label class="package-option"><input type="radio" name="pkg-${key}" value="${i}" ${state.package===name?'checked':''}><span><strong>${esc(name)}</strong><small>${esc(desc)}</small></span></label>`).join('');
      const features=d.features.map((feature,i)=>`<label class="feature-option"><input type="checkbox" data-feature="${i}" ${state.features.includes(feature)?'checked':''}><span>${esc(feature)}</span></label>`).join('');
      const typeOptions=d.types.map(t=>`<option ${state.type===t?'selected':''}>${esc(t)}</option>`).join('');
      const extra=key==='maintenance'?`<div class="form-group full"><label class="order-field-label" for="site-${key}">বর্তমান ওয়েবসাইটের লিংক</label><input class="form-input" id="site-${key}" data-detail-url="${key}" type="url" placeholder="https://example.com" value="${esc(state.url||'')}"></div>`:'';
      const ownership=(key==='management'||key==='custom')?`<div class="form-group full"><label class="order-field-label" for="owner-${key}">ব্যবহার / মালিকানার ধরন</label><select class="form-input" id="owner-${key}" data-detail-owner="${key}"><option value="">নির্বাচন করুন</option><option ${state.ownership==='একক মালিক'?'selected':''}>একক মালিক</option><option ${state.ownership==='পার্টনারশিপ / যৌথ ব্যবসা'?'selected':''}>পার্টনারশিপ / যৌথ ব্যবসা</option><option ${state.ownership==='একাধিক কর্মী / ব্যবহারকারী'?'selected':''}>একাধিক কর্মী / ব্যবহারকারী</option><option ${state.ownership==='প্রতিষ্ঠান / সংস্থা'?'selected':''}>প্রতিষ্ঠান / সংস্থা</option></select></div>`:'';
      return `<article class="service-detail-card" data-service-card="${key}"><div class="service-detail-head"><span class="service-detail-icon">${d.icon}</span><div><h3>${d.name}</h3><p>${d.desc}</p></div></div><div class="detail-fields"><div class="form-group"><label class="order-field-label" for="type-${key}">${key==='maintenance'?'ওয়েবসাইটের ধরন':'প্রতিষ্ঠান / কাজের ধরন'}</label><select class="form-input" id="type-${key}" data-detail-type="${key}"><option value="">নির্বাচন করুন</option>${typeOptions}</select></div>${extra}${ownership}</div><span class="order-field-label">আপনার প্যাকেজ বেছে নিন</span><div class="package-grid">${packageHtml}</div><div class="feature-toolbar"><span class="order-field-label">যে ফিচারগুলো প্রয়োজন</span><div class="feature-actions"><button type="button" data-select-all="${key}">সব নির্বাচন</button><button type="button" data-clear-all="${key}">বাতিল</button></div></div><div class="feature-grid">${features}</div></article>`;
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
  function updateSummary(){
    const host=$('liveSummary');
    if(!selected.size){host.innerHTML='<p class="summary-empty">সার্ভিস নির্বাচন করলে আপনার অর্ডারের সারাংশ এখানে দেখা যাবে।</p>';return;}
    host.innerHTML=[...selected].map(k=>{const d=serviceData[k],s=detailState[k]||{};return `<div class="summary-service"><strong>${d.icon} ${d.name}</strong><small>প্যাকেজ: ${esc(s.package||'নির্বাচন হয়নি')}<br>ফিচার: ${(s.features||[]).length}টি নির্বাচিত${s.type?'<br>ধরন: '+esc(s.type):''}${s.ownership?'<br>মালিকানা: '+esc(s.ownership):''}</small></div>`;}).join('');
  }
  function renderFinalSummary(){
    const val=id=>$(id).value.trim();
    const blocks=[...selected].map(k=>{const d=serviceData[k],s=detailState[k]||{};return `<div class="final-summary-block"><h3>${d.icon} ${d.name}</h3><p><b>ধরন:</b> ${esc(s.type||'উল্লেখ করা হয়নি')}</p><p><b>প্যাকেজ:</b> ${esc(s.package||'উল্লেখ করা হয়নি')}</p>${s.ownership?`<p><b>মালিকানা / ব্যবহার:</b> ${esc(s.ownership)}</p>`:''}<p><b>ফিচার:</b></p><ul>${(s.features||[]).length?s.features.map(f=>`<li>${esc(f)}</li>`).join(''):'<li>এখনো কোনো ফিচার নির্বাচন করা হয়নি</li>'}</ul>${s.url?`<p><b>ওয়েবসাইট:</b> ${esc(s.url)}</p>`:''}</div>`;}).join('');
    const contact=`<div class="final-summary-block"><h3>যোগাযোগ ও প্রজেক্ট</h3><p><b>নাম:</b> ${esc(val('clientName'))}</p><p><b>প্রতিষ্ঠান:</b> ${esc(val('orgName')||'উল্লেখ করা হয়নি')}</p><p><b>WhatsApp:</b> ${esc(val('clientPhone'))}</p><p><b>ইমেইল:</b> ${esc(val('clientEmail')||'দেওয়া হয়নি')}</p><p><b>বাজেট:</b> ${esc(val('budget'))}</p><p><b>সময়সীমা:</b> ${esc(val('timeline'))}</p>${val('referenceUrl')?`<p><b>রেফারেন্স:</b> ${esc(val('referenceUrl'))}</p>`:''}${val('extraNote')?`<p><b>অতিরিক্ত নির্দেশনা:</b> ${esc(val('extraNote'))}</p>`:''}</div>`;
    $('finalSummary').innerHTML=blocks+contact;
  }
  function setStep(n){step=n;document.querySelectorAll('.order-step').forEach(el=>el.classList.toggle('active',Number(el.dataset.step)===step));$('stepKicker').textContent=`ধাপ ${step} / ৪ · ${stepNames[step-1]}`;$('stepHeading').textContent=headings[step-1];$('stepPercent').textContent=`${step*25}%`;$('progressFill').style.width=`${step*25}%`;$('backStep').disabled=step===1;$('nextStep').hidden=step===4;$('sendOrder').hidden=step!==4;if(step===4)renderFinalSummary();document.querySelector('.order-main-card').scrollIntoView({behavior:'smooth',block:'start'});}
  function validateStep(){
    if(step===1){if(!selected.size){$('serviceError').textContent='অনুগ্রহ করে অন্তত একটি সার্ভিস নির্বাচন করুন।';return false;}$('serviceError').textContent='';return true;}
    if(step===2){const missing=[...selected].filter(k=>!detailState[k]?.type);if(missing.length){const first=document.querySelector(`[data-service-card="${missing[0]}"]`);first?.scrollIntoView({behavior:'smooth',block:'center'});const select=first?.querySelector('[data-detail-type]');select?.focus();if(select)select.style.borderColor='#dc2626';return false;}return true;}
    if(step===3){const name=$('clientName'),phone=$('clientPhone');if(!name.value.trim()){name.focus();$('contactError').textContent='আপনার নাম লিখুন।';return false;}const digits=phone.value.replace(/\D/g,'');if(digits.length<10||digits.length>15){phone.focus();$('contactError').textContent='সঠিক WhatsApp নম্বর লিখুন।';return false;}if($('clientEmail').value && !$('clientEmail').checkValidity()){$('clientEmail').focus();$('contactError').textContent='সঠিক ইমেইল ঠিকানা লিখুন।';return false;}$('contactError').textContent='';return true;}
    return true;
  }
  document.querySelectorAll('input[name="service"]').forEach(cb=>cb.addEventListener('change',()=>{const key=cb.value;if(cb.checked){selected.add(key);const d=serviceData[key];detailState[key] ||= {package:packagePreference||'Professional',features:[...(d.presets[packagePreference==='Starter'?0:1]||[])],type:'',url:'',ownership:''};}else{selected.delete(key);delete detailState[key];}updateSummary();}));
  $('nextStep').addEventListener('click',()=>{if(!validateStep())return;if(step===1)renderDetails();if(step<4)setStep(step+1);});
  $('backStep').addEventListener('click',()=>{if(step>1)setStep(step-1);});
  form.addEventListener('submit',e=>{
    e.preventDefault();if(step!==4||!validateStep())return;
    const v=id=>$(id).value.trim();
    const lines=['আসসালামু আলাইকুম! NYM TECH-এ আমি একটি প্রজেক্টের অর্ডার দিতে চাই।','',`👤 নাম: ${v('clientName')}`,`🏢 প্রতিষ্ঠান: ${v('orgName')||'উল্লেখ করা হয়নি'}`,`📱 WhatsApp: ${v('clientPhone')}`,`📧 ইমেইল: ${v('clientEmail')||'দেওয়া হয়নি'}`,'','📌 নির্বাচিত সার্ভিস:'];
    [...selected].forEach(k=>{const d=serviceData[k],s=detailState[k]||{};lines.push('',`${d.icon} ${d.name}`,`• ধরন: ${s.type||'উল্লেখ করা হয়নি'}`,`• প্যাকেজ: ${s.package||'উল্লেখ করা হয়নি'}`,...(s.ownership?[`• মালিকানা / ব্যবহার: ${s.ownership}`]:[]),'• ফিচার:',...(s.features||[]).map(f=>`  - ${f}`));if(s.url)lines.push(`• ওয়েবসাইট: ${s.url}`);});
    lines.push('',`💰 বাজেট: ${v('budget')}`,`🗓️ সময়সীমা: ${v('timeline')}`);if(v('referenceUrl'))lines.push(`🔗 রেফারেন্স: ${v('referenceUrl')}`);if(v('extraNote'))lines.push(`📝 অতিরিক্ত নির্দেশনা: ${v('extraNote')}`);lines.push('','ধন্যবাদ।');
    const url=`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    const win=window.open(url,'_blank');if(win)win.opener=null;else window.location.href=url;
  });
  // Support links from service cards and the package page.
  const requested=query.get('service');
  if(requested && serviceData[requested]){const cb=document.querySelector(`input[name="service"][value="${requested}"]`);if(cb){cb.checked=true;cb.dispatchEvent(new Event('change'));}}
  updateSummary();setStep(1);
})();
