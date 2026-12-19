(function () {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("id") || "newcairo-compounds";
  const prospects = window.PROSPECTS || {};
  const data = prospects[slug] || prospects[Object.keys(prospects)[0]];
  if (!data) return;

  let lang = "ar";
  let currency = "EGP"; // EGP, SAR, AED
  let activeFilter = "all";
  let selectedUnit = data.units[0];
  let currentPriceEgp = selectedUnit.price;
  let currentDpPercent = data.defaultDp ?? 10;
  let currentYears = data.defaultYears ?? 8;

  const rates = {
    EGP: { mult: 1, ar: "ج.م", en: "EGP" },
    SAR: { mult: 0.075, ar: "ر.س", en: "SAR" },
    AED: { mult: 0.073, ar: "د.إ", en: "AED" }
  };

  const i18n = {
    ar: {
      navFeatures: "مميزات المشروع",
      navUnits: "أنواع الوحدات",
      navPayment: "خطط الدفع",
      navLocation: "الموقع",
      headerCta: "احجز وحدتك",
      heroBuy: "سجل اهتمامك",
      heroCalc: "احسب قسطك",
      startPriceLabel: "إبتداءً من",
      areaLabel: "المساحات",
      paymentLabel: "خطة الدفع",
      deliveryLabel: "الاستلام",
      featuresKicker: "مميزات المشروع",
      unitsKicker: "الوحدات والأسعار",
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
      selectedUnitLabel: "الوحدة المختارة",
      dpAmountLabel: "المقدم عند التعاقد",
      monthlyLabel: "القسط الشهري",
      quarterlyLabel: "القسط الربع سنوي",
      sendPlanBtn: "ابعتلي التفاصيل على واتساب",
      disclaimer: "الأرقام تقريبية بناءً على الأسعار المعلنة بدون فوائد، والتأكيد النهائي حسب التوافر الفعلي.",
      locKicker: "خريطة الموقع",
      locCta: "اطلب اللوكيشن على واتساب",
      cbKicker: "طلب إعادة الاتصال",
      cbTitle: "سجل بياناتك وهنكلمك خلال 24 ساعة",
      cbSub: "سيبلنا اسمك ورقمك ونوع الوحدة اللي بتدور عليها، وفريقنا هيبعتلك آخر الأسعار المتاحة والبروشور الرسمي.",
      cbFirstPh: "الاسم الأول",
      cbLastPh: "اسم العيلة",
      cbPhonePh: "رقم الموبايل / واتساب",
      cbSubmit: "ابعت الطلب على واتساب",
      ftLinks: "روابط سريعة",
      ftContact: "تواصل معانا",
      toggle: "EN",
      yearsUnit: "سنين",
      previewNote: "نسخة معاينة خاصة — جاهزة للتشغيل باسم شركتك"
    },
    en: {
      navFeatures: "Highlights",
      navUnits: "Unit Types",
      navPayment: "Payment Plans",
      navLocation: "Location",
      headerCta: "Book Unit",
      heroBuy: "Register Interest",
      heroCalc: "Calculate Plan",
      startPriceLabel: "Starting From",
      areaLabel: "Areas",
      paymentLabel: "Payment Plan",
      deliveryLabel: "Handover",
      featuresKicker: "Project Highlights",
      unitsKicker: "Residences & Prices",
      unitsTitle: "Unit Types",
      filterAll: "All",
      filterApt: "Apartments",
      filterDuplex: "Duplex & Pano",
      filterVilla: "Townhouse & Villas",
      interestedBtn: "I'm Interested",
      calcKicker: "Payment Plan",
      calcTitle: "Choose Your Payment Plan",
      calcSub: "Adjust unit price, down payment and years to estimate your installments instantly.",
      unitPriceLabel: "Unit Price",
      dpPercentLabel: "Down Payment",
      yearsLabel: "Installment Years",
      selectedUnitLabel: "Selected Unit",
      dpAmountLabel: "Down Payment at Contract",
      monthlyLabel: "Monthly Installment",
      quarterlyLabel: "Quarterly Installment",
      sendPlanBtn: "Send Plan on WhatsApp",
      disclaimer: "Indicative zero-interest estimates subject to official unit availability.",
      locKicker: "Location Map",
      locCta: "Request Pin on WhatsApp",
      cbKicker: "Request Callback",
      cbTitle: "Leave your details, we'll call within 24 hours",
      cbSub: "Share your name, phone, and preferred unit type to receive live availability and the official brochure.",
      cbFirstPh: "First Name",
      cbLastPh: "Last Name",
      cbPhonePh: "Mobile / WhatsApp Number",
      cbSubmit: "Send Request on WhatsApp",
      ftLinks: "Quick Links",
      ftContact: "Contact Us",
      toggle: "عربي",
      yearsUnit: "Years",
      previewNote: "Private agency preview — ready to go live under your brand"
    }
  };

  function fmtMoney(egpVal) {
    const r = rates[currency];
    const converted = Math.round(egpVal * r.mult);
    return converted.toLocaleString("en-US") + " " + r[lang];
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

    document.getElementById("page-title").textContent = `${data.compound[lang]} — ${data.agency[lang]}`;
    document.getElementById("agency-name").textContent = data.agency[lang];
    document.getElementById("currency-toggle").textContent = rates[currency][lang];
    document.getElementById("lang-toggle").textContent = t.toggle;

    document.getElementById("hero-img").src = data.images.hero;
    document.getElementById("hero-img").alt = data.compound[lang];
    document.getElementById("feature-banner-img").src = data.images.banner;
    document.getElementById("feature-banner-img").alt = data.compound[lang];
    document.getElementById("loc-img").src = data.images.location;
    document.getElementById("loc-img").alt = data.location[lang];

    document.getElementById("compound-developer").textContent = data.developer[lang];
    document.getElementById("compound-location").textContent = data.location[lang];
    document.getElementById("compound-name").textContent = data.compound[lang];
    document.getElementById("compound-tagline").textContent = data.tagline[lang];

    document.getElementById("stat-price").textContent = fmtMoney(data.stats.startPriceEgp);
    document.getElementById("stat-area").textContent = data.stats.areaRange[lang];
    document.getElementById("stat-plan").textContent = data.stats.plan[lang];
    document.getElementById("stat-delivery").textContent = data.stats.delivery[lang];

    document.getElementById("features-title").textContent =
      lang === "ar" ? `إيه اللي بيميز ${data.compound.ar}؟` : `What makes ${data.compound.en} stand out?`;
    document.getElementById("project-overview").textContent = data.overview[lang];

    document.getElementById("loc-title").textContent =
      lang === "ar" ? `كيف تصل إلى ${data.compound.ar}؟` : `How to reach ${data.compound.en}`;
    document.getElementById("loc-sub").textContent = data.location[lang];

    const locMsg =
      lang === "ar"
        ? `مساء الخير، ممكن تبعتولي لوكيشن ${data.compound.ar} وتفاصيل الأسعار؟`
        : `Hi, could you share the location pin and price sheet for ${data.compound.en}?`;
    document.getElementById("loc-wa-btn").href = waUrl(locMsg);

    document.getElementById("cb-first").placeholder = t.cbFirstPh;
    document.getElementById("cb-last").placeholder = t.cbLastPh;
    document.getElementById("cb-phone").placeholder = t.cbPhonePh;

    document.getElementById("footer-agency").textContent = data.agency[lang];
    document.getElementById("footer-bio").textContent = data.overview[lang];
    const fp = document.getElementById("footer-phone");
    fp.textContent = formatPhone(data.whatsapp);
    fp.href = waUrl(locMsg);
    document.getElementById("footer-loc").textContent = data.location[lang];
    document.getElementById("footer-copy").textContent = `© 2026 ${data.agency[lang]}`;
    document.getElementById("data-source").textContent = params.get("live") === "1" ? "" : t.previewNote;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
  }

  function renderHighlights() {
    const grid = document.getElementById("highlights-grid");
    grid.innerHTML = "";
    data.highlights.forEach((h, i) => {
      const el = document.createElement("div");
      el.className = "hl-item";
      el.innerHTML = `
        <span class="hl-num tabular">${String(i + 1).padStart(2, "0")}</span>
        <h3>${h.title[lang]}</h3>
        <p>${h.desc[lang]}</p>
      `;
      grid.appendChild(el);
    });
  }

  function renderUnits() {
    const t = i18n[lang];
    const grid = document.getElementById("units-grid");
    grid.innerHTML = "";
    const filtered = data.units.filter((u) => activeFilter === "all" || u.category === activeFilter);
    const listToRender = filtered.length ? filtered : data.units;

    listToRender.forEach((unit) => {
      const card = document.createElement("article");
      card.className = "unit-card";
      card.innerHTML = `
        <div class="unit-media">
          <img src="${unit.image}" alt="${unit.type[lang]}" loading="lazy" />
          <span class="unit-tag">${unit.tag[lang]}</span>
        </div>
        <div class="unit-body">
          <h3>${unit.type[lang]}</h3>
          <p class="unit-desc">${unit.desc[lang]}</p>
          <div class="unit-meta">
            <span class="unit-area tabular">${unit.area[lang]}</span>
            <span class="unit-price tabular">${fmtMoney(unit.price)}</span>
          </div>
          <button type="button" class="unit-btn">${t.interestedBtn}</button>
        </div>
      `;
      card.querySelector(".unit-btn").addEventListener("click", () => {
        selectedUnit = unit;
        currentPriceEgp = unit.price;
        document.getElementById("price-range").value = currentPriceEgp;
        document.getElementById("cb-unit").value = unit.type[lang];
        updateCalc();
        document.getElementById("payment").scrollIntoView({ behavior: "smooth" });
      });
      grid.appendChild(card);
    });

    const select = document.getElementById("cb-unit");
    select.innerHTML = "";
    data.units.forEach((u) => {
      const opt = document.createElement("option");
      opt.value = u.type[lang];
      opt.textContent = `${u.type[lang]} — ${u.area[lang]}`;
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
    const dpEgp = currentPriceEgp * (currentDpPercent / 100);
    const remEgp = currentPriceEgp - dpEgp;
    const monthlyEgp = remEgp / (currentYears * 12);
    const quarterlyEgp = remEgp / (currentYears * 4);

    document.getElementById("selected-unit-label").textContent = selectedUnit.type[lang];
    document.getElementById("price-display").textContent = fmtMoney(currentPriceEgp);
    document.getElementById("dp-percent-display").textContent = `${currentDpPercent}%`;
    document.getElementById("years-display").textContent = `${currentYears} ${t.yearsUnit}`;
    document.getElementById("dp-amount").textContent = fmtMoney(dpEgp);
    document.getElementById("monthly-amount").textContent = fmtMoney(monthlyEgp);
    document.getElementById("quarterly-amount").textContent = fmtMoney(quarterlyEgp);
  }

  function setupEvents() {
    const hdr = document.getElementById("site-header");
    window.addEventListener("scroll", () => {
      hdr.classList.toggle("scrolled", window.scrollY > 40);
    }, { passive: true });

    const slider = document.getElementById("price-range");
    const minP = Math.min(...data.units.map((u) => u.price));
    const maxP = Math.max(...data.units.map((u) => u.price)) * 1.35;
    slider.min = Math.max(2000000, Math.floor(minP * 0.85));
    slider.max = Math.ceil(maxP);
    slider.value = currentPriceEgp;
    slider.addEventListener("input", (e) => {
      currentPriceEgp = Number(e.target.value);
      updateCalc();
    });

    document.querySelectorAll("#dp-pills .seg").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.dp) === currentDpPercent);
      btn.addEventListener("click", () => {
        document.querySelectorAll("#dp-pills .seg").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentDpPercent = Number(btn.dataset.dp);
        updateCalc();
      });
    });

    document.querySelectorAll("#years-pills .seg").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.years) === currentYears);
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

    document.getElementById("currency-toggle").addEventListener("click", () => {
      const order = ["EGP", "SAR", "AED"];
      currency = order[(order.indexOf(currency) + 1) % order.length];
      renderText();
      renderUnits();
      updateCalc();
    });

    document.getElementById("lang-toggle").addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      renderText();
      renderHighlights();
      renderUnits();
      renderAccess();
      updateCalc();
    });

    document.getElementById("calc-wa-btn").addEventListener("click", () => {
      const dpEgp = currentPriceEgp * (currentDpPercent / 100);
      const monthlyEgp = (currentPriceEgp - dpEgp) / (currentYears * 12);
      const msg =
        lang === "ar"
          ? `أهلاً ${data.agency.ar}،\nمهتم بـ ${data.compound.ar} (${selectedUnit.type.ar}).\n• السعر المختار: ${fmtMoney(currentPriceEgp)}\n• المقدم (${currentDpPercent}%): ${fmtMoney(dpEgp)}\n• التقسيط: ${currentYears} سنين (~${fmtMoney(monthlyEgp)} / شهر)\nممكن تفاصيل التوافر الحالي والمعاينة؟`
          : `Hi ${data.agency.en},\nInterested in ${data.compound.en} (${selectedUnit.type.en}).\n• Price: ${fmtMoney(currentPriceEgp)}\n• Down payment (${currentDpPercent}%): ${fmtMoney(dpEgp)}\n• Term: ${currentYears} years (~${fmtMoney(monthlyEgp)}/month)\nPlease share current availability.`;
      window.open(waUrl(msg), "_blank", "noopener");
    });

    document.getElementById("callback-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const first = document.getElementById("cb-first").value.trim();
      const last = document.getElementById("cb-last").value.trim();
      const phone = document.getElementById("cb-phone").value.trim();
      const unitType = document.getElementById("cb-unit").value;
      const msg =
        lang === "ar"
          ? `طلب إعادة اتصال — ${data.compound.ar}\n• الاسم: ${first} ${last}\n• الموبايل: ${phone}\n• نوع الوحدة: ${unitType}\nممكن تكلموني بالتفاصيل والأسعار المتاحة؟`
          : `Callback Request — ${data.compound.en}\n• Name: ${first} ${last}\n• Phone: ${phone}\n• Unit Type: ${unitType}\nPlease reach out with availability and pricing.`;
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
