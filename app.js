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
    videoId: "https://youtu.be/MWrwUqiQDK8",
    category: "Avisos 3D LED",
    duration: "HD",
    title: "Avisos Volumétricos 3D, Acrílico y Neón Flex en Cali",
    description: "Acabados reales en taller: corte CNC, letras corpóreas con iluminación LED y montaje profesional para fachadas comerciales.",
    thumb: "assets/atelier-artimp.jpg"
  },
  {
    videoId: "https://youtu.be/oKfrnEbYosI",
    category: "Menús Digitales QR",
    duration: "HD",
    title: "Menú Digital QR Interactivo con Pedidos Directos a WhatsApp",
    description: "Demostración en vivo: tus clientes escanean en mesa, eligen sus platos y envían el pedido sin comisiones ni mensualidades.",
    thumb: "assets/atelier-artimp.jpg"
  },
  {
    videoId: "https://youtu.be/HMwpUmL-nmw",
    category: "Litografía & UV",
    duration: "HD",
    title: "Tarjetas con Brillo UV Sectorizado y Código QR Integrado",
    description: "Impresión offset y digital en propalcote 300g con plastificado mate aterciopelado y reserva de brillo UV.",
    thumb: "assets/atelier-artimp.jpg"
  },
  {
    videoId: "https://youtu.be/invuwuURy5g",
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
   1. MOTOR 3D INTERACTIVO DEL HERO (CARGA DIFERIDA PARA SEO / PAGESPEED)
   ========================================================================== */
function loadThreeJsDeferred() {
  const container = document.getElementById("hero-3d-stage");
  if (!container || threeSceneInitialized) return;

  const init = () => {
    if (window.THREE) {
      initHero3DScene(container);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    script.defer = true;
    script.onload = () => initHero3DScene(container);
    script.onerror = () => switchHeroView("photo");
    document.head.appendChild(script);
  };

  if ("requestIdleCallback" in window) {
    requestIdleCallback(init, { timeout: 1200 });
  } else {
    setTimeout(init, 250);
  }
}

function initHero3DScene(container) {
  if (!window.THREE || threeSceneInitialized) return;
  threeSceneInitialized = true;

  const THREE = window.THREE;
  const width = container.clientWidth || 440;
  const height = container.clientHeight || 310;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0, 0.25, 6.2);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.domElement.id = "hero-3d-canvas";

  const loaderEl = document.getElementById("hero-3d-loader");
  if (loaderEl) loaderEl.remove();
  container.appendChild(renderer.domElement);

  // Iluminación de estudio + neón
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
  scene.add(ambientLight);

  const cyanLight = new THREE.PointLight(0x0ea5e9, 2.4, 20);
  cyanLight.position.set(-4, 3, 4);
  scene.add(cyanLight);

  const orangeLight = new THREE.PointLight(0xf97316, 2.2, 20);
  orangeLight.position.set(4, -2.5, 4);
  scene.add(orangeLight);

  const group = new THREE.Group();
  scene.add(group);

  // Placas flotantes de Acrílico CMYK (Cian, Magenta, Amarillo, Key/Navy)
  const plateGeo = new THREE.BoxGeometry(2.35, 1.45, 0.11);
  const platesConfig = [
    { color: 0x0ea5e9, emissive: 0x0369a1, z: 0.72, x: -0.22, y: 0.14 },  // Cian
    { color: 0xec4899, emissive: 0x831843, z: 0.24, x: -0.07, y: 0.04 },  // Magenta
    { color: 0xf97316, emissive: 0x9a3412, z: -0.24, x: 0.09, y: -0.05 }, // Naranja/Amarillo
    { color: 0x1e293b, emissive: 0x0f172a, z: -0.72, x: 0.24, y: -0.14 }  // Base Acrílico Oscuro
  ];

  const plates = platesConfig.map((cfg) => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: cfg.color,
      emissive: cfg.emissive,
      emissiveIntensity: 0.35,
      roughness: 0.18,
      metalness: 0.25,
      transparent: true,
      opacity: 0.84
    });
    const mesh = new THREE.Mesh(plateGeo, mat);
    mesh.position.set(cfg.x, cfg.y, cfg.z);

    // Borde brillante estilo corte láser CNC / Neón LED
    const edges = new THREE.EdgesGeometry(plateGeo);
    const lineMat = new THREE.LineBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.9 });
    const wireframe = new THREE.LineSegments(edges, lineMat);
    mesh.add(wireframe);

    group.add(mesh);
    return { mesh, baseZ: cfg.z, baseY: cfg.y };
  });

  // Aro Neón LED perimetral
  const ringGeo = new THREE.TorusGeometry(2.1, 0.032, 16, 90);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 });
  const neonRing = new THREE.Mesh(ringGeo, ringMat);
  neonRing.rotation.x = Math.PI * 0.38;
  neonRing.rotation.y = Math.PI * 0.12;
  group.add(neonRing);

  // Partículas sutiles CMYK
  const particlesCount = 90;
  const positions = new Float32Array(particlesCount * 3);
  for (let i = 0; i < particlesCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({ color: 0x7dd3fc, size: 0.055, transparent: true, opacity: 0.65 });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Interacción con el cursor / toque
  let targetRotX = 0.18;
  let targetRotY = -0.32;

  container.addEventListener("pointermove", (e) => {
    const rect = container.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetRotY = nx * 0.65;
    targetRotX = ny * 0.42;
  });

  container.addEventListener("pointerleave", () => {
    targetRotX = 0.18;
    targetRotY = -0.32;
  });

  // Responsive Resize
  const onResize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener("resize", onResize);

  // Bucle de animación (se pausa si el bloque sale de pantalla)
  let clock = new THREE.Clock();
  let isVisible = true;
  if ("IntersectionObserver" in window) {
    const visObs = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.05 });
    visObs.observe(container);
  }

  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;

    const t = clock.getElapsedTime();
    group.rotation.y += (targetRotY + Math.sin(t * 0.55) * 0.12 - group.rotation.y) * 0.06;
    group.rotation.x += (targetRotX + Math.cos(t * 0.45) * 0.06 - group.rotation.x) * 0.06;

    plates.forEach((p, i) => {
      p.mesh.position.y = p.baseY + Math.sin(t * 1.4 + i * 0.7) * 0.05;
    });

    neonRing.rotation.z = t * 0.35;
    particles.rotation.y = t * 0.06;

    renderer.render(scene, camera);
  }
  animate();
}

function switchHeroView(mode) {
  const view3D = document.getElementById("hero-3d-stage");
  const viewPhoto = document.getElementById("hero-photo-stage");
  const btn3D = document.getElementById("btn-hero-3d");
  const btnPhoto = document.getElementById("btn-hero-photo");
  if (!view3D || !viewPhoto) return;

  if (mode === "photo") {
    view3D.classList.add("hidden");
    viewPhoto.classList.remove("hidden");
    btnPhoto?.classList.add("bg-sky-600", "text-white");
    btnPhoto?.classList.remove("text-slate-300", "hover:text-white");
    btn3D?.classList.remove("bg-sky-600", "text-white");
    btn3D?.classList.add("text-slate-300", "hover:text-white");
  } else {
    viewPhoto.classList.add("hidden");
    view3D.classList.remove("hidden");
    btn3D?.classList.add("bg-sky-600", "text-white");
    btn3D?.classList.remove("text-slate-300", "hover:text-white");
    btnPhoto?.classList.remove("bg-sky-600", "text-white");
    btnPhoto?.classList.add("text-slate-300", "hover:text-white");
  }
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

function buildCotizadorMessage() {
  const selectedRadio = document.querySelector('input[name="cotiz-linea"]:checked');
  const linea = selectedRadio ? selectedRadio.value : "Comercial Estándar";
  const nombre = document.getElementById("cotiz-nombre")?.value.trim() || "Por confirmar";
  const ciudad = document.getElementById("cotiz-ciudad")?.value.trim() || "Cali";
  const detalles = document.getElementById("cotiz-detalles")?.value.trim() || "Por definir con asesor";

  const productosStr = selectedProducts.length > 0
    ? selectedProducts.map((p) => `  • ${p}`).join("\n")
    : "  • Asesoría integral de portafolio";

  return (
    `*SOLICITUD DE COTIZACIÓN · ARTIMP CALI*\n` +
    `-----------------------------------------\n` +
    `*Negocio / Cliente:* ${nombre}\n` +
    `*Ubicación:* ${ciudad}\n` +
    `*Línea Seleccionada:* ${linea}\n\n` +
    `*Productos de Interés:*\n${productosStr}\n\n` +
    `*Detalles / Medidas:* ${detalles}\n` +
    `-----------------------------------------\n` +
    `Hola equipo de ARTIMP, configuré estos requerimientos en su sitio web. Deseo recibir cotización formal y asesoría.`
  );
}

function updateCotizadorPreview() {
  const preview = document.getElementById("whatsapp-message-preview");
  if (preview) preview.innerText = buildCotizadorMessage();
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

document.addEventListener("DOMContentLoaded", () => {
  loadThreeJsDeferred();
  renderFeaturedShowcase();
  selectVideoProject(0, false);
  updateCotizadorPreview();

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
