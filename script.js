(() => {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const rp = (n) => "Rp " + Number(n).toLocaleString("id-ID");

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  // Mobile menu
  const tbNav = $("#tbNav");
  $("#menuToggle").addEventListener("click", () => {
    const open = tbNav.classList.toggle("open");
    $("#menuToggle").setAttribute("aria-expanded", String(open));
  });
  $$("#tbNav a").forEach((a) => a.addEventListener("click", () => {
    tbNav.classList.remove("open");
    $("#menuToggle").setAttribute("aria-expanded", "false");
  }));

  // Data: Catalog
  const ITEMS = [
    {
      sku: "HP-01", cat: "baru", name: "Galaxy A55 5G (8/256)", meta: "Garansi resmi · Awesome Navy", price: 5499000,
      tint: "#eae8f7", color: "#312e81", kind: "phone",
      desc: "Unit baru segel dengan layar Super AMOLED 120Hz dan ketahanan air IP67.",
      specs: ["RAM 8 GB / Memori 256 GB", "Layar 6.6\" Super AMOLED 120Hz", "Baterai 5.000 mAh", "Garansi resmi 1 tahun"],
    },
    {
      sku: "HP-02", cat: "second", name: "iPhone 13 128GB", meta: "Second mulus · BH 92% · Fullset", price: 7850000,
      tint: "#fbeae5", color: "#e84a27", kind: "phone",
      desc: "Unit second pilihan lolos cek 20+ titik teknisi. Fullset box, layar & kamera original.",
      specs: ["Battery Health 92%", "True Tone & Face ID aktif", "Sinyal aman & fungsi 100%", "Garansi toko 30 hari"],
    },
    {
      sku: "HP-03", cat: "baru", name: "Redmi Note 13 Pro", meta: "Baru segel · 8/256GB · 67W", price: 3799000,
      tint: "#f4ede2", color: "#9a3412", kind: "phone",
      desc: "Kamera 200MP dengan fast charging 67W untuk aktivitas harian dan konten media sosial.",
      specs: ["RAM 8 GB / Memori 256 GB", "Kamera utama 200MP", "Fast charging 67W", "Garansi resmi 1 tahun"],
    },
    {
      sku: "HP-04", cat: "second", name: "iPhone 11 128GB", meta: "Second mulus · BH 89% · Unit+Box", price: 4650000,
      tint: "#e6e6e3", color: "#27272a", kind: "phone",
      desc: "Favorit harga terjangkau untuk perekaman video stabil dan penggunaan harian.",
      specs: ["Battery Health 89%", "Free tempered glass baru", "Bodi mulus 95%", "Garansi toko 30 hari"],
    },
    {
      sku: "HP-05", cat: "baru", name: "Poco X6 5G (12/256)", meta: "Baru segel · RAM lega gaming", price: 3999000,
      tint: "#f5f1d8", color: "#854d0e", kind: "phone",
      desc: "Chipset ngebut dengan layar tajam 1.5K cocok untuk game & multitasking berat.",
      specs: ["RAM 12 GB / Memori 256 GB", "Snapdragon 7s Gen 2", "Fast charging 67W", "Garansi resmi 1 tahun"],
    },
    {
      sku: "HP-06", cat: "second", name: "Oppo Reno 11F 5G", meta: "Second mulus · Pemakaian ringan", price: 3650000,
      tint: "#e4f0ed", color: "#115e59", kind: "phone",
      desc: "Desain tipis & ringan dengan hasil foto portrait jernih serta baterai awet.",
      specs: ["RAM 8 GB / Memori 256 GB", "Bodi mulus 98%", "Charger ori lengkap", "Garansi toko 30 hari"],
    },
    {
      sku: "AK-01", cat: "aksesoris", name: "Charger GaN 65W Fast", meta: "USB-C PD · 3 port ringkas", price: 185000,
      tint: "#e9e9e9", color: "#141414", kind: "charger",
      desc: "Adaptor GaN berproteksi suhu untuk pengisian cepat HP, tablet, hingga laptop ringan.",
      specs: ["Output maksimal 65W PD", "2× USB-C + 1× USB-A", "Proteksi arus berlebih", "Garansi toko 14 hari"],
    },
    {
      sku: "AK-02", cat: "aksesoris", name: "Tempered Glass + Case", meta: "Termasuk pasang di konter", price: 55000,
      tint: "#e6ecf2", color: "#1e3a8a", kind: "case",
      desc: "Paket pelindung layar & bodi untuk berbagai tipe Android dan iPhone.",
      specs: ["Pemasangan rapi gratis", "Case bening anti-kuning", "Layar tetap responsif", "Tersedia matte & clear"],
    },
  ];

  // Data: Tickets (demo)
  const TICKETS = {
    "SC-101": {
      device: "iPhone 13 — Ganti Baterai", inDate: "28 Des · 11.10", tech: "Teknisi Andi",
      step: 4, status: "SIAP DIAMBIL", done: true,
      note: "Baterai terpasang & lolos uji pengisian 30 menit. Bawa nota ini saat pengambilan.",
    },
    "SC-102": {
      device: "Redmi Note 12 — Ganti LCD", inDate: "28 Des · 13.45", tech: "Teknisi Raka",
      step: 3, status: "PROSES PERBAIKAN", done: false,
      note: "Layar baru sedang dipasang & diuji sentuh. Perkiraan selesai 17.30 WIB.",
    },
    "SC-103": {
      device: "Galaxy A32 — Port Charger", inDate: "28 Des · 15.05", tech: "Teknisi Andi",
      step: 2, status: "DIAGNOSA", done: false,
      note: "Sedang dicek fleksibel cas & arus daya. Akan konfirmasi biaya sebelum dikerjakan.",
    },
  };

  // Render hero workbench ledger
  $("#heroLedger").innerHTML = Object.entries(TICKETS).map(([code, t]) => `
    <button type="button" class="lr-item" data-jump-code="${code}">
      <div><strong>${code}</strong><small>${t.device}</small></div>
      <span class="lr-badge ${t.done ? "done" : "prog"}">${t.done ? "SIAP" : (t.step === 3 ? "PROSES" : "CEK")}</span>
    </button>
  `).join("");

  $("#heroLedger").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-jump-code]");
    if (!btn) return;
    $("#notaInput").value = btn.dataset.jumpCode;
    renderReceipt(btn.dataset.jumpCode);
    document.querySelector("#nota").scrollIntoView({ behavior: "smooth" });
  });

  // Mini SVG art
  function artSVG(it) {
    if (it.kind === "charger") {
      return `<svg viewBox="0 0 72 72" width="60" height="60" aria-hidden="true">
        <rect x="18" y="16" width="36" height="40" rx="6" fill="${it.color}"/>
        <rect x="26" y="8" width="5" height="9" fill="#5f5b53"/>
        <rect x="41" y="8" width="5" height="9" fill="#5f5b53"/>
        <path d="M38 26l-6 10h5l-2 10 6-10h-5l2-10z" fill="#e84a27"/>
      </svg>`;
    }
    if (it.kind === "case") {
      return `<svg viewBox="0 0 72 72" width="60" height="60" aria-hidden="true">
        <rect x="16" y="10" width="30" height="52" rx="5" fill="#fff" stroke="${it.color}" stroke-width="2.5"/>
        <rect x="25" y="15" width="30" height="48" rx="5" fill="${it.color}" opacity=".18" stroke="${it.color}" stroke-width="2"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 68 84" width="58" height="72" aria-hidden="true">
      <rect x="12" y="5" width="44" height="74" rx="7" fill="#141414"/>
      <rect x="16" y="9" width="36" height="66" rx="4" fill="${it.color}"/>
      <rect x="20" y="13" width="14" height="19" rx="3" fill="rgba(255,255,255,.22)"/>
      <circle cx="27" cy="19" r="3" fill="#141414"/>
      <circle cx="27" cy="27" r="3" fill="#141414"/>
    </svg>`;
  }

  // Catalog logic
  let cat = "all", query = "", viewMode = "grid";
  const labelCat = (c) => (c === "baru" ? "BARU" : c === "second" ? "SECOND" : "AKSESORIS");

  function renderCatalog() {
    const q = query.trim().toLowerCase();
    const list = ITEMS.filter((it) => {
      const mCat = cat === "all" || it.cat === cat;
      const mQ = !q || it.name.toLowerCase().includes(q) || it.meta.toLowerCase().includes(q) || it.sku.toLowerCase().includes(q);
      return mCat && mQ;
    });

    const box = $("#catalogItems");
    box.className = "catalog-items " + (viewMode === "list" ? "view-list" : "view-grid");
    $("#catEmpty").hidden = list.length > 0;

    box.innerHTML = list.map((it) => `
      <article class="item-card">
        <div class="ic-top">
          <span>#${it.sku}</span>
          <span class="ic-cond ${it.cat}">${labelCat(it.cat)}</span>
        </div>
        <div class="ic-art" style="background:${it.tint}">${artSVG(it)}</div>
        <div class="ic-body">
          <div>
            <h3>${it.name}</h3>
            <p class="ic-meta">${it.meta}</p>
          </div>
          <div class="ic-foot">
            <strong>${rp(it.price)}</strong>
            <button type="button" data-sku="${it.sku}">Cek →</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  $("#sideCats").addEventListener("click", (e) => {
    const btn = e.target.closest(".sc-btn");
    if (!btn) return;
    $$(".sc-btn").forEach((b) => b.classList.toggle("active", b === btn));
    cat = btn.dataset.cat;
    renderCatalog();
  });
  $("#catSearch").addEventListener("input", (e) => { query = e.target.value; renderCatalog(); });
  $$(".vs-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".vs-btn").forEach((b) => b.classList.toggle("active", b === btn));
      viewMode = btn.dataset.view;
      renderCatalog();
    });
  });

  renderCatalog();

  // Unit Modal
  const modal = $("#unitModal");
  let activeUnit = null;
  function openUnit(sku) {
    activeUnit = ITEMS.find((x) => x.sku === sku);
    if (!activeUnit) return;
    $("#umSku").textContent = `#${activeUnit.sku} · ${labelCat(activeUnit.cat)}`;
    $("#umTitle").textContent = activeUnit.name;
    $("#umPrice").textContent = rp(activeUnit.price) + " (ilustrasi)";
    $("#umDesc").textContent = activeUnit.desc;
    $("#umSpecs").innerHTML = activeUnit.specs.map((s) => `<li>${s}</li>`).join("");
    modal.hidden = false;
  }
  function closeUnit() { modal.hidden = true; }
  $("#catalogItems").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-sku]");
    if (btn) openUnit(btn.dataset.sku);
  });
  $("#spotOpenBtn").addEventListener("click", () => openUnit("HP-02"));
  $("#umClose").addEventListener("click", closeUnit);
  $("#umCancel").addEventListener("click", closeUnit);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeUnit(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeUnit(); });
  $("#umWaBtn").addEventListener("click", () => {
    if (!activeUnit) return;
    const msg = `Halo SinyalCare (Demo),\nApakah stok *${activeUnit.name}* (#${activeUnit.sku}, ${rp(activeUnit.price)}) masih tersedia?`;
    toast("Demo: pesan cek stok WA disiapkan");
    window.open("https://wa.me/6281300000000?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  // 02 Repair Board Ledger
  const REPAIRS = [
    {
      id: "lcd", title: "Ganti LCD / Layar Retak", time: "±45–60 mnt", warranty: "30 Hari",
      android: "Rp 350.000 — Rp 650.000", iphone: "Rp 550.000 — Rp 1.450.000", tablet: "Rp 450.000 — Rp 950.000",
      note: "Harga final menyesuaikan seri/model dan kualitas panel (OEM / Original).",
    },
    {
      id: "battery", title: "Ganti Baterai Drop / Kembung", time: "±30 mnt", warranty: "30 Hari",
      android: "Rp 150.000 — Rp 280.000", iphone: "Rp 220.000 — Rp 480.000", tablet: "Rp 250.000 — Rp 450.000",
      note: "Disertai pengecekan arus charger agar baterai baru tahan lama.",
    },
    {
      id: "port", title: "Port Charger / Konektor Cas", time: "±45 mnt", warranty: "30 Hari",
      android: "Rp 120.000 — Rp 220.000", iphone: "Rp 180.000 — Rp 320.000", tablet: "Rp 180.000 — Rp 350.000",
      note: "Jika hanya kotor, jasa pembersihan port mulai Rp 35.000.",
    },
    {
      id: "software", title: "Software / Bootloop / Reset", time: "±45–90 mnt", warranty: "7 Hari",
      android: "Rp 85.000 — Rp 150.000", iphone: "Rp 120.000 — Rp 250.000", tablet: "Rp 100.000 — Rp 180.000",
      note: "Harap siapkan akun Google atau Apple ID pemilik asli unit.",
    },
    {
      id: "camera", title: "Kamera / Speaker / Mic", time: "±45–60 mnt", warranty: "30 Hari",
      android: "Rp 140.000 — Rp 320.000", iphone: "Rp 250.000 — Rp 650.000", tablet: "Rp 200.000 — Rp 400.000",
      note: "Hasil suara dan fokus kamera dites langsung bersama pelanggan.",
    },
    {
      id: "water", title: "Kena Air / Mati Total", time: "Cek 1–2 jam", warranty: "Sesuai tindakan",
      android: "Mulai Rp 150.000", iphone: "Mulai Rp 250.000", tablet: "Mulai Rp 250.000",
      note: "Diagnosa transparan tanpa paksaan bila unit tidak jadi diperbaiki.",
    },
  ];

  let rBrand = "android", rSelected = "lcd";
  const BRAND_LABEL = { android: "Android", iphone: "iPhone", tablet: "Tablet" };

  function renderBoard() {
    $("#repairBoard").innerHTML = REPAIRS.map((r) => `
      <button type="button" class="board-row ${r.id === rSelected ? "selected" : ""}" data-rid="${r.id}">
        <strong>${r.title}</strong>
        <span class="mono">${r.time}</span>
        <span class="mono">${r.warranty}</span>
        <span class="price">${r[rBrand]}</span>
        <span class="pick">${r.id === rSelected ? "✓ DIPILIH" : "PILIH →"}</span>
      </button>
    `).join("");

    const cur = REPAIRS.find((x) => x.id === rSelected);
    $("#bsTitle").textContent = `${cur.title} (${BRAND_LABEL[rBrand]})`;
    $("#bsNote").textContent = cur.note;
    $("#bsPrice").textContent = cur[rBrand];
  }

  $("#repairTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".rt-btn");
    if (!btn) return;
    $$(".rt-btn").forEach((b) => b.classList.toggle("active", b === btn));
    rBrand = btn.dataset.brand;
    renderBoard();
  });
  $("#repairBoard").addEventListener("click", (e) => {
    const row = e.target.closest("[data-rid]");
    if (!row) return;
    rSelected = row.dataset.rid;
    renderBoard();
  });
  $("#bsWaBtn").addEventListener("click", () => {
    const cur = REPAIRS.find((x) => x.id === rSelected);
    const msg = `Halo Teknisi SinyalCare (Demo),\nSaya ingin booking servis:\n- Perangkat: ${BRAND_LABEL[rBrand]}\n- Perbaikan: ${cur.title}\n- Estimasi: ${cur[rBrand]}`;
    toast("Demo: pesan booking servis disiapkan");
    window.open("https://wa.me/6281300000000?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });
  renderBoard();

  // 03A Thermal Receipt Tracker
  function renderReceipt(raw) {
    const code = raw.trim().toUpperCase();
    const t = TICKETS[code];
    if (!t) {
      $("#receiptCard").innerHTML = `<p class="rc-note">Kode <strong>${code || "-"}</strong> belum ada di data demo. Coba <strong>SC-101</strong>, <strong>SC-102</strong>, atau <strong>SC-103</strong>.</p>`;
      return;
    }
    const steps = ["TERIMA", "DIAGNOSA", "PROSES", "SIAP"];
    $("#receiptCard").innerHTML = `
      <div class="rc-top">
        <strong>SINYALCARE WORKSHOP</strong>
        <span>STRUK SIMULASI · NO. ${code}</span>
      </div>
      <div class="rc-rows">
        <div class="rc-row"><span>UNIT</span><strong>${t.device}</strong></div>
        <div class="rc-row"><span>MASUK</span><strong>${t.inDate}</strong></div>
        <div class="rc-row"><span>TEKNISI</span><strong>${t.tech}</strong></div>
      </div>
      <div class="rc-status-stamp ${t.done ? "" : "prog"}">${t.status}</div>
      <div class="rc-steps">
        ${steps.map((s, i) => {
          const n = i + 1;
          const cls = n < t.step ? "done" : (n === t.step ? (t.done ? "done" : "on") : "");
          return `<div class="${cls}">${n}. ${s}</div>`;
        }).join("")}
      </div>
      <div class="rc-note">${t.note}</div>
      <div class="rc-barcode" aria-hidden="true"></div>
    `;
  }

  $("#notaForm").addEventListener("submit", (e) => {
    e.preventDefault();
    renderReceipt($("#notaInput").value);
  });
  $$(".sample-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $("#notaInput").value = btn.dataset.code;
      renderReceipt(btn.dataset.code);
    });
  });
  renderReceipt("SC-102");

  // 03B Trade-In Verdict
  const GRADES = {
    a: { title: "Grade A · Nilai tukar 85% – 95% acuan toko", text: "Cocok untuk upgrade cepat. Jika nota pembelian asli masih ada, proses taksir biasanya selesai kurang dari 10 menit." },
    b: { title: "Grade B · Nilai tukar 65% – 80% acuan toko", text: "Lecet halus pemakaian tidak masalah selama layar, kamera, sinyal, dan pengisian daya berfungsi normal." },
    c: { title: "Grade C · Nilai tukar 40% – 65% setelah hitung minus", text: "Tetap diterima! Potongan menyesuaikan estimasi perbaikan sparepart agar harga akhir tetap terbuka." },
  };
  function renderTrade(g) {
    $("#tradeVerdict").innerHTML = `<strong>${GRADES[g].title}</strong><span>${GRADES[g].text}</span>`;
  }
  $("#tradeMatrix").addEventListener("click", (e) => {
    const row = e.target.closest("[data-grade]");
    if (!row) return;
    $$(".tm-row").forEach((r) => r.classList.toggle("active", r === row));
    renderTrade(row.dataset.grade);
  });
  renderTrade("a");

  // Copy address
  $("#copyAddrBtn").addEventListener("click", async () => {
    const addr = "Jl. Pemuda Raya No. 42, " + $("#addrText").textContent.trim();
    try {
      await navigator.clipboard.writeText(addr);
      toast("Alamat toko demo disalin");
    } catch {
      toast(addr);
    }
  });
})();
