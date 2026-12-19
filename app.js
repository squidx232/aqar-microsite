(function () {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("id") || "newcairo-compounds";
  const prospects = window.PROSPECTS || {};
  const data = prospects[slug] || prospects["newcairo-compounds"] || prospects[Object.keys(prospects)[0]];

  if (!data) return;

  let lang = "ar";
  let currency = "EGP"; // EGP | SAR | AED
  let activeFilter = "all";
  let selectedUnit = data.units[0];
  let currentPriceEgp = selectedUnit.price;
  let currentDpPercent = data.defaultDp != null ? data.defaultDp : 10;
  let currentYears = data.defaultYears || 8;

  // Approximate indicative display conversion rates
  const fx = {
    EGP: { rate: 1, ar: "ج.م", en: "EGP", chipAr: "ج.م", chipEn: "EGP" },
    SAR: { rate: 0.075, ar: "ر.س", en: "SAR", chipAr: "ر.س", chipEn: "SAR" },
    AED: { rate: 0.073, ar: "د.إ", en: "AED", chipAr: "د.إ", chipEn: "AED" }
  };

  const i18n = {
    ar: {
      navFeatures: "مميزات المشروع",
      navUnits: "أنواع الوحدات",
      navPayment: "خطط الدفع",
      navLocation: "الموقع",
      headerCta: "احجز دلوقتي",
      heroBuy: "سجل اهتمامك",
      heroCalc: "احسب قسطك",
      startPriceLabel: "إبتداءً من",
      areaLabel: "المساحة بالمتر المربع",
      paymentLabel: "خطة الدفع",
      deliveryLabel: "ميعاد التسليم",
      featuresKicker: "مميزات المشروع",
      featuresTitlePrefix: "إيه اللي بيميز",
      unitsKicker: "الوحدات والأسعار",
      unitsTitle: "أنواع الوحدات",
      filterAll: "الكل",
      filterApt: "شقق",
      filterDuplex: "دوبلكس / إس فيلا",
      filterVilla: "تاون هاوس وفيلات",
      imInterested: "أنا مهتم",
      calcKicker: "خطط الدفع",
      calcTitle: "اختر خطة الدفع اللي تريحك",
      calcSub: "عدّل قيمة الوحدة ونسبة المقدم وعدد السنين عشان تشوف قسطك التقريبي قبل ما تكلمنا.",
      unitPriceLabel: "قيمة الوحدة",
      dpPercentLabel: "الدفعة الأولى (المقدم)",
      yearsLabel: "سنوات التقسيط",
      selectedUnitLabel: "نوع الوحدة",
      dpAmountLabel: "المقدم عند التعاقد",
      monthlyLabel: "القسط الشهري التقديري",
      quarterlyLabel: "القسط الربع سنوي",
      sendPlanBtn: "ابعتلي تفاصيل الخطة على واتساب",
      disclaimer: "الأرقام استرشادية طبقاً للأسعار المعلنة بالسوق — التأكيد النهائي حسب التوافر الفعلي وقت الحجز.",
      locKicker: "خريطة الموقع",
      locTitlePrefix: "كيف تصل إلى",
      locSub: "موقع مربوط بأهم المحاور والطرق الرئيسية عشان توصل بسرعة من أي مكان.",
      locCta: "ابعتلي اللوكيشن على واتساب",
      cbKicker: "طلب إعادة الاتصال",
      cbTitle: "أدخل بياناتك وهنتواصل معاك خلال 24 ساعة",
      cbSub: "سيبلنا اسمك ورقمك والوحدة اللي مهتم بيها، وهنبعتلك آخر الأسعار والبروشور الرسمي على واتساب.",
      cbSubmit: "أنا مهتم — ابعتلي التفاصيل",
      cbFirst: "الاسم الأول",
      cbLast: "اسم العيلة",
      cbPhone: "رقم الموبايل / واتساب",
      ftLinks: "روابط سريعة",
      ftContact: "إتصل بنا",
      yearsWord: "سنين",
      toggleLang: "EN",
      sourceNote: "البيانات والأسعار استرشادية من السوق — معاينة خاصة"
    },
    en: {
      navFeatures: "Highlights",
      navUnits: "Unit Types",
      navPayment: "Payment Plans",
      navLocation: "Location",
      headerCta: "Book Now",
      heroBuy: "Register Interest",
      heroCalc: "Calculate Plan",
      startPriceLabel: "Starting From",
      areaLabel: "Area (sqm)",
      paymentLabel: "Payment Plan",
      deliveryLabel: "Delivery",
      featuresKicker: "Project Highlights",
      featuresTitlePrefix: "What Makes",
      unitsKicker: "Units & Pricing",
      unitsTitle: "Unit Types",
      filterAll: "All",
      filterApt: "Apartments",
      filterDuplex: "Duplex / S-Villa",
      filterVilla: "Townhouse & Villas",
      imInterested: "I'm Interested",
      calcKicker: "Payment Plans",
      calcTitle: "Choose Your Payment Plan",
      calcSub: "Adjust unit price, down payment, and years to estimate your installments before reaching out.",
      unitPriceLabel: "Unit Price",
      dpPercentLabel: "Down Payment",
      yearsLabel: "Installment Years",
      selectedUnitLabel: "Unit Type",
      dpAmountLabel: "Down Payment Due",
      monthlyLabel: "Est. Monthly",
      quarterlyLabel: "Quarterly",
      sendPlanBtn: "Send Plan on WhatsApp",
      disclaimer: "Indicative figures based on published market prices — final quotes confirmed against live inventory.",
      locKicker: "Location Map",
      locTitlePrefix: "How to Reach",
      locSub: "Strategically connected to major axes and key destinations across Greater Cairo.",
      locCta: "Request Location on WhatsApp",
      cbKicker: "Request a Callback",
      cbTitle: "Enter Your Details — We'll Reach You Within 24h",
      cbSub: "Leave your name, mobile, and preferred unit type to receive live availability and the official brochure.",
      cbSubmit: "I'm Interested — Send Details",
      cbFirst: "First Name",
      cbLast: "Last Name",
      cbPhone: "Mobile / WhatsApp Number",
      ftLinks: "Quick Links",
      ftContact: "Contact Us",
      yearsWord: "Years",
      toggleLang: "عربي",
      sourceNote: "Indicative market preview — tailored edition"
    }
  };

  function fmt(egpAmount) {
    const c = fx[currency];
    const val = Math.round(egpAmount * c.rate);
    return `${val.toLocaleString("en-US")} ${c[lang]}`;
  }

  function fmtShort(egpAmount) {
    const c = fx[currency];
    const val = egpAmount * c.rate;
    if (val >= 1000000) {
      const m = (val / 1000000).toFixed(1).replace(/\.0$/, "");
      return lang === "ar" ? `${m} مليون ${c.ar}` : `${m}M ${c.en}`;
    }
    return fmt(egpAmount);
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
    document.getElementById("compound-monogram").textContent = data.monogram || data.compound.en.charAt(0);
    document.getElementById("compound-developer").textContent = data.developer[lang];
    document.getElementById("compound-location").textContent = data.location[lang];
    document.getElementById("compound-name").textContent = data.compound[lang];
    document.getElementById("compound-tagline").textContent = data.tagline[lang];

    document.getElementById("hero-img").src = data.heroImage;
    document.getElementById("hero-img").alt = data.compound[lang];
    document.getElementById("feature-banner-img").src = data.featureImage || data.heroImage;
    document.getElementById("feature-banner-img").alt = data.compound[lang];
    document.getElementById("loc-img").src = data.locationImage || data.heroImage;
    document.getElementById("loc-img").alt = data.location[lang];
    document.querySelector(".location-media").classList.toggle("is-map", !!data.locationIsMap);

    document.getElementById("stat-price").textContent = fmtShort(data.stats.startPrice);
    document.getElementById("stat-area").textContent = data.areaRange[lang];
    document.getElementById("stat-plan").textContent = `${data.stats.downPayment[lang]} / ${data.stats.years[lang]}`;
    document.getElementById("stat-delivery").textContent = data.stats.delivery[lang];

    document.getElementById("features-title").textContent =
      lang === "ar"
        ? `${t.featuresTitlePrefix} ${data.compound.ar}؟`
        : `${t.featuresTitlePrefix} ${data.compound.en} Special?`;
    document.getElementById("project-overview").textContent = data.overview[lang];

    document.getElementById("loc-title").textContent = `${t.locTitlePrefix} ${data.compound[lang]}؟`;
    document.getElementById("loc-sub").textContent = t.locSub;

    document.getElementById("lang-toggle").textContent = t.toggleLang;
    document.getElementById("currency-toggle").textContent = lang === "ar" ? fx[currency].chipAr : fx[currency].chipEn;

    document.getElementById("cb-first").placeholder = t.cbFirst;
    document.getElementById("cb-last").placeholder = t.cbLast;
    document.getElementById("cb-phone").placeholder = t.cbPhone;

    document.getElementById("footer-agency").textContent = data.agency[lang];
    document.getElementById("footer-bio").textContent = data.agencyBio[lang];
    document.getElementById("footer-loc").textContent = data.location[lang];
    document.getElementById("footer-copy").textContent = `© 2026 ${data.agency[lang]}`;
    document.getElementById("source-note").textContent = params.get("live") === "1" ? "" : t.sourceNote;

    const phoneEl = document.getElementById("footer-phone");
    phoneEl.textContent = formatPhone(data.whatsapp);
    const baseWaMsg =
      lang === "ar"
        ? `مساء الخير يا فندم، مهتم بمشروع ${data.compound.ar} ومحتاج تفاصيل الأسعار والتوافر الحالي.`
        : `Hello, I'm interested in ${data.compound.en} and would like the latest prices and availability.`;
    phoneEl.href = waUrl(baseWaMsg);
    document.getElementById("hdr-wa-icon").href = waUrl(baseWaMsg);
    document.getElementById("loc-wa-btn").href = waUrl(
      lang === "ar"
        ? `مساء الخير، ممكن تبعتلي لوكيشن مشروع ${data.compound.ar} على الخريطة؟`
        : `Hello, could you share the location pin for ${data.compound.en}?`
    );

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
  }

  function renderHighlights() {
    const grid = document.getElementById("highlights-grid");
    grid.innerHTML = "";
    data.highlights.forEach((h, i) => {
      const card = document.createElement("div");
      card.className = "mm-card";
      card.innerHTML = `
        <span class="card_number">${String(i + 1).padStart(2, "0")}</span>
        <h3 class="card_title">${h.title[lang]}</h3>
        <p class="card_description">${h.desc[lang]}</p>
      `;
      grid.appendChild(card);
    });
  }

  function renderUnits() {
    const t = i18n[lang];
    const grid = document.getElementById("units-grid");
    grid.innerHTML = "";
    const filtered = activeFilter === "all" ? data.units : data.units.filter((u) => u.category === activeFilter);

    filtered.forEach((unit) => {
      const card = document.createElement("article");
      card.className = "unit-card";
      card.innerHTML = `
        <div class="unit-media">
          <img src="${unit.img}" alt="${unit.type[lang]}" loading="lazy" />
          <span class="unit-tag">${unit.beds[lang]}</span>
        </div>
        <div class="unit-body">
          <h3>${unit.type[lang]}</h3>
          <p class="unit-desc">${unit.desc[lang]}</p>
          <div class="unit-meta">
            <span class="unit-area tabular">${unit.area[lang]}</span>
            <strong class="unit-price tabular">${fmtShort(unit.price)}</strong>
          </div>
          <button type="button" class="unit-btn">${t.imInterested}</button>
        </div>
      `;
      card.querySelector(".unit-btn").addEventListener("click", () => {
        selectedUnit = unit;
        currentPriceEgp = unit.price;
        document.getElementById("price-range").value = currentPriceEgp;
        document.getElementById("cb-unit").value = unit.type.en;
        updateCalc();
        document.getElementById("payment").scrollIntoView({ behavior: "smooth" });
      });
      grid.appendChild(card);
    });

    const select = document.getElementById("cb-unit");
    const prev = select.value;
    select.innerHTML = "";
    data.units.forEach((u) => {
      const opt = document.createElement("option");
      opt.value = u.type.en;
      opt.textContent = `${u.type[lang]} — ${fmtShort(u.price)}`;
      select.appendChild(opt);
    });
    if (prev && Array.from(select.options).some((o) => o.value === prev)) {
      select.value = prev;
    } else if (selectedUnit) {
      select.value = selectedUnit.type.en;
    }
  }

  function renderAccess() {
    const ul = document.getElementById("access-list");
    ul.innerHTML = "";
    data.access.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span class="access-time tabular">${item.time[lang]}</span>
        <span>${item.place[lang]}</span>
      `;
      ul.appendChild(li);
    });
  }

  function updateCalc() {
    const t = i18n[lang];
    const dpEgp = currentPriceEgp * (currentDpPercent / 100);
    const restEgp = currentPriceEgp - dpEgp;
    const monthlyEgp = restEgp / (currentYears * 12);
    const quarterlyEgp = restEgp / (currentYears * 4);

    document.getElementById("selected-unit-label").textContent = selectedUnit.type[lang];
    document.getElementById("price-display").textContent = fmt(currentPriceEgp);
    document.getElementById("dp-percent-display").textContent = `${currentDpPercent}%`;
    document.getElementById("years-display").textContent = `${currentYears} ${t.yearsWord}`;
    document.getElementById("dp-amount").textContent = fmt(dpEgp);
    document.getElementById("monthly-amount").textContent = fmt(monthlyEgp);
    document.getElementById("quarterly-amount").textContent = fmt(quarterlyEgp);
  }

  function setupEvents() {
    const header = document.getElementById("site-header");
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 60);
    });

    const slider = document.getElementById("price-range");
    const minP = Math.min(...data.units.map((u) => u.price));
    const maxP = Math.max(...data.units.map((u) => u.price)) * 1.3;
    slider.min = Math.max(2000000, Math.floor(minP * 0.85));
    slider.max = Math.ceil(maxP);
    slider.value = currentPriceEgp;
    slider.addEventListener("input", (e) => {
      currentPriceEgp = Number(e.target.value);
      updateCalc();
    });

    document.querySelectorAll("#dp-pills .seg").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.dp) === Number(currentDpPercent));
      btn.addEventListener("click", () => {
        document.querySelectorAll("#dp-pills .seg").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentDpPercent = Number(btn.dataset.dp);
        updateCalc();
      });
    });

    document.querySelectorAll("#years-pills .seg").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.years) === Number(currentYears));
      btn.addEventListener("click", () => {
        document.querySelectorAll("#years-pills .seg").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentYears = Number(btn.dataset.years);
        updateCalc();
      });
    });

    document.querySelectorAll("#unit-filters .tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("#unit-filters .tab").forEach((x) => x.classList.remove("active"));
        tab.classList.add("active");
        activeFilter = tab.dataset.filter;
        renderUnits();
      });
    });

    document.getElementById("lang-toggle").addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      renderText();
      renderHighlights();
      renderUnits();
      renderAccess();
      updateCalc();
    });

    document.getElementById("currency-toggle").addEventListener("click", () => {
      const order = ["EGP", "SAR", "AED"];
      currency = order[(order.indexOf(currency) + 1) % order.length];
      renderText();
      renderUnits();
      updateCalc();
    });

    document.getElementById("calc-wa-btn").addEventListener("click", () => {
      const dpEgp = currentPriceEgp * (currentDpPercent / 100);
      const monthlyEgp = (currentPriceEgp - dpEgp) / (currentYears * 12);
      const msg =
        lang === "ar"
          ? `مساء الخير ${data.agency.ar}،\nأنا مهتم بمشروع *${data.compound.ar}* (${selectedUnit.type.ar}).\n• قيمة الوحدة: ${fmt(currentPriceEgp)}\n• المقدم (${currentDpPercent}%): ${fmt(dpEgp)}\n• التقسيط: ${currentYears} سنين (~${fmt(monthlyEgp)} شهرياً)\nممكن تبعتولي التوافر الفعلي وتفاصيل الحجز؟`
          : `Hi ${data.agency.en},\nI'm interested in *${data.compound.en}* (${selectedUnit.type.en}).\n• Price: ${fmt(currentPriceEgp)}\n• Down payment (${currentDpPercent}%): ${fmt(dpEgp)}\n• Term: ${currentYears} years (~${fmt(monthlyEgp)}/month)\nPlease share live availability and booking steps.`;
      window.open(waUrl(msg), "_blank", "noopener");
    });

    document.getElementById("callback-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const first = document.getElementById("cb-first").value.trim();
      const last = document.getElementById("cb-last").value.trim();
      const phone = document.getElementById("cb-phone").value.trim();
      const unitEn = document.getElementById("cb-unit").value;
      const unitObj = data.units.find((u) => u.type.en === unitEn) || selectedUnit;
      const msg =
        lang === "ar"
          ? `مساء الخير ${data.agency.ar}،\nاسمي: ${first} ${last}\nرقمي: ${phone}\nمهتم بـ: *${data.compound.ar}* — ${unitObj.type.ar} (تبدأ من ${fmtShort(unitObj.price)})\nممكن تكلموني وتبعتولي البروشور الرسمي وآخر الأسعار؟`
          : `Hi ${data.agency.en},\nName: ${first} ${last}\nMobile: ${phone}\nInterested in: *${data.compound.en}* — ${unitObj.type.en} (from ${fmtShort(unitObj.price)})\nPlease call me back with the official brochure & live prices.`;
      window.open(waUrl(msg), "_blank", "noopener");
    });
  }

  renderText();
  renderHighlights();
  renderUnits();
  renderAccess();
  setupEvents();
  updateCalc();
})();
