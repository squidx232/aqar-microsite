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
      navUnits: "الوحدات",
      navCalc: "خطة السداد",
      navOverview: "المشروع",
      topWa: "تواصل مباشر",
      toggle: "EN",
      startPriceLabel: "تبدأ من",
      downPaymentLabel: "المقدم",
      installmentsLabel: "السداد",
      deliveryLabel: "الاستلام",
      calcCta: "احسب خطة السداد",
      brochureCta: "اطلب ملف الأسعار الكامل",
      heroCaption: "تصميمات معمارية معاصرة وإطلالات مفتوحة",
      unitsKicker: "دليل الوحدات والأسعار",
      unitsTitle: "الوحدات المتاحة",
      unitsSub: "اختر أي نوع وحدة لتحميل سعرها مباشرة داخل حاسبة الأقساط بالأسفل.",
      selectAction: "حساب القسط",
      selectedAction: "محددة",
      calcKicker: "التخطيط المالي",
      calcTitle: "حاسبة المقدم والأقساط",
      calcSub: "حدد الميزانية المناسبة وفترة السداد، ثم أرسل الخطة مباشرة لحجز موعد معاينة أو استلام التوافر الفعلي.",
      unitPriceLabel: "قيمة الوحدة",
      dpPercentLabel: "نسبة المقدم",
      yearsLabel: "مدة التقسيط",
      selectedUnitLabel: "الوحدة المختارة",
      dpAmountLabel: "المقدم عند التعاقد",
      legendDp: "نسبة المقدم",
      remainingPrefix: "المتبقي:",
      monthlyLabel: "القسط الشهري التقديري",
      quarterlyLabel: "القسط الربع سنوي",
      sendQuoteBtn: "إرسال الخطة عبر واتساب وحجز معاينة",
      disclaimer: "الأرقام تقديرية بدون فوائد قبل مراجعة جدول التوافر الرسمي.",
      namePlaceholder: "الاسم بالكامل (اختياري)",
      featuresKicker: "المواصفات والخدمات",
      featuresTitle: "تفاصيل الحياة داخل المشروع",
      yearsUnit: "سنوات",
      egp: "ج.م",
      previewNote: "نسخة معاينة خاصة — جاهزة للتخصيص المباشر لأي مشروع حالي"
    },
    en: {
      navUnits: "Residences",
      navCalc: "Payment Plan",
      navOverview: "Overview",
      topWa: "Direct WhatsApp",
      toggle: "عربي",
      startPriceLabel: "From",
      downPaymentLabel: "Down",
      installmentsLabel: "Terms",
      deliveryLabel: "Handover",
      calcCta: "Calculate Plan",
      brochureCta: "Request full price sheet",
      heroCaption: "Contemporary architecture with open courtyard views",
      unitsKicker: "Schedule of Residences",
      unitsTitle: "Available Units",
      unitsSub: "Select any residence below to load its price directly into the payment schedule.",
      selectAction: "Calculate",
      selectedAction: "Selected",
      calcKicker: "Financial Schedule",
      calcTitle: "Payment Plan Calculator",
      calcSub: "Adjust your down payment and term, then send the exact summary directly on WhatsApp to check live availability.",
      unitPriceLabel: "Residence Price",
      dpPercentLabel: "Down Payment",
      yearsLabel: "Term Length",
      selectedUnitLabel: "Selected Type",
      dpAmountLabel: "Due at Contract",
      legendDp: "Down payment",
      remainingPrefix: "Balance:",
      monthlyLabel: "Est. Monthly",
      quarterlyLabel: "Quarterly",
      sendQuoteBtn: "Send Plan on WhatsApp & Book Viewing",
      disclaimer: "Estimates assume zero-interest equal installments prior to official availability confirmation.",
      namePlaceholder: "Full name (optional)",
      featuresKicker: "Specifications",
      featuresTitle: "Inside the Community",
      yearsUnit: "Years",
      egp: "EGP",
      previewNote: "Private preview edition — ready to tailor for any active project"
    }
  };

  function fmt(num) {
    return Math.round(num).toLocaleString("en-US") + " " + i18n[lang].egp;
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
    document.getElementById("footer-agency").textContent = data.agency[lang];
    document.getElementById("footer-location").textContent = data.location[lang];

    const phoneEl = document.getElementById("footer-phone");
    phoneEl.textContent = formatPhone(data.whatsapp);
    phoneEl.href = waUrl(
      lang === "ar"
        ? `مساء الخير، مهتم بمشروع ${data.compound.ar}.`
        : `Hello, I'm interested in ${data.compound.en}.`
    );

    const previewBar = document.getElementById("preview-bar");
    if (params.get("live") === "1") {
      previewBar.style.display = "none";
    } else {
      previewBar.style.display = "block";
      document.getElementById("preview-note").textContent = t.previewNote;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });

    const directMsg =
      lang === "ar"
        ? `مساء الخير، مهتم بمشروع ${data.compound.ar} ومحتاج ملف الأسعار والتوافر الحالي.`
        : `Hello, I'm interested in ${data.compound.en} and would like the current price sheet and availability.`;
    document.getElementById("top-wa-btn").href = waUrl(directMsg);
    document.getElementById("hero-wa-btn").href = waUrl(directMsg);
  }

  function renderUnits() {
    const t = i18n[lang];
    const list = document.getElementById("units-list");
    list.innerHTML = "";
    data.units.forEach((unit, idx) => {
      const isActive = unit === selectedUnit;
      const row = document.createElement("div");
      row.className = "ledger-row" + (isActive ? " active" : "");
      row.setAttribute("role", "listitem");
      row.innerHTML = `
        <span class="ledger-index">${String(idx + 1).padStart(2, "0")}</span>
        <span class="ledger-name">${unit.type[lang]}</span>
        <span class="ledger-area tabular">${unit.area[lang]}</span>
        <span class="ledger-price tabular">${fmt(unit.price)}</span>
        <span class="ledger-action">${isActive ? t.selectedAction : t.selectAction}</span>
      `;
      row.addEventListener("click", () => {
        selectedUnit = unit;
        currentPrice = unit.price;
        const slider = document.getElementById("price-range");
        slider.value = currentPrice;
        renderUnits();
        updateCalc();
        document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
      });
      list.appendChild(row);
    });
  }

  function renderFeatures() {
    const list = document.getElementById("features-list");
    list.innerHTML = "";
    data.features[lang].forEach((feat, idx) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span class="feat-num">${String(idx + 1).padStart(2, "0")}</span>
        <span>${feat}</span>
      `;
      list.appendChild(li);
    });
  }

  function updateCalc() {
    const t = i18n[lang];
    const dpAmount = currentPrice * (currentDpPercent / 100);
    const remaining = currentPrice - dpAmount;
    const monthly = remaining / (currentYears * 12);
    const quarterly = remaining / (currentYears * 4);

    document.getElementById("selected-unit-label").textContent = selectedUnit.type[lang];
    document.getElementById("price-display").textContent = fmt(currentPrice);
    document.getElementById("dp-percent-display").textContent = `${currentDpPercent}%`;
    document.getElementById("years-display").textContent = `${currentYears} ${t.yearsUnit}`;
    document.getElementById("dp-amount").textContent = fmt(dpAmount);
    document.getElementById("rest-amount").textContent = `${t.remainingPrefix} ${fmt(remaining)}`;
    document.getElementById("monthly-amount").textContent = fmt(monthly);
    document.getElementById("quarterly-amount").textContent = fmt(quarterly);

    document.getElementById("bar-dp").style.width = `${currentDpPercent}%`;
    document.getElementById("bar-rest").style.width = `${100 - currentDpPercent}%`;
  }

  function setupEvents() {
    const slider = document.getElementById("price-range");
    const minP = Math.min(...data.units.map((u) => u.price));
    const maxP = Math.max(...data.units.map((u) => u.price)) * 1.4;
    slider.min = Math.max(1500000, Math.floor(minP * 0.85));
    slider.max = Math.ceil(maxP);
    slider.value = currentPrice;

    slider.addEventListener("input", (e) => {
      currentPrice = Number(e.target.value);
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
          ? `أهلاً ${data.agency.ar}،${name ? ` أنا ${name}.` : ""}\nمهتم بـ ${data.compound.ar} (${selectedUnit.type.ar}).\n• قيمة الوحدة: ${priceStr} ج.م\n• المقدم (${currentDpPercent}%): ${dpAmount} ج.م\n• السداد: ${currentYears} سنوات (~${monthly} ج.م شهرياً)\nممكن تفاصيل التوافر الحالي وموعد معاينة؟`
          : `Hi ${data.agency.en},${name ? ` I'm ${name}.` : ""}\nInterested in ${data.compound.en} (${selectedUnit.type.en}).\n• Price: ${priceStr} EGP\n• Down payment (${currentDpPercent}%): ${dpAmount} EGP\n• Term: ${currentYears} years (~${monthly} EGP/month)\nPlease share current availability and viewing times.`;

      window.open(waUrl(msg), "_blank", "noopener");
    });
  }

  renderText();
  renderUnits();
  renderFeatures();
  setupEvents();
  updateCalc();
})();
