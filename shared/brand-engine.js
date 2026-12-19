(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const params = new URLSearchParams(window.location.search);
  let lang = "ar";
  let currency = "EGP";
  let activeFilter = "all";
  let budgetEgp = cfg.defaultBudget || 12000000;
  let dpPct = cfg.defaultDp || 10;
  let years = cfg.defaultYears || 8;
  let activeItem = null;

  const fx = {
    EGP: { rate: 1, ar: "ج.م", en: "EGP" },
    SAR: { rate: 0.075, ar: "ر.س", en: "SAR" },
    AED: { rate: 0.073, ar: "د.إ", en: "AED" }
  };

  const ui = {
    ar: {
      navPortfolio: "المشاريع والوحدات",
      navCalc: "حاسبة الأقساط",
      navOffice: "تواصل معانا",
      navBook: "احجز استشارة",
      heroExplore: "تصفح المختارات",
      heroWa: "واتساب مباشر",
      fAll: "الكل",
      viewDetails: "التفاصيل والحجز",
      calcKicker: "التخطيط المالي",
      calcTitle: "احسب المقدم والقسط حسب ميزانيتك",
      calcSub: "حدد الميزانية التقريبية ونسبة المقدم وعدد السنين، وابعت الحسبة مباشرة لفريق المبيعات عشان يرشحلك أنسب الوحدات المتاحة فعلياً.",
      calcBudgetLabel: "الميزانية التقديرية",
      calcDpLabel: "نسبة المقدم",
      calcYearsLabel: "مدة التقسيط",
      panelDpLabel: "المقدم التقديري",
      panelMonthly: "القسط الشهري التقديري",
      panelQuarterly: "القسط الربع سنوي",
      panelCta: "ابعت الميزانية على واتساب",
      panelNote: "حسبة استرشادية — الأسعار والتوافر وخطط السداد الفعلية يتم تأكيدها مع المستشار العقاري.",
      offKicker: "استشارة مباشرة",
      offTitle: "سجل بياناتك وهنتواصل معاك",
      addrLabel: "العنوان",
      phoneLabel: "واتساب / تليفون",
      emailLabel: "الإيميل",
      cbName: "الاسم بالكامل",
      cbPhone: "رقم الموبايل / واتساب",
      cbNote: "ملاحظات أو الميعاد المناسب (اختياري)",
      offSubmit: "ابعت الطلب على واتساب",
      drawerWa: "اسأل عن المشروع على واتساب",
      drawerCalc: "احسب الأقساط حسب ميزانيتك",
      yearsWord: "سنين",
      langBtn: "EN",
      previewNote: `معاينة خاصة مبنية بالكامل من صور وبيانات ${cfg.domain}`
    },
    en: {
      navPortfolio: "Portfolio",
      navCalc: "Payment Estimator",
      navOffice: "Contact",
      navBook: "Book Consultation",
      heroExplore: "Explore Portfolio",
      heroWa: "WhatsApp Direct",
      fAll: "All",
      viewDetails: "View Details",
      calcKicker: "Financial Planner",
      calcTitle: "Estimate Down Payment & Installments",
      calcSub: "Set your target budget, down payment, and term, then send it on WhatsApp for matching live inventory.",
      calcBudgetLabel: "Target Budget",
      calcDpLabel: "Down Payment",
      calcYearsLabel: "Term Length",
      panelDpLabel: "Est. Down Payment",
      panelMonthly: "Est. Monthly",
      panelQuarterly: "Quarterly",
      panelCta: "Send Budget on WhatsApp",
      panelNote: "Indicative estimate — actual prices, availability & terms confirmed by the advisor.",
      offKicker: "Direct Advisory",
      offTitle: "Request a Private Callback",
      addrLabel: "Address",
      phoneLabel: "WhatsApp / Call",
      emailLabel: "Email",
      cbName: "Full Name",
      cbPhone: "Mobile / WhatsApp",
      cbNote: "Notes or preferred call time (optional)",
      offSubmit: "Send Request on WhatsApp",
      drawerWa: "Enquire on WhatsApp",
      drawerCalc: "Estimate Installments",
      yearsWord: "Years",
      langBtn: "عربي",
      previewNote: `Private preview built exclusively from ${cfg.domain} assets`
    }
  };

  function money(egp) {
    const c = fx[currency];
    return `${Math.round(egp * c.rate).toLocaleString("en-US")} ${c[lang]}`;
  }

  function waHref(text) {
    return `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(text)}`;
  }

  function renderStatic() {
    const t = ui[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = `${cfg.brand[lang]} | ${cfg.taglineTitle[lang]}`;

    document.getElementById("currency-btn").textContent = currency;
    document.getElementById("lang-btn").textContent = t.langBtn;
    document.getElementById("hero-eyebrow").textContent = cfg.eyebrow[lang];
    document.getElementById("hero-title").textContent = cfg.taglineTitle[lang];
    document.getElementById("hero-lead").textContent = cfg.taglineLead[lang];
    document.getElementById("hero-wa").href = waHref(
      lang === "ar"
        ? `مساء الخير ${cfg.brand.ar}، عايز استشارة عن أنسب المشاريع المتاحة حالياً.`
        : `Hello ${cfg.brand.en}, I'd like to enquire about your current projects.`
    );

    const ledger = document.getElementById("hero-ledger");
    ledger.innerHTML = cfg.stats
      .map((s) => `<div><dt>${s.label[lang]}</dt><dd class="${s.num ? "num" : ""}">${s.val[lang]}</dd></div>`)
      .join("");

    document.getElementById("col-kicker").textContent = cfg.portfolioKicker[lang];
    document.getElementById("col-title").textContent = cfg.portfolioTitle[lang];
    document.getElementById("off-lead").textContent = cfg.officeLead[lang];
    document.getElementById("addr-val").textContent = cfg.address[lang];
    document.getElementById("cb-name").placeholder = t.cbName;
    document.getElementById("cb-phone").placeholder = t.cbPhone;
    document.getElementById("cb-note").placeholder = t.cbNote;
    document.getElementById("footer-copy").textContent = `© 2026 ${cfg.brand.en}`;
    document.getElementById("preview-note").textContent = params.get("live") === "1" ? "" : t.previewNote;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
  }

  function renderFilters() {
    const bar = document.getElementById("filter-bar");
    const cats = cfg.filters || [];
    bar.innerHTML = "";
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "filter-tab" + (activeFilter === "all" ? " active" : "");
    allBtn.textContent = ui[lang].fAll;
    allBtn.onclick = () => { activeFilter = "all"; renderFilters(); renderGrid(); };
    bar.appendChild(allBtn);

    cats.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-tab" + (activeFilter === f.key ? " active" : "");
      btn.textContent = f.label[lang];
      btn.onclick = () => { activeFilter = f.key; renderFilters(); renderGrid(); };
      bar.appendChild(btn);
    });
  }

  function renderGrid() {
    const t = ui[lang];
    const grid = document.getElementById("portfolio-grid");
    grid.innerHTML = "";
    const list = activeFilter === "all" ? cfg.items : cfg.items.filter((i) => i.category === activeFilter);
    list.forEach((item) => {
      const el = document.createElement("article");
      el.className = "card";
      el.innerHTML = `
        <div class="card-media">
          <img src="${item.img}" alt="${item.title[lang]}" loading="lazy" />
          <span class="card-tag">${item.tag[lang]}</span>
        </div>
        <div class="card-body">
          <p class="card-loc">${item.location[lang]}</p>
          <h3 class="card-title">${item.title[lang]}</h3>
          <div class="card-foot">
            <span class="card-meta">${item.meta[lang]}</span>
            <span class="card-link">${t.viewDetails}</span>
          </div>
        </div>
      `;
      el.onclick = () => openDrawer(item);
      grid.appendChild(el);
    });

    const sel = document.getElementById("cb-item");
    const prev = sel.value;
    sel.innerHTML = cfg.items.map((it) => `<option value="${it.title.en}">${it.title[lang]} — ${it.location[lang]}</option>`).join("");
    if (prev && cfg.items.some((x) => x.title.en === prev)) sel.value = prev;
  }

  function updateCalc() {
    const t = ui[lang];
    const dp = budgetEgp * (dpPct / 100);
    const rest = budgetEgp - dp;
    const monthly = rest / (years * 12);
    const quarterly = rest / (years * 4);

    document.getElementById("budget-out").textContent = money(budgetEgp);
    document.getElementById("dp-out").textContent = `${dpPct}%`;
    document.getElementById("years-out").textContent = `${years} ${t.yearsWord}`;
    document.getElementById("panel-budget").textContent = money(budgetEgp);
    document.getElementById("panel-dp").textContent = money(dp);
    document.getElementById("panel-bar-fill").style.width = `${dpPct}%`;
    document.getElementById("panel-monthly").textContent = money(monthly);
    document.getElementById("panel-quarterly").textContent = money(quarterly);
  }

  function openDrawer(item) {
    activeItem = item;
    document.getElementById("drawer-img").src = item.img;
    document.getElementById("drawer-img").alt = item.title[lang];
    document.getElementById("drawer-tag").textContent = item.tag[lang];
    document.getElementById("drawer-title").textContent = item.title[lang];
    document.getElementById("drawer-loc").textContent = item.location[lang];
    document.getElementById("drawer-meta").innerHTML = item.highlights[lang].map((h) => `<span>• ${h}</span>`).join("");
    document.getElementById("drawer-desc").textContent = item.desc[lang];
    document.getElementById("drawer-wa").href = waHref(
      lang === "ar"
        ? `مساء الخير ${cfg.brand.ar}، مهتم بمشروع *${item.title.ar}* (${item.location.ar}). ممكن آخر الأسعار والتوافر المتاح؟`
        : `Hello ${cfg.brand.en}, I'm interested in *${item.title.en}* (${item.location.en}). Please share current prices and availability.`
    );
    document.getElementById("drawer-backdrop").hidden = false;
    document.getElementById("item-drawer").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    document.getElementById("drawer-backdrop").hidden = true;
    document.getElementById("item-drawer").hidden = true;
    document.body.style.overflow = "";
    activeItem = null;
  }

  function wire() {
    const hdr = document.getElementById("site-header");
    window.addEventListener("scroll", () => hdr.classList.toggle("scrolled", window.scrollY > 56));

    document.getElementById("lang-btn").onclick = () => {
      lang = lang === "ar" ? "en" : "ar";
      renderStatic();
      renderFilters();
      renderGrid();
      updateCalc();
      if (activeItem) openDrawer(activeItem);
    };

    document.getElementById("currency-btn").onclick = () => {
      const seq = ["EGP", "SAR", "AED"];
      currency = seq[(seq.indexOf(currency) + 1) % seq.length];
      renderStatic();
      updateCalc();
    };

    const br = document.getElementById("budget-range");
    br.value = budgetEgp;
    br.oninput = (e) => { budgetEgp = Number(e.target.value); updateCalc(); };

    const dr = document.getElementById("dp-range");
    dr.value = dpPct;
    dr.oninput = (e) => { dpPct = Number(e.target.value); updateCalc(); };

    document.querySelectorAll("#years-bar button").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.y) === years);
      b.onclick = () => {
        document.querySelectorAll("#years-bar button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        years = Number(b.dataset.y);
        updateCalc();
      };
    });

    document.getElementById("calc-send").onclick = () => {
      const dp = budgetEgp * (dpPct / 100);
      const monthly = (budgetEgp - dp) / (years * 12);
      const msg =
        lang === "ar"
          ? `مساء الخير ${cfg.brand.ar}،\nبدور على وحدة في حدود ميزانية:\n• الميزانية: ${money(budgetEgp)}\n• المقدم (${dpPct}%): ${money(dp)}\n• مدة التقسيط: ${years} سنين (~${money(monthly)} شهرياً)\nممكن ترشحولي أنسب الوحدات المتاحة؟`
          : `Hello ${cfg.brand.en},\nLooking for matching options around:\n• Budget: ${money(budgetEgp)}\n• Down payment (${dpPct}%): ${money(dp)}\n• Term: ${years} yrs (~${money(monthly)}/mo)\nPlease share suitable live units.`;
      window.open(waHref(msg), "_blank", "noopener");
    };

    document.getElementById("callback-form").onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById("cb-name").value.trim();
      const phone = document.getElementById("cb-phone").value.trim();
      const projEn = document.getElementById("cb-item").value;
      const note = document.getElementById("cb-note").value.trim();
      const it = cfg.items.find((x) => x.title.en === projEn) || cfg.items[0];
      const msg =
        lang === "ar"
          ? `مساء الخير ${cfg.brand.ar}،\nاسمي: ${name}\nرقمي: ${phone}\nالمشروع: *${it.title.ar}*${note ? `\nملاحظة: ${note}` : ""}\nممكن تكلموني بتفاصيل التوافر والأسعار؟`
          : `Hello ${cfg.brand.en},\nName: ${name}\nMobile: ${phone}\nProject: *${it.title.en}*${note ? `\nNote: ${note}` : ""}\nPlease call me back with availability & prices.`;
      window.open(waHref(msg), "_blank", "noopener");
    };

    document.getElementById("drawer-close").onclick = closeDrawer;
    document.getElementById("drawer-backdrop").onclick = closeDrawer;
    document.getElementById("drawer-calc").onclick = () => {
      closeDrawer();
      document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
    };
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });
  }

  renderStatic();
  renderFilters();
  renderGrid();
  wire();
  updateCalc();
})();
