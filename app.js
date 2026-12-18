(function () {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("id") || "west-capital";
  const prospects = window.PROSPECTS || {};
  const data = prospects[slug] || prospects[Object.keys(prospects)[0]];

  if (!data) return;

  let lang = "ar";
  let selectedUnit = data.units[0];
  let currentPrice = selectedUnit.price;
  let currentDpPercent = data.defaultDp || 10;
  let currentYears = data.defaultYears || 8;

  const i18n = {
    ar: {
      startPriceLabel: "أسعار تبدأ من",
      downPaymentLabel: "المقدم",
      installmentsLabel: "تقسيط حتى",
      deliveryLabel: "الاستلام",
      calcCta: "احسب قسطك الآن",
      brochureCta: "اطلب البروشور والأسعار",
      unitsTitle: "الوحدات المتاحة",
      unitsSub: "اختر نوع الوحدة لحساب المقدم والقسط الشهري فوراً",
      calcTitle: "حاسبة المقدم والأقساط",
      calcSub: "عدّل السعر ونسبة المقدم وعدد السنوات، وابعت التفاصيل مباشرة",
      unitPriceLabel: "سعر الوحدة (ج.م)",
      dpPercentLabel: "نسبة المقدم",
      yearsLabel: "فترة السداد",
      dpAmountLabel: "قيمة المقدم المطلوب",
      monthlyLabel: "القسط الشهري التقريبي",
      quarterlyLabel: "القسط الربع سنوي",
      sendQuoteBtn: "احجز معاينة / ابعت الخطة على واتساب",
      featuresTitle: "مميزات المشروع",
      topWa: "واتساب مباشر",
      toggle: "EN",
      namePlaceholder: "اسمك (اختياري)",
      yearsUnit: "سنوات",
      egp: "ج.م",
      previewNote: "معاينة تفاعلية جاهزة — مصممة خصيصاً لاستقبال عملاء جادين عبر واتساب"
    },
    en: {
      startPriceLabel: "Starting From",
      downPaymentLabel: "Down Payment",
      installmentsLabel: "Installments Up To",
      deliveryLabel: "Delivery",
      calcCta: "Calculate Installments",
      brochureCta: "Request Brochure & Prices",
      unitsTitle: "Available Units",
      unitsSub: "Select a unit type to calculate your down payment and monthly plan",
      calcTitle: "Payment Plan Calculator",
      calcSub: "Adjust price, down payment, and years, then send directly on WhatsApp",
      unitPriceLabel: "Unit Price (EGP)",
      dpPercentLabel: "Down Payment",
      yearsLabel: "Installment Period",
      dpAmountLabel: "Required Down Payment",
      monthlyLabel: "Est. Monthly Installment",
      quarterlyLabel: "Quarterly Installment",
      sendQuoteBtn: "Book Viewing / Send Plan on WhatsApp",
      featuresTitle: "Project Highlights",
      topWa: "WhatsApp Direct",
      toggle: "عربي",
      namePlaceholder: "Your Name (optional)",
      yearsUnit: "Years",
      egp: "EGP",
      previewNote: "Interactive Lead-Qualification Micro-Site Preview"
    }
  };

  function fmt(num) {
    return Math.round(num).toLocaleString("en-US") + " " + i18n[lang].egp;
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

    document.getElementById("stat-price").textContent = data.stats.startPrice[lang];
    document.getElementById("stat-down").textContent = data.stats.downPayment[lang];
    document.getElementById("stat-years").textContent = data.stats.years[lang];
    document.getElementById("stat-delivery").textContent = data.stats.delivery[lang];

    document.getElementById("lang-toggle").textContent = t.toggle;
    document.getElementById("top-wa-btn").textContent = t.topWa;
    document.getElementById("client-name").placeholder = t.namePlaceholder;
    document.getElementById("footer-agency").textContent = `${data.agency[lang]} — ${data.location[lang]}`;
    document.getElementById("preview-note").textContent = params.get("live") === "1" ? "" : t.previewNote;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });

    const directMsg =
      lang === "ar"
        ? `مساء الخير، مهتم بمشروع ${data.compound.ar} ومحتاج تفاصيل الأسعار والبروشور.`
        : `Hello, I'm interested in ${data.compound.en} and would like the latest prices and brochure.`;
    document.getElementById("top-wa-btn").href = waUrl(directMsg);
    document.getElementById("hero-wa-btn").href = waUrl(directMsg);
  }

  function renderUnits() {
    const grid = document.getElementById("units-grid");
    grid.innerHTML = "";
    data.units.forEach((unit, idx) => {
      const card = document.createElement("div");
      card.className = "unit-card" + (unit === selectedUnit ? " active" : "");
      card.innerHTML = `
        <div class="unit-type">${unit.type[lang]}</div>
        <div class="unit-area">${unit.area[lang]}</div>
        <div class="unit-price">${fmt(unit.price)}</div>
      `;
      card.addEventListener("click", () => {
        selectedUnit = unit;
        currentPrice = unit.price;
        const slider = document.getElementById("price-range");
        slider.value = currentPrice;
        renderUnits();
        updateCalc();
        document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
      });
      grid.appendChild(card);
    });
  }

  function renderFeatures() {
    const grid = document.getElementById("features-grid");
    grid.innerHTML = "";
    data.features[lang].forEach((feat) => {
      const div = document.createElement("div");
      div.className = "feature-item";
      div.textContent = feat;
      grid.appendChild(div);
    });
  }

  function updateCalc() {
    const t = i18n[lang];
    const dpAmount = currentPrice * (currentDpPercent / 100);
    const remaining = currentPrice - dpAmount;
    const months = currentYears * 12;
    const quarters = currentYears * 4;
    const monthly = remaining / months;
    const quarterly = remaining / quarters;

    document.getElementById("price-display").textContent = fmt(currentPrice);
    document.getElementById("dp-percent-display").textContent = `${currentDpPercent}%`;
    document.getElementById("years-display").textContent = `${currentYears} ${t.yearsUnit}`;
    document.getElementById("dp-amount").textContent = fmt(dpAmount);
    document.getElementById("monthly-amount").textContent = fmt(monthly);
    document.getElementById("quarterly-amount").textContent = fmt(quarterly);
  }

  function setupEvents() {
    const slider = document.getElementById("price-range");
    const minP = Math.min(...data.units.map((u) => u.price));
    const maxP = Math.max(...data.units.map((u) => u.price)) * 1.5;
    slider.min = Math.max(1500000, Math.floor(minP * 0.8));
    slider.max = Math.ceil(maxP);
    slider.value = currentPrice;

    slider.addEventListener("input", (e) => {
      currentPrice = Number(e.target.value);
      updateCalc();
    });

    document.querySelectorAll("#dp-pills .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#dp-pills .pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentDpPercent = Number(btn.dataset.dp);
        updateCalc();
      });
    });

    document.querySelectorAll("#years-pills .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#years-pills .pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentYears = Number(btn.dataset.years);
        updateCalc();
      });
    });

    document.getElementById("lang-toggle").addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      renderText();
      renderUnits();
      renderFeatures();
      updateCalc();
    });

    document.getElementById("send-wa-quote").addEventListener("click", () => {
      const name = document.getElementById("client-name").value.trim();
      const dpAmount = Math.round(currentPrice * (currentDpPercent / 100)).toLocaleString("en-US");
      const monthly = Math.round((currentPrice * (1 - currentDpPercent / 100)) / (currentYears * 12)).toLocaleString("en-US");
      const priceStr = Math.round(currentPrice).toLocaleString("en-US");

      const msg =
        lang === "ar"
          ? `أهلاً ${data.agency.ar}،${name ? ` أنا ${name}.` : ""}\nمهتم بـ *${data.compound.ar}* (${selectedUnit.type.ar}).\n• الميزانية المختارة: ${priceStr} ج.م\n• المقدم (${currentDpPercent}%): ${dpAmount} ج.م\n• فترة السداد: ${currentYears} سنوات (قسط شهري ~${monthly} ج.م)\nممكن تفاصيل الوحدات المتاحة والمعاينة؟`
          : `Hi ${data.agency.en},${name ? ` I'm ${name}.` : ""}\nI'm interested in *${data.compound.en}* (${selectedUnit.type.en}).\n• Selected Budget: ${priceStr} EGP\n• Down Payment (${currentDpPercent}%): ${dpAmount} EGP\n• Plan: ${currentYears} Years (~${monthly} EGP/month)\nPlease share available units and viewing times.`;

      window.open(waUrl(msg), "_blank", "noopener");
    });
  }

  renderText();
  renderUnits();
  renderFeatures();
  setupEvents();
  updateCalc();
})();
