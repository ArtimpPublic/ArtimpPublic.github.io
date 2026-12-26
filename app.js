/* ==========================================================================
   ARTIMP PUBLICIDAD CALI — MOTOR INTERACTIVO (3D + YOUTUBE LITE + COTIZADOR)
   ========================================================================== */

const WHATSAPP_NUMBER = "573167283557";
const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@artimppublicidad164";

// ============================================================================
// CONFIGURA AQUÍ TUS 4 VIDEOS DE YOUTUBE (@artimppublicidad164)
// Solo pega el ID de cada video (Ej: de https://youtu.be/AbCdEf12345 -> "AbCdEf12345")
// Si queda vacío "", abrirá tu canal oficial al hacer clic.
// ============================================================================
const YOUTUBE_VIDEOS = [
  {
    videoId: "MWrwUqiQDK8",
    category: "Avisos 3D LED",
    duration: "HD",
    title: "Avisos Volumétricos 3D, Acrílico y Neón Flex en Cali",
    description: "Acabados reales en taller: corte CNC, letras corpóreas con iluminación LED y montaje profesional para fachadas comerciales.",
    thumb: "assets/atelier-artimp.jpg"
  },
  {
    videoId: "oKfrnEbYosI",
    category: "Menús Digitales QR",
    duration: "HD",
    title: "Menú Digital QR Interactivo con Pedidos Directos a WhatsApp",
    description: "Demostración en vivo: tus clientes escanean en mesa, eligen sus platos y envían el pedido sin comisiones ni mensualidades.",
    thumb: "assets/atelier-artimp.jpg"
  },
  {
    videoId: "HMwpUmL-nmw",
    category: "Litografía & UV",
    duration: "HD",
    title: "Tarjetas con Brillo UV Sectorizado y Código QR Integrado",
    description: "Impresión offset y digital en propalcote 300g con plastificado mate aterciopelado y reserva de brillo UV.",
    thumb: "assets/atelier-artimp.jpg"
  },
  {
    videoId: "invuwuURy5g",
    category: "Mostrador POP",
    duration: "HD",
    title: "Habladores QR Duales para Pagos Nequi y Reseñas Google 5★",
    description: "Agiliza los cobros en caja (Nequi, Daviplata, Bre-B) y multiplica tus calificaciones en Google Maps.",
    thumb: "assets/atelier-artimp.jpg"
  }
];

let activeVideoIndex = 0;
let demoCart = [];
let selectedProducts = [];
let threeSceneInitialized = false;

/* ==========================================================================
   1. ANIMACIÓN GRÁFICA INTERACTIVA: IMPRESIÓN CMYK + DISEÑO EN VIVO
   ========================================================================== */
function loadThreeJsDeferred() {
  const container = document.getElementById("hero-3d-stage");
  if (!container || threeSceneInitialized) return;
  threeSceneInitialized = true;

  container.innerHTML = `
    <div class="cmyk-grid-bg relative w-full h-full flex items-center justify-center p-4 select-none overflow-hidden">
      <!-- Indicador superior -->
      <div class="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-[10px] font-bold text-slate-200">
        <span class="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>
        <span>DISEÑO + IMPRESIÓN CMYK</span>
      </div>

      <!-- Lápiz gráfico flotante -->
      <div class="cmyk-pencil-float absolute top-4 right-4 z-20 w-10 h-10 rounded-xl bg-slate-900/90 border border-orange-400/50 flex items-center justify-center shadow-lg shadow-orange-500/20" title="Diseño Gráfico Vectorial">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 19l7-7 3 3-7 7-3-3z" stroke="#38BDF8" fill="rgba(56,189,248,0.18)"/>
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" stroke="#F97316" fill="rgba(249,115,22,0.15)"/>
          <circle cx="11" cy="11" r="2" stroke="#FACC15"/>
        </svg>
      </div>

      <!-- Lienzo interactivo con inclinación 3D -->
      <div id="cmyk-tilt-card" class="cmyk-tilt-wrapper relative w-[245px] sm:w-[270px] h-[168px] sm:h-[178px] rounded-xl shadow-2xl">
        <!-- Guías de corte de imprenta en las 4 esquinas -->
        <span class="absolute -top-2 -left-2 w-3 h-3 border-t-2 border-l-2 border-sky-400/70"></span>
        <span class="absolute -top-2 -right-2 w-3 h-3 border-t-2 border-r-2 border-pink-400/70"></span>
        <span class="absolute -bottom-2 -left-2 w-3 h-3 border-b-2 border-l-2 border-yellow-400/70"></span>
        <span class="absolute -bottom-2 -right-2 w-3 h-3 border-b-2 border-r-2 border-slate-400/70"></span>

        <!-- CAPA 1: BOCETO VECTORIAL (ANTES DE IMPRIMIR) -->
        <div class="absolute inset-0 rounded-xl bg-slate-900/95 border border-dashed border-sky-500/40 p-4 flex flex-col justify-between overflow-hidden">
          <div class="flex items-center justify-between">
            <span class="text-[9px] font-mono text-sky-400/70 uppercase">BOCETO.AI · 300 DPI</span>
            <span class="text-[9px] font-mono text-slate-500">+ REGISTRO</span>
          </div>
          <div class="space-y-1.5">
            <div class="font-heading text-2xl font-extrabold tracking-tight text-transparent" style="-webkit-text-stroke: 1px rgba(56,189,248,0.55);">
              ARTIMP
            </div>
            <div class="h-1.5 w-32 rounded-full border border-sky-500/35"></div>
            <div class="h-1.5 w-20 rounded-full border border-slate-600/60"></div>
          </div>
          <div class="flex items-center gap-1.5">
            <span class="w-5 h-2 rounded-xs border border-sky-400/40"></span>
            <span class="w-5 h-2 rounded-xs border border-pink-400/40"></span>
            <span class="w-5 h-2 rounded-xs border border-yellow-400/40"></span>
            <span class="w-5 h-2 rounded-xs border border-slate-400/40"></span>
          </div>
        </div>

        <!-- CAPA 2: PIEZA IMPRESA A TODO COLOR CMYK + BRILLO UV -->
        <div class="cmyk-printed-layer absolute inset-0 rounded-xl bg-white border border-slate-200 p-4 flex flex-col justify-between overflow-hidden shadow-lg">
          <div class="flex items-center justify-between">
            <span class="text-[9px] font-mono font-bold text-sky-700 uppercase">FULL COLOR CMYK</span>
            <span class="px-1.5 py-0.5 rounded bg-orange-100 text-orange-700 text-[9px] font-bold">BRILLO UV</span>
          </div>

          <div class="space-y-1">
            <div class="font-heading text-2xl font-extrabold tracking-tight bg-gradient-to-r from-sky-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              ARTIMP
            </div>
            <div class="text-[10px] font-bold text-slate-800 uppercase tracking-wide">
              El Arte de la Impresión · Cali
            </div>
            <div class="text-[9px] text-slate-500 font-medium">
              Avisos 3D LED · Litografía · Menús QR
            </div>
          </div>

          <!-- Barras de calibración CMYK reales -->
          <div class="flex items-center justify-between pt-1 border-t border-slate-100">
            <div class="flex items-center gap-1.5">
              <span class="px-1.5 py-0.5 rounded-xs bg-[#00AEEF] text-white text-[8px] font-black">C</span>
              <span class="px-1.5 py-0.5 rounded-xs bg-[#EC008C] text-white text-[8px] font-black">M</span>
              <span class="px-1.5 py-0.5 rounded-xs bg-[#FFF200] text-slate-900 text-[8px] font-black">Y</span>
              <span class="px-1.5 py-0.5 rounded-xs bg-[#0F172A] text-white text-[8px] font-black">K</span>
            </div>
            <span class="material-symbols-outlined text-slate-800 text-[18px]">qr_code_2</span>
          </div>

          <!-- Destello diagonal de Brillo UV -->
          <div class="cmyk-uv-gloss pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/80 to-transparent"></div>
        </div>

        <!-- RIEL Y CABEZAL DE IMPRESIÓN CMYK EN MOVIMIENTO -->
        <div class="cmyk-print-rail pointer-events-none absolute left-0 right-0 z-30 -translate-y-1/2">
          <!-- Haz láser / curado UV -->
          <div class="w-full h-[2px] bg-gradient-to-r from-sky-400 via-pink-500 to-yellow-400 shadow-[0_0_12px_rgba(14,165,233,0.95)]"></div>
          <!-- Carro con 4 inyectores CMYK -->
          <div class="cmyk-carriage mx-auto -mt-3 w-20 h-5 rounded-md bg-slate-900 border border-slate-600 shadow-lg flex items-center justify-center gap-1 px-1.5">
            <span class="w-2.5 h-2.5 rounded-full bg-[#00AEEF] shadow-[0_0_6px_#00AEEF]"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-[#EC008C] shadow-[0_0_6px_#EC008C]"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-[#FFF200] shadow-[0_0_6px_#FFF200]"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-slate-200 border border-slate-950"></span>
          </div>
        </div>
      </div>

      <!-- Pie interactivo de tintas CMYK -->
      <div class="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between text-[10px] font-bold">
        <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-700/80 text-slate-300">
          <span class="w-2 h-2 rounded-full bg-[#00AEEF]"></span>
          <span class="w-2 h-2 rounded-full bg-[#EC008C]"></span>
          <span class="w-2 h-2 rounded-full bg-[#FFF200]"></span>
          <span class="w-2 h-2 rounded-full bg-white"></span>
          <span class="ml-1">Alta Precisión Offset &amp; UV</span>
        </div>
        <span class="hidden sm:inline-block px-2 py-1 rounded-lg bg-slate-900/85 border border-slate-700/70 text-sky-300 font-mono">
          CALI · 300 DPI
        </span>
      </div>
    </div>
  `;

  // Inclinación 3D suave al mover el cursor sobre la tarjeta
  const tiltCard = document.getElementById("cmyk-tilt-card");
  if (tiltCard) {
    container.addEventListener("pointermove", (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) - 0.5;
      const ny = ((e.clientY - rect.top) / rect.height) - 0.5;
      tiltCard.style.transform = `perspective(800px) rotateY(${nx * 18}deg) rotateX(${-ny * 14}deg)`;
    });
    container.addEventListener("pointerleave", () => {
      tiltCard.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg)";
    });
  }
}
/* ==========================================================================
   1B. SWITCH DEL HERO: ESTUDIO CMYK / TALLER REAL / NOCHE LED
   ========================================================================== */
function switchHeroView(mode) {
  const modes = {
    "3d": { stage: "hero-3d-stage", btn: "btn-hero-3d" },
    photo: { stage: "hero-photo-stage", btn: "btn-hero-photo" },
    led: { stage: "hero-led-stage", btn: "btn-hero-led" }
  };
  Object.entries(modes).forEach(([key, cfg]) => {
    const stageEl = document.getElementById(cfg.stage);
    const btnEl = document.getElementById(cfg.btn);
    const active = key === mode;
    if (stageEl) stageEl.classList.toggle("hidden", !active);
    if (btnEl) {
      btnEl.classList.toggle("bg-sky-600", active);
      btnEl.classList.toggle("text-white", active);
      btnEl.classList.toggle("text-slate-300", !active);
    }
  });
}

/* ==========================================================================
   1C. SIMULADOR DÍA VS. NOCHE LED (TAB AVISOS 3D)
   ========================================================================== */
function initLedSimulator() {
  const stage = document.getElementById("led-sim-stage");
  const slider = document.getElementById("led-night-slider");
  const status = document.getElementById("led-sim-status");
  const btnDay = document.getElementById("btn-led-day");
  const btnNight = document.getElementById("btn-led-night");
  if (!stage || !slider) return;

  const applyLevel = (val) => {
    const pct = Math.max(0, Math.min(100, Number(val)));
    stage.style.setProperty("--night-level", (pct / 100).toFixed(2));
    slider.value = String(pct);
    if (status) {
      status.textContent = pct < 35
        ? `☀️ Luz de Día · ${pct}%`
        : pct < 68
          ? `🌆 Atardecer · ${pct}%`
          : `🌙 Noche LED · ${pct}%`;
    }
    if (btnDay && btnNight) {
      const isNight = pct >= 50;
      btnNight.classList.toggle("bg-sky-600", isNight);
      btnNight.classList.toggle("text-white", isNight);
      btnNight.classList.toggle("bg-slate-800", !isNight);
      btnDay.classList.toggle("bg-amber-400", !isNight);
      btnDay.classList.toggle("text-slate-950", !isNight);
      btnDay.classList.toggle("bg-slate-800", isNight);
      btnDay.classList.toggle("text-amber-300", isNight);
    }
  };

  slider.addEventListener("input", (e) => applyLevel(e.target.value));
  if (btnDay) btnDay.addEventListener("click", () => applyLevel(10));
  if (btnNight) btnNight.addEventListener("click", () => applyLevel(90));
  applyLevel(slider.value);
}

/* ==========================================================================
   1D. INSPECTOR TÁCTIL 3D: RESERVA BRILLO UV & FOIL DORADO (TAB LITOGRAFÍA)
   ========================================================================== */
function initUvCardInspector() {
  const card = document.getElementById("uv-inspector-card");
  if (!card) return;

  const updateTilt = (clientX, clientY) => {
    const rect = card.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    card.style.setProperty("--uv-x", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--uv-y", `${(py * 100).toFixed(1)}%`);
    card.style.setProperty("--uv-ry", `${((px - 0.5) * 18).toFixed(2)}deg`);
    card.style.setProperty("--uv-rx", `${((0.5 - py) * 14).toFixed(2)}deg`);
  };

  card.addEventListener("pointermove", (e) => updateTilt(e.clientX, e.clientY));
  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--uv-x", "35%");
    card.style.setProperty("--uv-y", "30%");
    card.style.setProperty("--uv-ry", "0deg");
    card.style.setProperty("--uv-rx", "0deg");
  });
}

/* ==========================================================================
   2. MENÚ MÓVIL & PESTAÑAS DE SERVICIOS
   ========================================================================== */
function toggleMobileDrawer(force) {
  const drawer = document.getElementById("mobile-drawer");
  const btn = document.getElementById("mobile-menu-btn");
  const icon = document.getElementById("mobile-menu-icon");
  if (!drawer) return;
  const shouldOpen = typeof force === "boolean" ? force : drawer.classList.contains("hidden");
  drawer.classList.toggle("hidden", !shouldOpen);
  if (btn) btn.setAttribute("aria-expanded", String(shouldOpen));
  if (icon) icon.textContent = shouldOpen ? "close" : "menu";
}

function switchServiceTab(tabId) {
  document.querySelectorAll(".service-tab-content").forEach((c) => {
    c.classList.add("hidden");
    c.classList.remove("tab-fade-in");
  });
  document.querySelectorAll(".service-tab-btn").forEach((btn) => {
    btn.classList.remove("bg-sky-600", "text-white", "shadow-sm");
    btn.classList.add("bg-transparent", "text-slate-600");
  });

  const activeContent = document.getElementById("content-" + tabId);
  const activeBtn = document.getElementById("btn-" + tabId);
  if (activeContent) {
    activeContent.classList.remove("hidden");
    activeContent.classList.add("tab-fade-in");
  }
  if (activeBtn) {
    activeBtn.classList.add("bg-sky-600", "text-white", "shadow-sm");
    activeBtn.classList.remove("bg-transparent", "text-slate-600");
  }
}

/* ==========================================================================
   3. REPRODUCTOR YOUTUBE LITE-EMBED (SIN PESO INICIAL)
   ========================================================================== */
function renderYoutubePlaylist() {
  const grid = document.getElementById("youtube-playlist-grid");
  if (!grid) return;

  grid.innerHTML = YOUTUBE_VIDEOS.map((vid, idx) => {
    const poster = vid.videoId
      ? `https://i.ytimg.com/vi/${vid.videoId}/hqdefault.jpg`
      : vid.thumb;
    const isActive = idx === activeVideoIndex;

    return `
      <button
        type="button"
        onclick="selectVideoProject(${idx})"
        class="text-left cursor-pointer group p-3 rounded-2xl bg-slate-900/95 border ${isActive ? "border-sky-400 ring-1 ring-sky-400/60" : "border-slate-700/70 hover:border-sky-500/60"} transition-all"
      >
        <div class="relative aspect-video rounded-xl overflow-hidden bg-slate-950 mb-2.5">
          <img src="${poster}" alt="${vid.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          <div class="absolute inset-0 bg-slate-950/35 flex items-center justify-center">
            <span class="w-10 h-10 rounded-full bg-red-600/95 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <span class="material-symbols-outlined text-[22px] ml-0.5">play_arrow</span>
            </span>
          </div>
          <span class="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white font-bold">${vid.duration}</span>
        </div>
        <div class="text-[10px] font-bold text-sky-400 uppercase tracking-normal">${vid.category}</div>
        <h4 class="text-xs font-bold text-white line-clamp-2 mt-1 group-hover:text-sky-300 transition-colors">${vid.title}</h4>
      </button>
    `;
  }).join("");
}

function selectVideoProject(index, autoplay = true) {
  activeVideoIndex = index;
  const vid = YOUTUBE_VIDEOS[index];
  if (!vid) return;
  renderYoutubePlaylist();

  const stage = document.getElementById("cinema-player-stage");
  if (!stage) return;

  if (vid.videoId && autoplay) {
    stage.innerHTML = `
      <iframe
        class="w-full h-full"
        src="https://www.youtube-nocookie.com/embed/${vid.videoId}?autoplay=1&rel=0"
        title="${vid.title}"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    `;
    return;
  }

  const poster = vid.videoId
    ? `https://i.ytimg.com/vi/${vid.videoId}/maxresdefault.jpg`
    : vid.thumb;

  stage.innerHTML = `
    <img alt="${vid.title}" class="w-full h-full object-cover opacity-85" src="${poster}" onerror="this.src='assets/atelier-artimp.jpg'" />
    <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
    <button
      type="button"
      onclick="playCinemaVideo()"
      aria-label="Reproducir ${vid.title}"
      class="absolute inset-0 flex items-center justify-center group cursor-pointer"
    >
      <div class="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
        <span class="animate-ping absolute inline-flex h-20 w-20 rounded-full bg-red-500/40 opacity-75"></span>
        <div class="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600 flex items-center justify-center text-white shadow-2xl shadow-red-600/50">
          <span class="material-symbols-outlined text-[38px] sm:text-[44px] ml-1">play_arrow</span>
        </div>
      </div>
    </button>
    <div class="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-none">
      <div class="space-y-1">
        <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-slate-900/90 border border-slate-700 text-sky-400 font-mono text-[11px] font-bold uppercase">${vid.category}</div>
        <h3 class="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-white">${vid.title}</h3>
        <p class="text-xs sm:text-sm text-slate-300 max-w-2xl">${vid.description}</p>
      </div>
      <span class="px-3 py-1 rounded-full bg-sky-950/90 border border-sky-600/40 text-sky-300 text-xs font-mono font-bold self-start sm:self-auto shrink-0">@artimppublicidad164</span>
    </div>
  `;
}

function playCinemaVideo() {
  const vid = YOUTUBE_VIDEOS[activeVideoIndex];
  if (vid && vid.videoId) {
    selectVideoProject(activeVideoIndex, true);
  } else {
    window.open(YOUTUBE_CHANNEL_URL, "_blank", "noopener");
  }
}

/* ==========================================================================
   4. VITRINA REAL CONECTADA A catalogo-data.js
   ========================================================================== */
function renderFeaturedShowcase() {
  const grid = document.getElementById("featured-showcase-grid");
  if (!grid || !Array.isArray(window.ARTIMP_CATALOGO)) return;

  const featured = window.ARTIMP_CATALOGO.filter((item) => item.featured).slice(0, 8);
  grid.innerHTML = featured.map((item) => `
    <a href="catalogo.html?item=${encodeURIComponent(item.slug)}" class="rounded-2xl overflow-hidden bg-white border border-slate-200 hover:border-sky-500 transition-all duration-300 group flex flex-col shadow-xs hover:shadow-md">
      <div class="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img src="${item.thumb}" alt="${item.title} - ARTIMP Publicidad Cali" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <span class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-900/85 backdrop-blur-md text-[10px] font-bold text-amber-300 inline-flex items-center gap-1">
          <span class="material-symbols-outlined text-[12px]">verified</span>Real
        </span>
      </div>
      <div class="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-1.5">
        <div>
          <span class="text-[10px] text-sky-700 uppercase font-bold block">${item.categoryLabel}</span>
          <h3 class="font-heading text-sm sm:text-[15px] text-slate-900 font-bold leading-snug group-hover:text-sky-600 transition-colors pt-0.5">${item.title}</h3>
        </div>
        <span class="text-xs text-slate-500 truncate hidden sm:block">${item.technique}</span>
      </div>
    </a>
  `).join("");
}

/* ==========================================================================
   5. SIMULADOR INTERACTIVO MENÚ DIGITAL QR
   ========================================================================== */
function filterDemoMenu(category) {
  document.querySelectorAll(".menu-tab").forEach((tab) => {
    tab.classList.remove("bg-sky-500", "text-white", "font-bold");
    tab.classList.add("bg-slate-800", "text-slate-300");
  });
  const activeTab = document.getElementById("tab-" + category);
  if (activeTab) {
    activeTab.classList.add("bg-sky-500", "text-white", "font-bold");
    activeTab.classList.remove("bg-slate-800", "text-slate-300");
  }
  document.querySelectorAll(".menu-card").forEach((card) => {
    card.style.display = category === "todos" || card.classList.contains(category) ? "flex" : "none";
  });
}

function addDemoItem(name, price) {
  demoCart.push({ name, price });
  const counter = document.getElementById("demo-cart-counter");
  if (counter) {
    const total = demoCart.reduce((acc, curr) => acc + curr.price, 0);
    counter.innerText = `${demoCart.length} plato(s) · $${total.toLocaleString("es-CO")}`;
    counter.classList.add("text-sky-400");
  }
}

function sendDemoWhatsApp() {
  if (demoCart.length === 0) {
    addDemoItem("Punta de Anca 350g", 38000);
  }
  const itemsList = demoCart.map((item) => `• ${item.name} ($${item.price.toLocaleString("es-CO")})`).join("\n");
  const total = demoCart.reduce((acc, curr) => acc + curr.price, 0);
  const msg =
    `¡Hola ARTIMP! Acabo de probar la Demo de Menú Digital QR en su página web y quiero cotizar uno para mi negocio.\n\n` +
    `*Orden de prueba realizada:*\n${itemsList}\n*Total muestra:* $${total.toLocaleString("es-CO")} COP\n\n` +
    `¿Me regalan información para implementarlo en mi local?`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
}

/* ==========================================================================
   6. COTIZADOR INTELIGENTE EN 3 PASOS + VISTA PREVIA EN VIVO
   ========================================================================== */
function toggleProductChip(btn, productName) {
  if (selectedProducts.includes(productName)) {
    selectedProducts = selectedProducts.filter((p) => p !== productName);
    btn.classList.remove("bg-sky-600", "text-white", "border-sky-600");
    btn.classList.add("bg-white", "text-slate-700", "border-slate-200");
  } else {
    selectedProducts.push(productName);
    btn.classList.add("bg-sky-600", "text-white", "border-sky-600");
    btn.classList.remove("bg-white", "text-slate-700", "border-slate-200");
  }
  updateCotizadorPreview();
}

function computeCotizadorEta(items) {
  if (items.length === 0) return "A confirmar según especificaciones";
  if (items.includes("Avisos 3D / Fachada")) return "5 a 10 días hábiles (según medidas y montaje)";
  if (items.includes("Página Web Comercial")) return "5 a 8 días hábiles (entrega online)";
  if (items.includes("Stickers, Empaques y Bolsas") || items.includes("Volantes y Papelería")) return "3 a 6 días hábiles";
  if (items.includes("Videos & Reels Comerciales")) return "2 a 5 días hábiles por pieza";
  if (items.includes("Menú Digital QR") || items.includes("Hablador Nequi & Google")) return "1 a 3 días hábiles";
  return "2 a 5 días hábiles aprox.";
}

function buildCotizadorMessage() {
  const selectedRadio = document.querySelector('input[name="cotiz-linea"]:checked');
  const linea = selectedRadio ? selectedRadio.value : "Comercial Estándar";
  const nombre = document.getElementById("cotiz-nombre")?.value.trim() || "Por confirmar";
  const ciudad = document.getElementById("cotiz-ciudad")?.value.trim() || "Cali";
  const detalles = document.getElementById("cotiz-detalles")?.value.trim() || "Por definir con asesor";
  const eta = computeCotizadorEta(selectedProducts);

  const productosStr = selectedProducts.length > 0
    ? selectedProducts.map((p) => `  • ${p}`).join("\n")
    : "  • Asesoría integral de portafolio";

  return (
    `*SOLICITUD DE COTIZACIÓN · ARTIMP CALI*\n` +
    `-----------------------------------------\n` +
    `*Negocio / Cliente:* ${nombre}\n` +
    `*Ubicación:* ${ciudad}\n` +
    `*Línea Seleccionada:* ${linea}\n` +
    `*Tiempo estimado ref.:* ${eta}\n\n` +
    `*Productos de Interés:*\n${productosStr}\n\n` +
    `*Detalles / Medidas:* ${detalles}\n` +
    `-----------------------------------------\n` +
    `Hola equipo de ARTIMP, configuré estos requerimientos en su sitio web. Deseo recibir cotización formal y asesoría.`
  );
}

function updateCotizadorPreview() {
  const preview = document.getElementById("whatsapp-message-preview");
  if (preview) preview.innerText = buildCotizadorMessage();
  const etaBadge = document.getElementById("cotiz-eta-badge");
  if (etaBadge) {
    const etaText = computeCotizadorEta(selectedProducts);
    etaBadge.innerHTML = `<span class="material-symbols-outlined text-sky-600 text-[18px] shrink-0">schedule</span><span><strong>Tiempo estimado:</strong> ${etaText}</span>`;
  }
}

const QUOTE_COMBOS = {
  inauguracion: {
    linea: "Premium Corporativa",
    productos: ["Diseño de Logotipo / Marca", "Avisos 3D / Fachada", "Tarjetas Brillo UV / QR", "Volantes y Papelería"]
  },
  restaurante: {
    linea: "Híbrida Físico + Web",
    productos: ["Menú Digital QR", "Hablador Nequi & Google", "Volantes y Papelería"]
  },
  digital360: {
    linea: "Híbrida Físico + Web",
    productos: ["Página Web Comercial", "Videos & Reels Comerciales", "Tarjetas Brillo UV / QR"]
  }
};

function applyQuoteCombo(comboKey) {
  const combo = QUOTE_COMBOS[comboKey];
  if (!combo) return;

  const radio = document.querySelector(`input[name="cotiz-linea"][value="${combo.linea}"]`);
  if (radio) radio.checked = true;

  selectedProducts = [];
  document.querySelectorAll(".product-chip").forEach((chip) => {
    const prod = chip.getAttribute("data-prod");
    const shouldSelect = combo.productos.includes(prod);
    if (shouldSelect) {
      selectedProducts.push(prod);
      chip.classList.add("bg-sky-600", "text-white", "border-sky-600");
      chip.classList.remove("bg-white", "text-slate-700", "border-slate-200");
    } else {
      chip.classList.remove("bg-sky-600", "text-white", "border-sky-600");
      chip.classList.add("bg-white", "text-slate-700", "border-slate-200");
    }
  });

  updateCotizadorPreview();
  const card = document.getElementById("cotizador-card");
  if (card) {
    card.classList.add("ring-2", "ring-sky-400", "rounded-3xl");
    setTimeout(() => card.classList.remove("ring-2", "ring-sky-400"), 1200);
  }
}

function prefillCotizador(selection) {
  const radio = document.querySelector(`input[name="cotiz-linea"][value="${selection}"]`);
  if (radio) radio.checked = true;

  const chip = document.querySelector(`.product-chip[data-prod="${selection}"]`);
  if (chip && !selectedProducts.includes(selection)) {
    toggleProductChip(chip, selection);
  } else {
    updateCotizadorPreview();
  }

  const section = document.getElementById("cotizador-section");
  const card = document.getElementById("cotizador-card");
  if (section) section.scrollIntoView({ behavior: "smooth" });
  if (card) {
    card.classList.add("ring-2", "ring-orange-400", "rounded-3xl");
    setTimeout(() => card.classList.remove("ring-2", "ring-orange-400"), 1500);
  }
}

function enviarCotizacionWhatsApp() {
  const texto = buildCotizadorMessage();
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
}

/* ==========================================================================
   7. ACORDEÓN FAQ & BOTÓN FLOTANTE
   ========================================================================== */
function toggleFaq(id) {
  const element = document.getElementById(id);
  const icon = document.getElementById("icon-" + id);
  if (element) {
    const isHidden = element.classList.contains("hidden");
    element.classList.toggle("hidden");
    if (icon) icon.style.transform = isHidden ? "rotate(180deg)" : "rotate(0deg)";
  }
}

/* ==========================================================================
   8. GALERÍA NATIVA DE REELS FB & IG + MODAL VERTICAL STORIES 9:16
   ========================================================================== */
let artimpReelsStore = [];
let artimpReelsFbUrl = "https://www.facebook.com/artimp.cali/reels/";
let artimpReelsIgUrl = "https://www.instagram.com/artimp.cali/reels/";
let activeStoryIndex = -1;

function openReelStoryModal(index) {
  if (!Array.isArray(artimpReelsStore) || artimpReelsStore.length === 0) return;
  const safeIdx = ((index % artimpReelsStore.length) + artimpReelsStore.length) % artimpReelsStore.length;
  activeStoryIndex = safeIdx;
  const r = artimpReelsStore[safeIdx];
  const modal = document.getElementById("reel-story-modal");
  if (!modal || !r) return;

  const img = document.getElementById("story-img");
  if (img) {
    img.classList.remove("story-ken-burns");
    img.src = r.thumb;
    img.alt = `${r.title} — ARTIMP Cali`;
    void img.offsetWidth;
    img.classList.add("story-ken-burns");
  }
  const cat = document.getElementById("story-cat");
  const date = document.getElementById("story-date");
  const title = document.getElementById("story-title");
  const hook = document.getElementById("story-hook");
  const waBtn = document.getElementById("story-wa-btn");
  const fbBtn = document.getElementById("story-fb-btn");
  const igBtn = document.getElementById("story-ig-btn");
  const bars = document.getElementById("story-progress-bars");

  if (cat) cat.textContent = r.categoryLabel || "Reel";
  if (date) date.textContent = r.date || "";
  if (title) title.textContent = r.title || "";
  if (hook) hook.textContent = r.hook || "";
  if (waBtn) {
    waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(r.waText || `¡Hola ARTIMP! Vi el Reel "${r.title}" y quiero cotizar.`)}`;
  }
  if (fbBtn) fbBtn.href = artimpReelsFbUrl;
  if (igBtn) igBtn.href = artimpReelsIgUrl;
  if (bars) {
    bars.innerHTML = artimpReelsStore.map((_, i) =>
      `<span class="h-1 flex-1 rounded-full ${i === safeIdx ? "bg-sky-400" : i < safeIdx ? "bg-white/70" : "bg-white/25"}"></span>`
    ).join("");
  }

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeReelStoryModal() {
  const modal = document.getElementById("reel-story-modal");
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "";
  activeStoryIndex = -1;
}

function stepReelStory(delta) {
  if (activeStoryIndex === -1 || artimpReelsStore.length === 0) return;
  openReelStoryModal(activeStoryIndex + delta);
}

function initNativeReelsGallery() {
  const reelsGrid = document.getElementById("reelsGrid");
  const reelFilterBtns = document.querySelectorAll(".reel-filter-btn");
  const toggleMoreBtn = document.getElementById("reelsToggleMore");
  const storyModal = document.getElementById("reel-story-modal");
  if (!reelsGrid) return;

  let activeCat = "all";
  let showAll = false;
  const INITIAL_LIMIT = 8;

  if (storyModal) {
    storyModal.addEventListener("click", (e) => {
      if (e.target === storyModal) closeReelStoryModal();
    });
    document.addEventListener("keydown", (e) => {
      if (activeStoryIndex === -1) return;
      if (e.key === "Escape") closeReelStoryModal();
      if (e.key === "ArrowLeft") stepReelStory(-1);
      if (e.key === "ArrowRight") stepReelStory(1);
    });
  }

  const renderReels = () => {
    const filtered = activeCat === "all"
      ? artimpReelsStore
      : artimpReelsStore.filter((r) => r.category === activeCat);
    const visible = showAll || activeCat !== "all" ? filtered : filtered.slice(0, INITIAL_LIMIT);

    if (toggleMoreBtn) {
      const shouldShowBtn = activeCat === "all" && filtered.length > INITIAL_LIMIT;
      toggleMoreBtn.classList.toggle("hidden", !shouldShowBtn);
      toggleMoreBtn.textContent = showAll ? "Mostrar menos" : `Ver los ${filtered.length} Reels`;
    }

    reelsGrid.innerHTML = visible.map((r) => {
      const globalIdx = artimpReelsStore.indexOf(r);
      const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(r.waText || `¡Hola ARTIMP! Vi el Reel "${r.title}" y quiero cotizar.`)}`;
      return `
        <article class="spotlight-card group rounded-2xl bg-brand-cardNavy border border-slate-700/80 hover:border-sky-400/60 overflow-hidden flex flex-col shadow-xl transition-all">
          <button type="button" onclick="openReelStoryModal(${globalIdx})" class="relative block w-full text-left aspect-[9/16] bg-brand-darker overflow-hidden" aria-label="Abrir vista previa de Reel: ${r.title}">
            <img src="${r.thumb}" alt="${r.title} — ARTIMP Cali" loading="lazy" width="540" height="960" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/20 to-transparent"></div>
            <span class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-sm border border-white/15 text-[10px] font-bold uppercase tracking-wider text-slate-100">${r.categoryLabel}</span>
            <span class="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-slate-950/65 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white group-hover:bg-sky-500 transition-colors">
              <span class="material-symbols-outlined text-[20px]">play_arrow</span>
            </span>
            <div class="absolute bottom-0 inset-x-0 p-3 space-y-1">
              <div class="text-[10.5px] font-mono text-slate-300">${r.date}</div>
              <h3 class="font-heading text-[13.5px] sm:text-[14.5px] leading-snug font-bold text-white line-clamp-2">${r.title}</h3>
            </div>
          </button>
          <div class="relative z-10 p-3 flex flex-col gap-2.5 flex-1 justify-between">
            <p class="text-[12px] text-slate-300 leading-snug line-clamp-2">${r.hook}</p>
            <div class="flex items-center gap-1.5 pt-1">
              <a href="${artimpReelsFbUrl}" target="_blank" rel="noopener noreferrer" title="Ver en Facebook" class="px-2.5 py-1.5 rounded-lg bg-sky-500/15 text-sky-300 hover:bg-sky-500 hover:text-white text-[11px] font-bold uppercase transition-colors">FB</a>
              <a href="${artimpReelsIgUrl}" target="_blank" rel="noopener noreferrer" title="Ver en Instagram" class="px-2.5 py-1.5 rounded-lg bg-pink-500/15 text-pink-300 hover:bg-pink-500 hover:text-white text-[11px] font-bold uppercase transition-colors">IG</a>
              <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="ml-auto px-2.5 py-1.5 rounded-lg bg-[#25D366]/15 text-[#25D366] hover:bg-[#25D366] hover:text-slate-950 text-[11px] font-bold uppercase transition-colors">Cotizar</a>
            </div>
          </div>
        </article>
      `;
    }).join("");
  };

  const setFilterStyles = (activeBtn) => {
    reelFilterBtns.forEach((b) => {
      const isOn = b === activeBtn;
      b.classList.toggle("bg-sky-500", isOn);
      b.classList.toggle("text-white", isOn);
      b.classList.toggle("border-sky-400", isOn);
      b.classList.toggle("bg-brand-cardNavy", !isOn);
      b.classList.toggle("text-slate-300", !isOn);
      b.classList.toggle("border-slate-700", !isOn);
    });
  };

  reelFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.reelFilter || "all";
      setFilterStyles(btn);
      renderReels();
    });
  });

  if (toggleMoreBtn) {
    toggleMoreBtn.addEventListener("click", () => {
      showAll = !showAll;
      renderReels();
    });
  }

  fetch("reels-data.json")
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error("HTTP " + res.status))))
    .then((data) => {
      artimpReelsStore = Array.isArray(data.reels) ? data.reels : [];
      if (data.facebookReelsUrl) artimpReelsFbUrl = data.facebookReelsUrl;
      if (data.instagramReelsUrl) artimpReelsIgUrl = data.instagramReelsUrl;
      renderReels();
    })
    .catch(() => {
      reelsGrid.innerHTML = `<p class="col-span-full text-center text-slate-300 text-sm">Visita nuestros Reels directamente en <a href="${artimpReelsFbUrl}" class="text-sky-400 underline" target="_blank" rel="noopener noreferrer">Facebook</a> o <a href="${artimpReelsIgUrl}" class="text-pink-400 underline" target="_blank" rel="noopener noreferrer">Instagram</a>.</p>`;
    });
}

/* ==========================================================================
   9. SCROLL PROGRESS BAR, SCROLLSPY, REVEAL & CURSOR SPOTLIGHT
   ========================================================================== */
function initScrollProgressAndSpy() {
  const bar = document.getElementById("scroll-progress-bar");
  const navLinks = Array.from(document.querySelectorAll('header nav a[href^="#"]'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const onScroll = () => {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (bar) {
      bar.style.width = `${Math.min(100, (window.scrollY / maxScroll) * 100).toFixed(2)}%`;
    }

    if (sections.length > 0) {
      const y = window.scrollY + 140;
      let activeId = "";
      for (const sec of sections) {
        if (sec.offsetTop <= y) activeId = sec.id;
      }
      navLinks.forEach((a) => {
        a.classList.toggle("nav-active", activeId && a.getAttribute("href") === `#${activeId}`);
      });
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Delegated cursor spotlight on dark cards
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".spotlight-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${(e.clientX - rect.left).toFixed(0)}px`);
    card.style.setProperty("--spot-y", `${(e.clientY - rect.top).toFixed(0)}px`);
  }, { passive: true });

  // Safe scroll reveal
  const revealEls = document.querySelectorAll("main section > div");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js-ready");
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: "0px 0px -20px 0px" });
    revealEls.forEach((el, idx) => {
      el.classList.add("reveal-up");
      if (idx < 2) el.classList.add("is-visible");
      revObs.observe(el);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadThreeJsDeferred();
  initLedSimulator();
  initUvCardInspector();
  renderFeaturedShowcase();
  selectVideoProject(0, false);
  updateCotizadorPreview();
  initNativeReelsGallery();
  initScrollProgressAndSpy();

  const floatBtn = document.getElementById("wa-float-btn");
  const cotiz = document.getElementById("cotizador-section");
  if (floatBtn && cotiz && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        floatBtn.style.opacity = e.isIntersecting ? "0" : "1";
        floatBtn.style.pointerEvents = e.isIntersecting ? "none" : "auto";
      });
    }, { threshold: 0.15 });
    obs.observe(cotiz);
  }
});
