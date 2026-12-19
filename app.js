(function () {
  const listings = window.WC_LISTINGS || [];
  const info = window.WC_INFO || { whatsapp: "201002200212" };
  const params = new URLSearchParams(window.location.search);

  let lang = "ar";
  let currency = "EGP"; // EGP | SAR | AED
  let activeFilter = "all";
  let saleListings = listings.filter((x) => x.priceSale);
  let calcCode = saleListings[0] ? saleListings[0].code : "";
  let dpPct = 20;
  let years = 5;
  let activeDrawer = null;

  const fx = {
    EGP: { rate: 1, ar: "ج.م", en: "EGP" },
    SAR: { rate: 0.075, ar: "ر.س", en: "SAR" },
    AED: { rate: 0.073, ar: "د.إ", en: "AED" }
  };

  const tMap = {
    ar: {
      pageTitle: "West Capital | مختارات عقارية حصرية — الشيخ زايد والقاهرة الجديدة",
      navCollection: "المختارات الحصرية",
      navCalc: "حاسبة السداد",
      navOffice: "المكتب",
      navBook: "احجز معاينة",
      heroEyebrow: "الشيخ زايد · أكتوبر · القاهرة الجديدة",
      heroTitle: "اختيارات عقارية حصرية، من الأرض لحد الاستلام",
      heroLead: "أكتر من 10 سنين خبرة في سوق غرب وشرق القاهرة. شوف الوحدات المتاحة فعلياً بأسعارها الحقيقية وكود كل وحدة، واحجز معاينة مباشرة مع مستشارك على واتساب.",
      heroExplore: "تصفح الوحدات المتاحة",
      heroWa: "تواصل على واتساب",
      statExpLabel: "الخبرة بالسوق",
      statExpVal: "+10 سنين",
      statUnitsLabel: "وحدات معروضة حالياً",
      statZonesLabel: "نطاق التغطية",
      statZonesVal: "زايد · التجمع الخامس",
      statHqLabel: "مقر الشركة",
      statHqVal: "Agora Mall — الشيخ زايد",
      colKicker: "ملف الوحدات المباشرة",
      colTitle: "مختارات ويست كابيتال الحصرية",
      fAll: "الكل",
      fSale: "للبيع",
      fRent: "للإيجار",
      fVilla: "فيلات مستقلة",
      fOffice: "مكاتب إدارية",
      saleBadge: "للبيع",
      saleRentBadge: "بيع / إيجار",
      rentBadge: "للإيجار",
      perMonth: "/ شهرياً",
      sqm: "م²",
      calcKicker: "تخطيط مالي مبسط",
      calcTitle: "احسب خطة السداد لأي وحدة بيع",
      calcSub: "اختار أي وحدة بيع من المختارات، عدّل نسبة المقدم ومدة السداد، وابعت الحسبة بكود الوحدة مباشرة لفريق المبيعات.",
      calcUnitLabel: "الوحدة المختارة",
      calcDpLabel: "نسبة المقدم",
      calcYearsLabel: "فترة السداد التقديرية",
      panelDpLabel: "قيمة المقدم عند التعاقد",
      panelMonthly: "القسط الشهري التقديري",
      panelQuarterly: "القسط الربع سنوي",
      panelCta: "ابعت الحسبة على واتساب",
      panelNote: "حسبة استرشادية للمقارنة — شروط السداد الفعلية يتم تأكيدها لكل وحدة مع فريق ويست كابيتال.",
      offKicker: "مكتبنا المباشر",
      offTitle: "احجز استشارة خاصة أو معاينة",
      offLead: "سيب رقمك وكود الوحدة اللي عجبتك (زي WC-1038)، ومستشارك في ويست كابيتال هيتواصل معاك بتفاصيل التوافر والميعاد.",
      addrLabel: "العنوان",
      addrVal: "أجورا مول، الدور الثاني — الشيخ زايد، الجيزة",
      phoneLabel: "واتساب / تليفون",
      emailLabel: "الإيميل",
      cbName: "الاسم بالكامل",
      cbPhone: "رقم الموبايل / واتساب",
      cbNote: "ميعاد مناسب للمعاينة أو أي استفسار (اختياري)",
      offSubmit: "ابعت الطلب مباشرة على واتساب",
      drawerWa: "اسأل عن الوحدة على واتساب",
      drawerCalc: "احسب خطة السداد",
      yearsWord: "سنين",
      yearWord: "سنة",
      langToggle: "EN",
      footerCopy: "© 2026 West Capital Real Estate · From Land to Launch",
      previewNote: "معاينة خاصة مبنية بالكامل من صور وبيانات westcapital-eg.com"
    },
    en: {
      pageTitle: "West Capital | Exclusive Real Estate — Sheikh Zayed & New Cairo",
      navCollection: "Exclusive Collection",
      navCalc: "Payment Planner",
      navOffice: "Private Office",
      navBook: "Book Viewing",
      heroEyebrow: "Sheikh Zayed · 6th October · New Cairo",
      heroTitle: "Private Real Estate Advisory, From Land to Launch",
      heroLead: "Over 10 years advising buyers across West and East Cairo. Browse active listings with verified codes and pricing, then connect straight to your advisor on WhatsApp.",
      heroExplore: "Explore Collection",
      heroWa: "WhatsApp Direct",
      statExpLabel: "Market Experience",
      statExpVal: "10+ Years",
      statUnitsLabel: "Featured Listings",
      statZonesLabel: "Core Coverage",
      statZonesVal: "Zayed · New Cairo",
      statHqLabel: "Headquarters",
      statHqVal: "Agora Mall, Zayed",
      colKicker: "Direct Portfolio",
      colTitle: "West Capital Exclusive Selection",
      fAll: "All",
      fSale: "For Sale",
      fRent: "For Rent",
      fVilla: "Standalone Villas",
      fOffice: "Executive Offices",
      saleBadge: "FOR SALE",
      saleRentBadge: "SALE / RENT",
      rentBadge: "FOR RENT",
      perMonth: "/ mo",
      sqm: "sqm",
      calcKicker: "Financial Snapshot",
      calcTitle: "Estimate Payment Terms for Sale Units",
      calcSub: "Select any featured sale property, tune down payment and term length, and send the quote code straight to sales.",
      calcUnitLabel: "Selected Property",
      calcDpLabel: "Down Payment",
      calcYearsLabel: "Estimated Term",
      panelDpLabel: "Down Payment Due",
      panelMonthly: "Est. Monthly",
      panelQuarterly: "Quarterly",
      panelCta: "Send Quote on WhatsApp",
      panelNote: "Indicative comparison tool — actual terms confirmed per unit with West Capital.",
      offKicker: "Direct Advisory",
      offTitle: "Arrange a Private Consultation",
      offLead: "Share your number and unit code (e.g. WC-1038), and a West Capital advisor will confirm availability and viewing times.",
      addrLabel: "Address",
      addrVal: "Agora Mall, 2nd Floor, First Al Sheikh Zayed, Giza",
      phoneLabel: "WhatsApp / Call",
      emailLabel: "Email",
      cbName: "Full Name",
      cbPhone: "Mobile / WhatsApp",
      cbNote: "Preferred viewing time or notes (optional)",
      offSubmit: "Send Request on WhatsApp",
      drawerWa: "Enquire on WhatsApp",
      drawerCalc: "Estimate Payment Plan",
      yearsWord: "Years",
      yearWord: "Year",
      langToggle: "عربي",
      footerCopy: "© 2026 West Capital Real Estate · From Land to Launch",
      previewNote: "Private preview built exclusively from westcapital-eg.com assets & listings"
    }
  };

  function money(egp) {
    const c = fx[currency];
    return `${Math.round(egp * c.rate).toLocaleString("en-US")} ${c[lang]}`;
  }

  function waHref(text) {
    return `https://wa.me/${info.whatsapp}?text=${encodeURIComponent(text)}`;
  }

  function listingPriceLabel(item) {
    const t = tMap[lang];
    if (item.deal === "sale") return money(item.priceSale);
    return `${money(item.priceRent)} ${t.perMonth}`;
  }

  function renderText() {
    const t = tMap[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("page-title").textContent = t.pageTitle;
    document.getElementById("stat-count").textContent = listings.length;
    document.getElementById("currency-btn").textContent = currency;
    document.getElementById("lang-btn").textContent = t.langToggle;

    document.getElementById("cb-name").placeholder = t.cbName;
    document.getElementById("cb-phone").placeholder = t.cbPhone;
    document.getElementById("cb-note").placeholder = t.cbNote;
    document.getElementById("preview-note").textContent = params.get("live") === "1" ? "" : t.previewNote;

    document.getElementById("hero-wa").href = waHref(
      lang === "ar"
        ? "مساء الخير ويست كابيتال، عايز استفسر عن الوحدات المتاحة حالياً."
        : "Hello West Capital, I would like to enquire about your featured listings."
    );

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
  }

  function renderGrid() {
    const t = tMap[lang];
    const grid = document.getElementById("listings-grid");
    grid.innerHTML = "";

    const items = listings.filter((item) => {
      if (activeFilter === "all") return true;
      if (activeFilter === "sale") return item.deal === "sale";
      if (activeFilter === "rent") return item.deal === "rent" || item.alsoRent;
      return item.type === activeFilter;
    });

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "listing-card";
      const badgeClass = item.deal === "rent" ? "listing-badge rent" : "listing-badge";
      const badgeTxt = item.alsoRent ? t.saleRentBadge : item.deal === "rent" ? t.rentBadge : t.saleBadge;

      card.innerHTML = `
        <div class="listing-media">
          <img src="${item.img}" alt="${item.title[lang]}" loading="lazy" />
          <span class="${badgeClass}">${badgeTxt}</span>
          <span class="listing-code num">${item.code}</span>
        </div>
        <div class="listing-body">
          <p class="listing-loc">${item.location[lang]}</p>
          <h3 class="listing-title">${item.title[lang]}</h3>
          <div class="listing-meta">
            <strong class="listing-price num">${listingPriceLabel(item)}</strong>
            <span class="listing-size num">${item.areaSqm.toLocaleString("en-US")} ${t.sqm}</span>
          </div>
        </div>
      `;
      card.addEventListener("click", () => openDrawer(item));
      grid.appendChild(card);
    });
  }

  function renderSelects() {
    const calcSel = document.getElementById("calc-unit");
    calcSel.innerHTML = "";
    saleListings.forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item.code;
      opt.textContent = `${item.code} — ${item.title[lang]} (${money(item.priceSale)})`;
      calcSel.appendChild(opt);
    });
    calcSel.value = calcCode;

    const cbSel = document.getElementById("cb-unit");
    const prev = cbSel.value;
    cbSel.innerHTML = "";
    listings.forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item.code;
      opt.textContent = `${item.code} — ${item.title[lang]}`;
      cbSel.appendChild(opt);
    });
    if (prev && listings.some((x) => x.code === prev)) cbSel.value = prev;
  }

  function updateCalc() {
    const t = tMap[lang];
    const item = saleListings.find((x) => x.code === calcCode) || saleListings[0];
    if (!item) return;

    const total = item.priceSale;
    const dp = total * (dpPct / 100);
    const rest = total - dp;
    const monthly = rest / (years * 12);
    const quarterly = rest / (years * 4);

    document.getElementById("dp-out").textContent = `${dpPct}%`;
    document.getElementById("years-out").textContent = `${years} ${years === 1 ? t.yearWord : t.yearsWord}`;
    document.getElementById("panel-code").textContent = item.code;
    document.getElementById("panel-total").textContent = money(total);
    document.getElementById("panel-dp").textContent = money(dp);
    document.getElementById("panel-bar-fill").style.width = `${dpPct}%`;
    document.getElementById("panel-monthly").textContent = money(monthly);
    document.getElementById("panel-quarterly").textContent = money(quarterly);
  }

  function openDrawer(item) {
    activeDrawer = item;
    const t = tMap[lang];
    document.getElementById("drawer-img").src = item.img;
    document.getElementById("drawer-img").alt = item.title[lang];
    document.getElementById("drawer-code").textContent = item.code;
    document.getElementById("drawer-badge").textContent = item.alsoRent
      ? t.saleRentBadge
      : item.deal === "rent"
        ? t.rentBadge
        : t.saleBadge;
    document.getElementById("drawer-title").textContent = item.title[lang];
    document.getElementById("drawer-loc").textContent = item.location[lang];
    document.getElementById("drawer-price").textContent = item.alsoRent
      ? `${money(item.priceSale)} · ${money(item.priceRent)} ${t.perMonth}`
      : listingPriceLabel(item);
    document.getElementById("drawer-specs").innerHTML = item.specs[lang]
      .map((s) => `<span>• ${s}</span>`)
      .join("");
    document.getElementById("drawer-desc").textContent = item.desc[lang];
    document.getElementById("drawer-wa").href = waHref(
      lang === "ar"
        ? `مساء الخير ويست كابيتال، مهتم بالوحدة كود *${item.code}* (${item.title.ar}). ممكن تأكيد التوافر والسعر الحالي؟`
        : `Hello West Capital, I'm enquiring about *${item.code}* (${item.title.en}). Please confirm live availability and pricing.`
    );

    const calcBtn = document.getElementById("drawer-calc");
    calcBtn.style.display = item.priceSale ? "inline-flex" : "none";

    document.getElementById("drawer-backdrop").hidden = false;
    document.getElementById("unit-drawer").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    document.getElementById("drawer-backdrop").hidden = true;
    document.getElementById("unit-drawer").hidden = true;
    document.body.style.overflow = "";
    activeDrawer = null;
  }

  function setupEvents() {
    const header = document.getElementById("site-header");
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 56);
    });

    document.getElementById("lang-btn").addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      renderText();
      renderGrid();
      renderSelects();
      updateCalc();
      if (activeDrawer) openDrawer(activeDrawer);
    });

    document.getElementById("currency-btn").addEventListener("click", () => {
      const seq = ["EGP", "SAR", "AED"];
      currency = seq[(seq.indexOf(currency) + 1) % seq.length];
      renderText();
      renderGrid();
      renderSelects();
      updateCalc();
      if (activeDrawer) openDrawer(activeDrawer);
    });

    document.querySelectorAll("#filter-bar .filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("#filter-bar .filter-tab").forEach((b) => b.classList.remove("active"));
        tab.classList.add("active");
        activeFilter = tab.dataset.filter;
        renderGrid();
      });
    });

    document.getElementById("calc-unit").addEventListener("change", (e) => {
      calcCode = e.target.value;
      updateCalc();
    });

    document.getElementById("dp-range").addEventListener("input", (e) => {
      dpPct = Number(e.target.value);
      updateCalc();
    });

    document.querySelectorAll("#years-bar button").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#years-bar button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        years = Number(btn.dataset.y);
        updateCalc();
      });
    });

    document.getElementById("calc-send").addEventListener("click", () => {
      const item = saleListings.find((x) => x.code === calcCode) || saleListings[0];
      const dp = item.priceSale * (dpPct / 100);
      const monthly = (item.priceSale - dp) / (years * 12);
      const msg =
        lang === "ar"
          ? `مساء الخير ويست كابيتال،\nمهتم بالوحدة *${item.code}* (${item.title.ar})\n• السعر: ${money(item.priceSale)}\n• المقدم (${dpPct}%): ${money(dp)}\n• المدة: ${years} سنين (~${money(monthly)} شهرياً)\nممكن تأكيد التوافر الفعلي وأنظمة السداد المتاحة؟`
          : `Hello West Capital,\nEnquiring about *${item.code}* (${item.title.en})\n• Asking Price: ${money(item.priceSale)}\n• Down Payment (${dpPct}%): ${money(dp)}\n• Est. Term: ${years} yrs (~${money(monthly)}/mo)\nPlease confirm availability and actual payment terms.`;
      window.open(waHref(msg), "_blank", "noopener");
    });

    document.getElementById("callback-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cb-name").value.trim();
      const phone = document.getElementById("cb-phone").value.trim();
      const code = document.getElementById("cb-unit").value;
      const note = document.getElementById("cb-note").value.trim();
      const item = listings.find((x) => x.code === code) || listings[0];
      const msg =
        lang === "ar"
          ? `مساء الخير ويست كابيتال،\nاسمي: ${name}\nرقمي: ${phone}\nالوحدة: *${item.code}* — ${item.title.ar}${note ? `\nملاحظة: ${note}` : ""}\nممكن ترتيب معاينة أو تأكيد التوافر؟`
          : `Hello West Capital,\nName: ${name}\nMobile: ${phone}\nUnit: *${item.code}* — ${item.title.en}${note ? `\nNote: ${note}` : ""}\nPlease confirm availability and viewing times.`;
      window.open(waHref(msg), "_blank", "noopener");
    });

    document.getElementById("drawer-close").addEventListener("click", closeDrawer);
    document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);
    document.getElementById("drawer-calc").addEventListener("click", () => {
      if (activeDrawer && activeDrawer.priceSale) {
        calcCode = activeDrawer.code;
        document.getElementById("calc-unit").value = calcCode;
        updateCalc();
        closeDrawer();
        document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });
  }

  renderText();
  renderGrid();
  renderSelects();
  setupEvents();
  updateCalc();
})();
