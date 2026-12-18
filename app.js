(function () {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("id") || "west-capital";
  const prospects = window.PROSPECTS || {};
  const data = prospects[slug] || prospects[Object.keys(prospects)[0]];
  if (!data) return;

  let lang = "ar";
  let currency = "EGP";
  let activeFilter = "all";
  let selectedUnit = data.units[0];
  let currentPrice = selectedUnit.price;
  let currentDpPercent = data.defaultDp || 10;
  let currentYears = data.defaultYears || 8;

  const rates = {
    EGP: { factor: 1, ar: "ج.م", en: "EGP" },
    SAR: { factor: 0.078, ar: "ر.س", en: "SAR" },
    AED: { factor: 0.076, ar: "د.إ", en: "AED" }
  };
  const currencyOrder = ["EGP", "SAR", "AED"];

  const i18n = {
    ar: {
      navFeatures: "مميزات المشروع",
      navUnits: "أنواع الوحدات",
      navPayment: "خطط الدفع",
      navLocation: "الموقع",
      headerCta: "احجز وحدتك",
      heroBuy: "سجل اهتمامك دلوقتي",
      heroCalc: "احسب قسطك بنفسك",
      startPriceLabel: "إبتداءً من",
      paymentLabel: "خطة الدفع",
      areaLabel: "المساحات",
      deliveryLabel: "ميعاد التسليم",
      featuresKicker: "مميزات المشروع",
      featuresPrefix: "إيه اللي بيميز ",
      unitsKicker: "اختار اللي يناسب حياتك",
      unitsTitle: "أنواع الوحدات",
      filterAll: "الكل",
      filterApt: "شقق",
      filterDuplex: "دوبلكس وبنتهاوس",
      filterVilla: "تاون هاوس وفيلات",
      interestedBtn: "أنا مهتم",
      calcKicker: "خطة الدفع",
      calcTitle: "اختار خطة الدفع اللي تريحك",
      calcSub: "عدّل السعر ونسبة المقدم وعدد السنين، وشوف قسطك التقريبي فوراً قبل ما تكلمنا.",
      unitPriceLabel: "سعر الوحدة",
      dpPercentLabel: "نسبة المقدم",
      yearsLabel: "سنين التقسيط",
      selectedUnitLabel: "الوحدة اللي اخترتها",
      dpAmountLabel: "المقدم عند التعاقد",
      monthlyLabel: "القسط الشهري",
      quarterlyLabel: "القسط الربع سنوي",
      sendPlanBtn: "ابعتلي التفاصيل على واتساب",
      disclaimer: "الأرقام تقريبية بدون فوائد، والتفاصيل النهائية حسب جدول التوافر وقت الحجز.",
      locKicker: "خريطة الموقع",
      locPrefix: "إزاي توصل لـ ",
      locSub: "موقع استراتيجي يبعدك عن الدوشة ويخليك قريب من أهم المحاور والخدمات.",
      locCta: "اطلب اللوكيشن على واتساب",
      cbKicker: "طلب إعادة الاتصال",
      cbTitle: "سجل بياناتك وهنكلمك خلال 24 ساعة",
      cbSub: "سيبلنا اسمك ورقمك ونوع الوحدة اللي بتدور عليها، وفريقنا هيبعتلك الأسعار المتاحة وخطة السداد اللي تناسبك.",
      cbFirst: "الاسم الأول",
      cbLast: "اسم العيلة",
      cbPhone: "رقم الموبايل / واتساب",
      cbSubmit: "ابعت الطلب على واتساب",
      ftLinks: "روابط سريعة",
      ftContact: "تواصل معانا",
      toggle: "EN",
      yearsUnit: "سنين",
      previewNote: "نسخة معاينة خاصة — جاهزة للتعديل على أي مشروع شغالين عليه دلوقتي"
    },
    en: {
      navFeatures: "Highlights",
      navUnits: "Unit Types",
      navPayment: "Payment Plans",
      navLocation: "Location",
      headerCta: "Book Now",
      heroBuy: "Register Interest",
      heroCalc: "Calculate Installments",
      startPriceLabel: "Starting From",
      paymentLabel: "Payment Plan",
      areaLabel: "Built-Up Area",
      deliveryLabel: "Delivery",
      featuresKicker: "Project Highlights",
      featuresPrefix: "What Makes ",
      unitsKicker: "Tailored To Your Lifestyle",
      unitsTitle: "Unit Types",
      filterAll: "All",
      filterApt: "Apartments",
      filterDuplex: "Duplex & Penthouse",
      filterVilla: "Townhouses & Villas",
      interestedBtn: "I'm Interested",
      calcKicker: "Payment Schedule",
      calcTitle: "Choose The Plan That Suits You",
      calcSub: "Adjust price, down payment, and years to preview your installments before reaching out.",
      unitPriceLabel: "Unit Price",
      dpPercentLabel: "Down Payment",
      yearsLabel: "Installment Years",
      selectedUnitLabel: "Selected Unit",
      dpAmountLabel: "Due at Contract",
      monthlyLabel: "Monthly Installment",
      quarterlyLabel: "Quarterly Installment",
      sendPlanBtn: "Send Plan on WhatsApp",
      disclaimer: "Estimates assume zero-interest equal installments subject to live availability.",
      locKicker: "Location Map",
      locPrefix: "How To Reach ",
      locSub: "A strategic address that keeps you away from the noise and minutes from key landmarks.",
      locCta: "Request Location Pin on WhatsApp",
      cbKicker: "Request a Callback",
      cbTitle: "Leave Your Details — We'll Call Within 24 Hours",
      cbSub: "Tell us your preferred unit and our team will share live availability and payment plans.",
      cbFirst: "First Name",
      cbLast: "Last Name",
      cbPhone: "Mobile / WhatsApp Number",
      cbSubmit: "Send Request on WhatsApp",
      ftLinks: "Quick Links",
      ftContact: "Contact Us",
      toggle: "عربي",
      yearsUnit: "Years",
      previewNote: "Private preview — ready to customize for any active project"
    }
  };

  function fmt(egpAmount) {
    const r = rates[currency];
    const converted = egpAmount * r.factor;
    return `${Math.round(converted).toLocaleString("en-US")} ${r[lang]}`;
  }

  function formatPhone(raw) {
    const d = (raw || "").replace(/[^0-9]/g, "");
    if (d.startsWith("20") && d.length === 12) {
      return `+20 ${d.slice(2, 5)} ${d.slice(5, 8)} ${d.slice(8)}`;
    }
    return `+${d}`;
  }

  function waUrl(text) {
    const cleanPhone = (data.whatsapp || "").replace(/[^0-9]/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  }

  function renderText() {
    const t = i18n[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.getElementById("page-title").textContent = `${data.compound[lang]} | ${data.agency[lang]}`;
    document.getElementById("agency-name").textContent = data.agency[lang];
    document.getElementById("compound-location").textContent = data.location[lang];
    document.getElementById("compound-name").textContent = data.compound[lang];
    document.getElementById("compound-tagline").textContent = data.tagline[lang];
    document.getElementById("hero-img").src = data.heroImage || "assets/pool.jpg";

    document.getElementById("stat-price").textContent = fmt(data.stats.startPrice);
    document.getElementById("stat-plan").textContent = `${data.stats.downPayment[lang]} / ${data.stats.years[lang]}`;
    document.getElementById("stat-area").textContent = data.areaRange[lang];
    document.getElementById("stat-delivery").textContent = data.stats.delivery[lang];

    document.getElementById("features-title").textContent =
      lang === "ar"
        ? `${t.featuresPrefix}${data.compound.ar}؟`
        : `${t.featuresPrefix}${data.compound.en} Special?`;

    document.getElementById("loc-title").textContent =
      lang === "ar"
        ? `${t.locPrefix}${data.compound.ar}؟`
        : `${t.locPrefix}${data.compound.en}?`;
    document.getElementById("loc-sub").textContent = t.locSub;

    document.getElementById("loc-wa-btn").href = waUrl(
      lang === "ar"
        ? `أهلاً ${data.agency.ar}، ممكن تبعتلي لوكيشن ${data.compound.ar} على الخريطة؟`
        : `Hi ${data.agency.en}, could you share the location pin for ${data.compound.en}?`
    );

    document.getElementById("lang-toggle").textContent = t.toggle;
    document.getElementById("currency-toggle").textContent = rates[currency][lang];

    document.getElementById("cb-first").placeholder = t.cbFirst;
    document.getElementById("cb-last").placeholder = t.cbLast;
    document.getElementById("cb-phone").placeholder = t.cbPhone;

    document.getElementById("footer-agency").textContent = data.agency[lang];
    document.getElementById("footer-bio").textContent = data.agencyBio[lang];
    document.getElementById("footer-loc").textContent = data.location[lang];
    document.getElementById("footer-copy").textContent =
      lang === "ar"
        ? `© 2026 ${data.agency.ar} — جميع الحقوق محفوظة`
        : `© 2026 ${data.agency.en} — All rights reserved`;

    const phoneEl = document.getElementById("footer-phone");
    phoneEl.textContent = formatPhone(data.whatsapp);
    phoneEl.href = waUrl(
      lang === "ar"
        ? `مساء الخير، مهتم بـ ${data.compound.ar}.`
        : `Hello, I'm interested in ${data.compound.en}.`
    );

    document.getElementById("preview-note").textContent = params.get("live") === "1" ? "" : t.previewNote;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
  }

  function renderHighlights() {
    const grid = document.getElementById("highlights-grid");
    grid.innerHTML = "";
    data.highlights.forEach((h) => {
      const card = document.createElement("article");
      card.className = "hl-card";
      card.innerHTML = `
        <div class="hl-media"><img src="${h.img}" alt="" loading="lazy" /></div>
        <div class="hl-card-body">
          <h3>${h.title[lang]}</h3>
          <p>${h.desc[lang]}</p>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function renderUnits() {
    const t = i18n[lang];
    const grid = document.getElementById("units-grid");
    grid.innerHTML = "";
    const filtered = activeFilter === "all" ? data.units : data.units.filter((u) => u.category === activeFilter);

    filtered.forEach((u) => {
      const card = document.createElement("article");
      card.className = "unit-card";
      card.innerHTML = `
        <div class="unit-media">
          <img src="${u.img}" alt="" loading="lazy" />
          <span class="unit-tag">${u.beds[lang]}</span>
        </div>
        <div class="unit-body">
          <h3>${u.type[lang]}</h3>
          <p class="unit-desc">${u.desc[lang]}</p>
          <div class="unit-meta">
            <span class="unit-area tabular">${u.area[lang]}</span>
            <span class="unit-price tabular">${fmt(u.price)}</span>
          </div>
          <button type="button" class="unit-btn">${t.interestedBtn}</button>
        </div>
      `;
      card.querySelector(".unit-btn").addEventListener("click", () => {
        selectedUnit = u;
        currentPrice = u.price;
        document.getElementById("price-range").value = currentPrice;
        document.getElementById("cb-unit").value = u.type[lang];
        updateCalc();
        document.getElementById("payment").scrollIntoView({ behavior: "smooth" });
      });
      grid.appendChild(card);
    });

    // Populate callback select
    const select = document.getElementById("cb-unit");
    select.innerHTML = "";
    data.units.forEach((u) => {
      const opt = document.createElement("option");
      opt.value = u.type[lang];
      opt.textContent = `${u.type[lang]} (${u.area[lang]})`;
      if (u === selectedUnit) opt.selected = true;
      select.appendChild(opt);
    });
  }

  function renderAccess() {
    const list = document.getElementById("access-list");
    list.innerHTML = "";
    data.access.forEach((a) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span class="access-time tabular">${a.time[lang]}</span>
        <span>${a.place[lang]}</span>
      `;
      list.appendChild(li);
    });
  }

  function updateCalc() {
    const t = i18n[lang];
    const dpAmount = currentPrice * (currentDpPercent / 100);
    const rest = currentPrice - dpAmount;
    const monthly = rest / (currentYears * 12);
    const quarterly = rest / (currentYears * 4);

    document.getElementById("selected-unit-label").textContent = selectedUnit.type[lang];
    document.getElementById("price-display").textContent = fmt(currentPrice);
    document.getElementById("dp-percent-display").textContent = `${currentDpPercent}%`;
    document.getElementById("years-display").textContent = `${currentYears} ${t.yearsUnit}`;
    document.getElementById("dp-amount").textContent = fmt(dpAmount);
    document.getElementById("monthly-amount").textContent = fmt(monthly);
    document.getElementById("quarterly-amount").textContent = fmt(quarterly);
  }

  function setupEvents() {
    const header = document.getElementById("site-header");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const slider = document.getElementById("price-range");
    const minP = Math.min(...data.units.map((u) => u.price));
    const maxP = Math.max(...data.units.map((u) => u.price)) * 1.35;
    slider.min = Math.max(1500000, Math.floor(minP * 0.85));
    slider.max = Math.ceil(maxP);
    slider.value = currentPrice;
    slider.addEventListener("input", (e) => {
      currentPrice = Number(e.target.value);
      updateCalc();
    });

    document.querySelectorAll("#dp-pills .pill").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.dp) === currentDpPercent);
      btn.addEventListener("click", () => {
        document.querySelectorAll("#dp-pills .pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentDpPercent = Number(btn.dataset.dp);
        updateCalc();
      });
    });

    document.querySelectorAll("#years-pills .pill").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.years) === currentYears);
      btn.addEventListener("click", () => {
        document.querySelectorAll("#years-pills .pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentYears = Number(btn.dataset.years);
        updateCalc();
      });
    });

    document.querySelectorAll("#unit-filters .tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#unit-filters .tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeFilter = btn.dataset.filter;
        renderUnits();
      });
    });

    document.getElementById("lang-toggle").addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      renderAll();
    });

    document.getElementById("currency-toggle").addEventListener("click", () => {
      const idx = (currencyOrder.indexOf(currency) + 1) % currencyOrder.length;
      currency = currencyOrder[idx];
      renderText();
      renderUnits();
      updateCalc();
    });

    document.getElementById("calc-wa-btn").addEventListener("click", () => {
      const dp = fmt(currentPrice * (currentDpPercent / 100));
      const monthly = fmt((currentPrice * (1 - currentDpPercent / 100)) / (currentYears * 12));
      const priceStr = fmt(currentPrice);
      const msg =
        lang === "ar"
          ? `أهلاً ${data.agency.ar}، مهتم بـ ${data.compound.ar} (${selectedUnit.type.ar}).\n• السعر: ${priceStr}\n• المقدم (${currentDpPercent}%): ${dp}\n• التقسيط: ${currentYears} سنين (قسط شهري ~${monthly})\nممكن تفاصيل الوحدات المتاحة؟`
          : `Hi ${data.agency.en}, interested in ${data.compound.en} (${selectedUnit.type.en}).\n• Price: ${priceStr}\n• Down (${currentDpPercent}%): ${dp}\n• Term: ${currentYears} years (~${monthly}/mo)\nPlease share live availability.`;
      window.open(waUrl(msg), "_blank", "noopener");
    });

    document.getElementById("callback-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const first = document.getElementById("cb-first").value.trim();
      const last = document.getElementById("cb-last").value.trim();
      const phone = document.getElementById("cb-phone").value.trim();
      const unit = document.getElementById("cb-unit").value;
      const msg =
        lang === "ar"
          ? `أهلاً ${data.agency.ar}، أنا ${first} ${last}.\nرقمي: ${phone}\nمهتم بـ ${data.compound.ar} — نوع الوحدة: ${unit}.\nممكن تكلموني بالأسعار المتاحة وخطط الدفع؟`
          : `Hi ${data.agency.en}, I'm ${first} ${last}.\nPhone: ${phone}\nInterested in ${data.compound.en} — Unit: ${unit}.\nPlease contact me with availability and payment plans.`;
      window.open(waUrl(msg), "_blank", "noopener");
    });
  }

  function renderAll() {
    renderText();
    renderHighlights();
    renderUnits();
    renderAccess();
    updateCalc();
  }

  // Hide empty filter tabs cleanly if a prospect has no units in that category
  document.querySelectorAll("#unit-filters .tab").forEach((btn) => {
    const f = btn.dataset.filter;
    if (f !== "all" && !data.units.some((u) => u.category === f)) {
      btn.style.display = "none";
    }
  });

  renderAll();
  setupEvents();
})();
