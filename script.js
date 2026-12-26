/* =========================================================
   BrightSteps Academy — Interactive Scripts & Sliders
   ========================================================= */

function safeStorageGet(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

/* =========================================================
   TOAST NOTIFICATION
   ========================================================= */
let toastTimer = null;
function showToast(message) {
  const toast = document.querySelector(".toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
}

/* =========================================================
   HEADER, DROPDOWNS, SCROLL PROGRESS & BACK TO TOP
   ========================================================= */
function syncLeadershipHashHighlight() {
  if (!window.location.pathname.endsWith("leadership.html")) return;
  const hash = window.location.hash || "#chairman";
  document.querySelectorAll('.nav-dropdown-menu a[href^="leadership.html#"]').forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `leadership.html${hash}`);
  });
}
window.addEventListener("hashchange", syncLeadershipHashHighlight);
syncLeadershipHashHighlight();

const siteHeader = document.querySelector(".site-header");
const scrollProgress = document.querySelector(".scroll-progress");
const backToTopBtn = document.querySelector(".back-to-top");

function handleScrollUI() {
  const scrollY = window.scrollY || window.pageYOffset;
  if (siteHeader) siteHeader.classList.toggle("scrolled", scrollY > 18);
  if (backToTopBtn) backToTopBtn.classList.toggle("visible", scrollY > 420);
  if (scrollProgress) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
    scrollProgress.style.width = `${pct}%`;
  }
}
window.addEventListener("scroll", handleScrollUI, { passive: true });
handleScrollUI();

backToTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const menuButton = document.querySelector(".menu-toggle");
if (menuButton) {
  const drawerBackdrop = document.createElement("div");
  drawerBackdrop.className = "quick-drawer-backdrop";
  const drawer = document.createElement("aside");
  drawer.className = "quick-drawer";
  drawer.setAttribute("aria-label", "Quick navigation menu");
  drawer.innerHTML = `
    <div class="quick-drawer-head">
      <a class="brand" href="index.html">
        <span class="brand-mark"><i class="fa-solid fa-shapes"></i></span>
        <span>bright<span>steps</span><small>little minds, big futures</small></span>
      </a>
      <button class="quick-drawer-close" type="button" aria-label="Close menu"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <nav class="quick-drawer-links" aria-label="All pages">
      <a href="index.html"><i class="fa-solid fa-house"></i> Home</a>
      <a href="about.html"><i class="fa-solid fa-book-open"></i> Our Story</a>
      <a href="leadership.html"><i class="fa-solid fa-user-tie"></i> Chairman, Director &amp; Manager</a>
      <a href="vision-mission.html"><i class="fa-solid fa-bullseye"></i> Vision &amp; Mission</a>
      <a href="teachers.html"><i class="fa-solid fa-chalkboard-user"></i> Our Educators</a>
      <a href="programs.html"><i class="fa-solid fa-puzzle-piece"></i> Age Programs (2–6)</a>
      <a href="curriculum.html"><i class="fa-solid fa-sun"></i> Curriculum &amp; Daily Life</a>
      <a href="admissions.html"><i class="fa-solid fa-calculator"></i> Admissions &amp; Tuition</a>
      <a href="events.html"><i class="fa-solid fa-calendar-days"></i> Events &amp; Gallery</a>
      <a href="stories.html"><i class="fa-solid fa-heart"></i> Family Stories</a>
      <a href="contact.html"><i class="fa-solid fa-phone"></i> Contact &amp; Directions</a>
    </nav>
    <div class="quick-drawer-footer">
      <button class="button button-yellow js-drawer-tour-btn" type="button" style="width:100%;">
        <i class="fa-solid fa-calendar-check"></i> Book a School Tour
      </button>
      <a class="button button-dark" href="https://wa.me/919192000000?text=Hi%20BrightSteps%20Academy!%20I%20would%20like%20to%20know%20more." target="_blank" rel="noopener noreferrer" style="width:100%;">
        <i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp
      </a>
      <small style="color:var(--muted);text-align:center;font-size:11.5px;margin-top:4px;">
        Mon–Fri · 7:30 am – 5:30 pm · +91 91920 00000
      </small>
    </div>
  `;
  document.body.appendChild(drawerBackdrop);
  document.body.appendChild(drawer);

  const setDrawer = (open) => {
    drawer.classList.toggle("open", open);
    drawerBackdrop.classList.toggle("open", open);
    document.body.classList.toggle("modal-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menuButton.innerHTML = `<i class="fa-solid ${open ? "fa-xmark" : "fa-bars"}"></i>`;
  };

  menuButton.addEventListener("click", () => setDrawer(!drawer.classList.contains("open")));
  drawer.querySelector(".quick-drawer-close")?.addEventListener("click", () => setDrawer(false));
  drawerBackdrop.addEventListener("click", () => setDrawer(false));
  drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setDrawer(false)));
  drawer.querySelector(".js-drawer-tour-btn")?.addEventListener("click", () => {
    setDrawer(false);
    openQuickTourModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) setDrawer(false);
  });
}

document.querySelectorAll(".nav-item-dropdown").forEach((dropdown) => {
  const trigger = dropdown.querySelector(".nav-dropdown-trigger");
  trigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = !dropdown.classList.contains("open");
    document.querySelectorAll(".nav-item-dropdown.open").forEach((d) => {
      d.classList.remove("open");
      d.querySelector(".nav-dropdown-trigger")?.setAttribute("aria-expanded", "false");
    });
    if (willOpen) {
      dropdown.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav-item-dropdown")) {
    document.querySelectorAll(".nav-item-dropdown.open").forEach((d) => {
      d.classList.remove("open");
      d.querySelector(".nav-dropdown-trigger")?.setAttribute("aria-expanded", "false");
    });
  }
});

/* =========================================================
   FULL-SCREEN HERO SLIDER (Continuous Autoplay, Arrows, Dots, Swipe, Keys)
   ========================================================= */
(function initHeroSlider() {
  const slider = document.querySelector(".hero-slider");
  if (!slider) return;

  const slides = [...slider.querySelectorAll(".hero-slide")];
  const dots = [...slider.querySelectorAll(".hero-dot")];
  const prevBtns = slider.querySelectorAll(".hero-prev");
  const nextBtns = slider.querySelectorAll(".hero-next");

  if (!slides.length) return;

  let current = 0;
  let timer = null;
  const DURATION = 5500;

  function restartProgressAnimation(dot) {
    const bar = dot?.querySelector(".hero-dot-progress");
    if (!bar) return;
    bar.style.animation = "none";
    void bar.offsetWidth; // trigger reflow so progress restarts smoothly
    bar.style.animation = "";
  }

  function goToSlide(index) {
    const nextIdx = (index + slides.length) % slides.length;
    slides.forEach((slide, idx) => {
      const active = idx === nextIdx;
      slide.classList.toggle("active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, idx) => {
      const active = idx === nextIdx;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-selected", String(active));
      if (active) restartProgressAnimation(dot);
    });
    current = nextIdx;
    resetTimer();
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goToSlide(current + 1), DURATION);
  }

  prevBtns.forEach((btn) => btn.addEventListener("click", () => goToSlide(current - 1)));
  nextBtns.forEach((btn) => btn.addEventListener("click", () => goToSlide(current + 1)));
  dots.forEach((dot, idx) => dot.addEventListener("click", () => goToSlide(idx)));

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearInterval(timer);
    else resetTimer();
  });

  // Touch & pointer swipe support
  let startX = 0;
  let pointerDown = false;
  slider.addEventListener("touchstart", (e) => {
    startX = e.changedTouches[0].clientX;
  }, { passive: true });
  slider.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 45) goToSlide(dx < 0 ? current + 1 : current - 1);
  }, { passive: true });

  slider.addEventListener("mousedown", (e) => {
    if (e.target.closest("button, a")) return;
    pointerDown = true;
    startX = e.clientX;
  });
  window.addEventListener("mouseup", (e) => {
    if (!pointerDown) return;
    pointerDown = false;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 55) goToSlide(dx < 0 ? current + 1 : current - 1);
  });

  // Keyboard navigation when hero is visible
  document.addEventListener("keydown", (e) => {
    if (document.body.classList.contains("modal-open")) return;
    const rect = slider.getBoundingClientRect();
    if (rect.bottom < 120 || rect.top > window.innerHeight * 0.6) return;
    if (e.key === "ArrowRight") goToSlide(current + 1);
    if (e.key === "ArrowLeft") goToSlide(current - 1);
  });

  goToSlide(0);
})();

/* =========================================================
   REUSABLE CAROUSEL SLIDER (Campus Moments & Testimonials)
   ========================================================= */
function createCardCarousel({ trackSelector, prevSelector, nextSelector, dotsSelector, autoplayMs = 0 }) {
  const track = document.querySelector(trackSelector);
  if (!track || !track.children.length) return;

  const cards = [...track.children];
  const prevBtn = document.querySelector(prevSelector);
  const nextBtn = document.querySelector(nextSelector);
  const dotsWrap = document.querySelector(dotsSelector);

  let index = 0;
  let visible = 3;
  let maxIndex = 0;
  let timer = null;

  function computeMetrics() {
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const cardW = cards[0].getBoundingClientRect().width;
    const winW = track.parentElement.clientWidth;
    const step = cardW + gap;
    visible = step > 0 ? Math.max(1, Math.round((winW + gap) / step)) : 1;
    maxIndex = Math.max(0, cards.length - visible);
    index = Math.min(index, maxIndex);
    return { step };
  }

  function renderDots() {
    if (!dotsWrap) return;
    const totalPositions = maxIndex + 1;
    dotsWrap.innerHTML = "";
    for (let i = 0; i < totalPositions; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `slider-dot${i === index ? " active" : ""}`;
      btn.setAttribute("aria-label", `Go to slide ${i + 1}`);
      btn.addEventListener("click", () => {
        index = i;
        update();
      });
      dotsWrap.appendChild(btn);
    }
  }

  function update() {
    const { step } = computeMetrics();
    track.style.transform = `translateX(-${index * step}px)`;
    if (dotsWrap) {
      if (dotsWrap.children.length !== maxIndex + 1) renderDots();
      [...dotsWrap.children].forEach((dot, idx) => {
        dot.classList.toggle("active", idx === index);
      });
    }
  }

  function stepBy(delta) {
    computeMetrics();
    if (maxIndex === 0) return;
    index = (index + delta + (maxIndex + 1)) % (maxIndex + 1);
    update();
  }

  prevBtn?.addEventListener("click", () => stepBy(-1));
  nextBtn?.addEventListener("click", () => stepBy(1));

  // Touch swipe on carousel window
  let touchStartX = 0;
  const win = track.parentElement;
  win.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  win.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) stepBy(dx < 0 ? 1 : -1);
  }, { passive: true });

  if (autoplayMs > 0) {
    const startAuto = () => {
      clearInterval(timer);
      timer = setInterval(() => stepBy(1), autoplayMs);
    };
    startAuto();
  }

  const handleResize = () => {
    computeMetrics();
    renderDots();
    update();
  };
  window.addEventListener("resize", handleResize);
  if ("ResizeObserver" in window) {
    new ResizeObserver(handleResize).observe(win);
  }

  computeMetrics();
  renderDots();
  update();
}

createCardCarousel({
  trackSelector: ".campus-track",
  prevSelector: ".campus-prev",
  nextSelector: ".campus-next",
  dotsSelector: ".campus-dots",
  autoplayMs: 5500
});

createCardCarousel({
  trackSelector: ".testimonial-track",
  prevSelector: ".slider-prev",
  nextSelector: ".slider-next",
  dotsSelector: ".testimonial-dots",
  autoplayMs: 6500
});

/* =========================================================
   FULL-SCREEN LIGHTBOX SLIDER
   ========================================================= */
(function initLightbox() {
  const triggers = [...document.querySelectorAll(".js-lightbox-trigger")];
  if (!triggers.length) return;

  const backdrop = document.createElement("div");
  backdrop.className = "lightbox-backdrop";
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.setAttribute("aria-label", "Campus photo gallery");
  backdrop.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Close gallery"><i class="fa-solid fa-xmark"></i></button>
    <button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous photo"><i class="fa-solid fa-chevron-left"></i></button>
    <div class="lightbox-stage">
      <img src="" alt="">
      <div class="lightbox-meta">
        <div style="text-align:left;">
          <strong class="lightbox-title" style="display:block;font-size:18px;"></strong>
          <span class="lightbox-caption" style="color:#d4d8eb;font-size:13px;"></span>
        </div>
        <span class="lightbox-counter" style="font-weight:900;color:var(--yellow);"></span>
      </div>
    </div>
    <button class="lightbox-nav lightbox-next" type="button" aria-label="Next photo"><i class="fa-solid fa-chevron-right"></i></button>
  `;
  document.body.appendChild(backdrop);

  const imgEl = backdrop.querySelector("img");
  const titleEl = backdrop.querySelector(".lightbox-title");
  const captionEl = backdrop.querySelector(".lightbox-caption");
  const counterEl = backdrop.querySelector(".lightbox-counter");

  let activeIdx = 0;

  function renderLightbox(idx) {
    activeIdx = (idx + triggers.length) % triggers.length;
    const item = triggers[activeIdx];
    imgEl.src = item.dataset.img || item.querySelector("img")?.src || "";
    imgEl.alt = item.dataset.title || "Campus photo";
    titleEl.textContent = item.dataset.title || "";
    captionEl.textContent = item.dataset.caption || "";
    counterEl.textContent = `${activeIdx + 1} / ${triggers.length}`;
  }

  function openLightbox(idx) {
    renderLightbox(idx);
    backdrop.classList.add("open");
    document.body.classList.add("modal-open");
  }

  function closeLightbox() {
    backdrop.classList.remove("open");
    document.body.classList.remove("modal-open");
  }

  triggers.forEach((btn, idx) => btn.addEventListener("click", () => openLightbox(idx)));
  backdrop.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  backdrop.querySelector(".lightbox-prev").addEventListener("click", () => renderLightbox(activeIdx - 1));
  backdrop.querySelector(".lightbox-next").addEventListener("click", () => renderLightbox(activeIdx + 1));
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!backdrop.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderLightbox(activeIdx - 1);
    if (e.key === "ArrowRight") renderLightbox(activeIdx + 1);
  });
})();

/* =========================================================
   GLOBAL MODALS: QUICK TOUR MODAL, PROGRAM PREVIEW, TEACHER BIO
   ========================================================= */
function createModal(id) {
  const backdrop = document.createElement("div");
  backdrop.className = "modal-backdrop";
  backdrop.id = id;
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.innerHTML = `
    <div class="modal-dialog">
      <button class="modal-close" type="button" aria-label="Close dialog"><i class="fa-solid fa-xmark"></i></button>
      <div class="modal-body"></div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const close = () => {
    backdrop.classList.remove("open");
    document.body.classList.remove("modal-open");
  };
  backdrop.querySelector(".modal-close").addEventListener("click", close);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("open")) close();
  });

  return {
    open(html) {
      backdrop.querySelector(".modal-body").innerHTML = html;
      backdrop.classList.add("open");
      document.body.classList.add("modal-open");
    },
    close,
    backdrop
  };
}

const globalModal = createModal("brightsteps-modal");

// Quick Tour Booking Modal
function openQuickTourModal() {
  const today = new Date().toISOString().split("T")[0];
  globalModal.open(`
    <span class="eyebrow"><i class="fa-solid fa-calendar-check"></i> Quick Tour Booking</span>
    <h2 style="margin:8px 0 6px;font:800 30px/1.1 var(--display);">Come visit BrightSteps!</h2>
    <p style="color:var(--muted);font-size:13.5px;margin-bottom:20px;">Pick a morning or afternoon slot to meet our educators and explore the studios.</p>
    <form class="contact-form" id="modal-tour-form" style="padding:0;border:0;box-shadow:none;">
      <div class="form-row">
        <label>Parent name<input name="name" type="text" placeholder="Your name" required></label>
        <label>Email<input name="email" type="email" placeholder="you@example.com" required></label>
      </div>
      <div class="form-row">
        <label>Program interest
          <select name="program" required>
            <option value="Tiny Explorers (2–3)">Tiny Explorers (Ages 2–3)</option>
            <option value="Curious Cubs (3–4)">Curious Cubs (Ages 3–4)</option>
            <option value="Ready Rockets (4–5)">Ready Rockets (Ages 4–5)</option>
            <option value="Bright Beginnings (5–6)">Bright Beginnings (Ages 5–6)</option>
          </select>
        </label>
        <label>Preferred date<input name="date" type="date" min="${today}" required></label>
      </div>
      <label>Preferred time
        <select name="time">
          <option>9:30 AM — Morning Circle</option>
          <option>11:00 AM — Art &amp; Garden</option>
          <option>3:30 PM — Quiet Walkthrough</option>
        </select>
      </label>
      <button class="button button-yellow" type="submit" style="width:100%;">Confirm Tour Request <i class="fa-solid fa-arrow-right"></i></button>
    </form>
  `);

  const form = globalModal.backdrop.querySelector("#modal-tour-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = escapeHtml(data.get("name"));
    const prog = escapeHtml(data.get("program"));
    const date = escapeHtml(data.get("date"));
    const time = escapeHtml(data.get("time"));
    globalModal.open(`
      <div style="text-align:center;padding:18px 8px;">
        <span class="mission-icon" style="margin:0 auto 16px;width:60px;height:60px;font-size:24px;"><i class="fa-solid fa-check"></i></span>
        <h2 style="margin:0 0 10px;font:800 30px var(--display);">Tour Request Saved!</h2>
        <p style="color:var(--muted);font-size:14px;line-height:1.7;">Thank you, <strong>${name}</strong>! Your preview tour for <strong>${prog}</strong> on <strong>${date}</strong> (${time}) has been logged.</p>
        <p style="font-size:12px;color:var(--muted);margin-bottom:22px;">For immediate confirmation, call us at +91 91920 00000 or email hello@brightsteps.school.</p>
        <button class="button button-dark js-close-inner-modal" type="button">Done</button>
      </div>
    `);
    globalModal.backdrop.querySelector(".js-close-inner-modal")?.addEventListener("click", globalModal.close);
    showToast("Tour request confirmed! See you soon.");
  });
}

document.querySelectorAll(".js-open-tour-modal").forEach((btn) => {
  btn.addEventListener("click", openQuickTourModal);
});

// Program Quick Preview Modal
const PROGRAM_DATA = {
  tiny: {
    title: "Tiny Explorers",
    age: "Ages 2–3 · Ratio 1 : 5",
    summary: "A gentle, comforting introduction to school life centered around sensory play, songs, and loving trust.",
    highlights: ["Soft morning family transitions", "Sensory bins, finger painting & music", "Diaper & potty-learning partnership", "Nut-free meals & cozy afternoon rest"],
    href: "programs.html#tiny-explorers"
  },
  cubs: {
    title: "Curious Cubs",
    age: "Ages 3–4 · Ratio 1 : 6",
    summary: "Imaginative play and creative exploration that nurture friendships, big questions, and growing independence.",
    highlights: ["Daily watercolor & clay studio time", "Storybook drama & puppet theater", "Early sorting, counting & garden walks", "Social-emotional check-ins & sharing"],
    href: "programs.html#curious-cubs"
  },
  rockets: {
    title: "Ready Rockets",
    age: "Ages 4–5 · Ratio 1 : 7",
    summary: "Project-based discovery combining block engineering, science curiosity, and confident early literacy.",
    highlights: ["Multi-day collaborative STEM builds", "Phonics games & picture journaling", "Garden ecology & kitchen science labs", "Full-day enrichment clubs included"],
    href: "programs.html#ready-rockets"
  },
  beginnings: {
    title: "Bright Beginnings",
    age: "Ages 5–6 · Ratio 1 : 8",
    summary: "A joyful, unhurried bridge to kindergarten blending reading readiness, math ateliers, and leadership.",
    highlights: ["Small-group reading & writing workshops", "Hands-on number sense & geometry puzzles", "Classroom helper roles & empathy circles", "Kindergarten readiness showcase in spring"],
    href: "programs.html#bright-beginnings"
  }
};

document.querySelectorAll(".js-program-preview").forEach((btn) => {
  btn.addEventListener("click", () => {
    const info = PROGRAM_DATA[btn.dataset.program];
    if (!info) return;
    globalModal.open(`
      <span class="eyebrow"><i class="fa-solid fa-puzzle-piece"></i> ${info.age}</span>
      <h2 style="margin:8px 0 10px;font:800 32px/1.1 var(--display);">${info.title}</h2>
      <p style="color:var(--muted);font-size:14.5px;line-height:1.7;margin-bottom:16px;">${info.summary}</p>
      <ul style="margin:0 0 22px;padding-left:20px;line-height:1.9;font-size:13.5px;">
        ${info.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
      <div style="display:flex;flex-wrap:wrap;gap:12px;">
        <a class="button button-yellow" href="${info.href}">Full program details <i class="fa-solid fa-arrow-right"></i></a>
        <a class="button button-dark" href="contact.html?program=${encodeURIComponent(info.title)}">Inquire now</a>
      </div>
    `);
  });
});

// Teacher Bio Modal
const TEACHER_BIOS = {
  maya: { name: "Maya Lin", role: "Founder & School Director", creds: "M.Ed. Early Childhood Education · 14 Years", bio: "Maya founded BrightSteps Academy in 2012 with a vision of combining Reggio Emilia wonder with the warmth of a neighborhood home. She greets families at the garden gate every morning.", fav: "Favorite classroom moment: Friday morning pajama read-alouds." },
  elena: { name: "Elena Rostova", role: "Lead Teacher · Tiny Explorers", creds: "A.M.I. Montessori Toddler Credential · 10 Years", bio: "Elena specializes in gentle separation routines and sensory-rich toddler spaces. Parents rave about her calm voice and thoughtful daily photo notes.", fav: "Favorite classroom moment: Watching two-year-olds water basil in the garden." },
  marcus: { name: "Marcus Jordan", role: "Lead Teacher · Curious Cubs", creds: "B.A. Early Childhood & Theater · 8 Years", bio: "Marcus brings picture books to life through expressive voices, cardboard castle building, and cooperative play games that help shy kids shine.", fav: "Favorite classroom moment: Turning rainy mornings into indoor blanket-fort theaters." },
  ananya: { name: "Ananya Kapoor", role: "Lead Teacher · Ready Rockets", creds: "B.S. Child Development · 9 Years", bio: "Ananya designs joyful STEM challenges—from building bridges out of wooden blocks to testing which garden seeds sprout fastest on the sunny windowsill.", fav: "Favorite classroom moment: Hearing a four-year-old shout 'Wait—let's test my hypothesis!'" },
  claire: { name: "Claire Whitaker", role: "Curriculum & Readiness Lead", creds: "M.A. Elementary & Literacy · 12 Years", bio: "Claire leads our Bright Beginnings kindergarten-bridge class, ensuring every five-year-old leaves with joyful phonics fluency, curiosity, and emotional confidence.", fav: "Favorite classroom moment: When a child reads their very own illustrated story to the class." },
  diego: { name: "Diego Morales", role: "Studio Atelierista", creds: "B.F.A. Art Education · 8 Years", bio: "Diego curates our Sunlit Art Atelier with natural clay, watercolors, recycled wood scraps, and big collaborative murals.", fav: "Favorite classroom moment: Teaching kids how two primary colors dance together into green." },
  hannah: { name: "Hannah Sato", role: "Music & Movement Specialist", creds: "Orff-Schulwerk Certified · 7 Years", bio: "Hannah visits every room with her ukulele, rhythm sticks, and mindful yoga stories that turn high energy into joyful coordination.", fav: "Favorite classroom moment: Whole-school parachute songs in the courtyard." },
  owen: { name: "Owen Brooks", role: "Outdoor Garden Educator", creds: "Environmental Education Cert · 6 Years", bio: "Owen maintains our raised vegetable beds, worm compost bin, and mud kitchen—turning outdoor play into hands-on science.", fav: "Favorite classroom moment: Harvesting cherry tomatoes with Ready Rockets for lunch." }
};

document.querySelectorAll(".js-teacher-bio").forEach((btn) => {
  btn.addEventListener("click", () => {
    const t = TEACHER_BIOS[btn.dataset.teacher];
    if (!t) return;
    globalModal.open(`
      <span class="eyebrow"><i class="fa-solid fa-chalkboard-user"></i> ${t.creds}</span>
      <h2 style="margin:8px 0 4px;font:800 32px/1.1 var(--display);">${t.name}</h2>
      <p style="color:#9c7900;font-weight:900;font-size:13px;margin-bottom:14px;">${t.role}</p>
      <p style="color:var(--muted);font-size:14.5px;line-height:1.75;margin-bottom:16px;">${t.bio}</p>
      <div style="padding:14px 16px;border-radius:14px;background:var(--yellow-soft);font-size:13px;font-weight:800;margin-bottom:20px;">
        <i class="fa-solid fa-sparkles" style="color:#b28b00;margin-right:6px;"></i> ${t.fav}
      </div>
      <a class="button button-dark" href="contact.html">Book a tour to meet ${t.name.split(" ")[0]} <i class="fa-solid fa-arrow-right"></i></a>
    `);
  });
});

/* =========================================================
   UNIVERSAL FILTER PILLS (Home Programs, Teachers, Events, Stories)
   ========================================================= */
document.querySelectorAll("[data-filter-group]").forEach((pill) => {
  pill.addEventListener("click", () => {
    const group = pill.dataset.filterGroup;
    const filter = pill.dataset.filter;
    document.querySelectorAll(`[data-filter-group="${group}"]`).forEach((btn) => {
      btn.classList.toggle("active", btn === pill);
    });
    const list = document.querySelector(`[data-filter-list="${group}"]`);
    if (!list) return;
    const query = group === "teachers"
      ? (document.getElementById("teacher-search")?.value || "").trim().toLowerCase()
      : "";
    [...list.children].forEach((item) => {
      const cat = item.dataset.category || "";
      const catMatch = filter === "all" || cat === "all" || cat.split(" ").includes(filter);
      const textMatch = !query || item.textContent.toLowerCase().includes(query);
      item.classList.toggle("is-hidden", !(catMatch && textMatch));
    });
  });
});

// Teachers live search input
document.getElementById("teacher-search")?.addEventListener("input", (e) => {
  const query = e.target.value.trim().toLowerCase();
  const activeFilter = document.querySelector('[data-filter-group="teachers"].active')?.dataset.filter || "all";
  const list = document.querySelector('[data-filter-list="teachers"]');
  if (!list) return;
  [...list.children].forEach((item) => {
    const cat = item.dataset.category || "";
    const catMatch = activeFilter === "all" || cat.split(" ").includes(activeFilter);
    const textMatch = !query || item.textContent.toLowerCase().includes(query);
    item.classList.toggle("is-hidden", !(catMatch && textMatch));
  });
});

/* =========================================================
   HOME DAILY RHYTHM SWITCHER
   ========================================================= */
(function initHomeRhythm() {
  const list = document.getElementById("home-rhythm-list");
  const tabs = document.querySelectorAll(".day-tab");
  if (!list || !tabs.length) return;

  const RHYTHMS = {
    morning: [
      { time: "08:00 AM", text: "Warm welcome, sensory stations & free play", icon: "fa-sun" },
      { time: "09:15 AM", text: "Morning circle, songs & story invitations", icon: "fa-book-open" },
      { time: "10:15 AM", text: "Wholesome snack & small-group ateliers", icon: "fa-palette" },
      { time: "11:15 AM", text: "Garden exploration & outdoor movement", icon: "fa-leaf" }
    ],
    midday: [
      { time: "12:00 PM", text: "Scratch-cooked, nut-free family-style lunch", icon: "fa-utensils" },
      { time: "12:45 PM", text: "Quiet storybook wind-down & cozy rest cots", icon: "fa-moon" },
      { time: "02:00 PM", text: "Gentle wake-up & calm table puzzles", icon: "fa-puzzle-piece" },
      { time: "02:30 PM", text: "Fresh fruit snack & afternoon hydration", icon: "fa-apple-whole" }
    ],
    afternoon: [
      { time: "03:00 PM", text: "Enrichment clubs: ukulele, drama & botany", icon: "fa-music" },
      { time: "03:45 PM", text: "Outdoor courtyard bikes, sand & water play", icon: "fa-seedling" },
      { time: "04:30 PM", text: "Reflection circle & classroom helper wrap-up", icon: "fa-hands-holding-child" },
      { time: "05:00 PM", text: "Cozy late-day stories & joyful parent pickup", icon: "fa-heart" }
    ]
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const rows = RHYTHMS[tab.dataset.rhythm] || RHYTHMS.morning;
      list.innerHTML = rows.map((r) => `<div><span>${r.time}</span><b>${r.text}</b><i class="fa-solid ${r.icon}"></i></div>`).join("");
    });
  });
})();

/* =========================================================
   CURRICULUM PAGE: FULL SCHEDULE SWITCHER
   ========================================================= */
(function initCurriculumBoard() {
  const board = document.getElementById("curriculum-schedule-board");
  const tabs = document.querySelectorAll(".js-schedule-tab");
  if (!board || !tabs.length) return;

  const SCHEDULES = {
    tiny: [
      ["08:00 AM", "Warm Welcome & Sensory Bins", "Gentle transition with caregivers, soft music, and tactile play trays."],
      ["09:15 AM", "Songs, Fingerplays & Morning Snack", "Hello songs, fresh fruit, and social table routines."],
      ["10:00 AM", "Garden Walk & Gross Motor Play", "Balancing logs, bubble chasing, and watering classroom herbs."],
      ["11:30 AM", "Warm Family Lunch & Cozy Nap", "Nut-free balanced lunch followed by quiet rest on personal cots."],
      ["02:15 PM", "Art & Music Discovery", "Finger painting, rhythm shakers, and picture-book snuggles."],
      ["03:45 PM", "Afternoon Snack & Pick-Up Stories", "Outdoor free play and relaxed family pickup until 5:30 PM."]
    ],
    cubs: [
      ["08:00 AM", "Morning Atelier Invitations", "Playdough sculpting, wooden block towns, and dramatic dress-up."],
      ["09:15 AM", "Community Circle & Calendar", "Weather songs, show-and-share, and group storytelling."],
      ["10:00 AM", "Art Studio & Nature Courtyard", "Watercolor easels, magnifying glasses, and garden digging."],
      ["12:00 PM", "Family-Style Lunch & Quiet Rest", "Mindful breathing, lullabies, and quiet reading or nap."],
      ["02:30 PM", "Rhythm & Counting Games", "Pattern beads, ukulele sing-alongs, and cooking projects."],
      ["04:00 PM", "Courtyard Play & Home Notes", "Trike paths, chalk murals, and parent daily photo updates."]
    ],
    rockets: [
      ["08:00 AM", "STEM Tinker & Morning Journals", "Illustrated drawing journals and magnetic tile architecture."],
      ["09:00 AM", "Phonics & Inquiry Circle", "Sound games, collaborative project planning, and curiosity questions."],
      ["10:15 AM", "Outdoor Lab & Sports Play", "Obstacle courses, plant measurement, and team games."],
      ["12:00 PM", "Community Lunch & Quiet Read", "Independent picture-book browsing or restful quiet time."],
      ["02:15 PM", "Maker Lab & Number Sense", "Sink-or-float science, clay modeling, and story drama."],
      ["03:45 PM", "Clubs & Afternoon Discovery", "Botany club, board games, and outdoor courtyard play."]
    ],
    beginnings: [
      ["08:00 AM", "Morning Meeting & Helper Jobs", "Calendar math, daily weather chart, and classroom leadership roles."],
      ["09:00 AM", "Small-Group Reading & Math", "Playful literacy workshops, story writing, and hands-on puzzles."],
      ["10:30 AM", "Atelier & Ecological Science", "Long-term studio projects and courtyard garden stewardship."],
      ["12:00 PM", "Lunch & Mindfulness Quiet Hour", "Restorative yoga stretches, audio stories, and sketching."],
      ["02:15 PM", "Enrichment & Project Showcases", "Drama rehearsals, kitchen chemistry, and Spanish songs."],
      ["04:00 PM", "Outdoor Games & Family Pickup", "Cooperative relay games and afternoon reflection."]
    ]
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const items = SCHEDULES[tab.dataset.schedule] || SCHEDULES.tiny;
      board.innerHTML = items.map(([time, title, desc]) => `
        <div class="schedule-slot">
          <span class="schedule-time">${time}</span>
          <div><h4>${title}</h4><p>${desc}</p></div>
        </div>
      `).join("");
    });
  });
})();

/* =========================================================
   PROGRAMS PAGE: AGE & SCHEDULE FINDER
   ========================================================= */
(function initProgramFinder() {
  const ageSelect = document.getElementById("finder-age");
  const schedSelect = document.getElementById("finder-schedule");
  if (!ageSelect || !schedSelect) return;

  const titleEl = document.getElementById("finder-title");
  const descEl = document.getElementById("finder-desc");
  const ctaEl = document.getElementById("finder-cta");

  const INFO = {
    tiny: { name: "Tiny Explorers", desc: "Gentle first classroom steps with a 1:5 ratio, sensory discovery, and comforting daily routines." },
    cubs: { name: "Curious Cubs", desc: "Creative watercolor, clay, and dramatic-play studios with a 1:6 ratio for ages 3–4." },
    rockets: { name: "Ready Rockets", desc: "Hands-on STEM projects, early phonics games, and garden science for curious 4–5 year olds." },
    beginnings: { name: "Bright Beginnings", desc: "A joyful kindergarten-readiness bridge with small reading groups and creative leadership for ages 5–6." }
  };

  function updateFinder() {
    const key = ageSelect.value;
    const schedText = schedSelect.options[schedSelect.selectedIndex].text;
    const info = INFO[key] || INFO.tiny;
    titleEl.textContent = info.name;
    descEl.textContent = `${info.desc} Recommended plan: ${schedText}.`;
    ctaEl.href = `contact.html?program=${encodeURIComponent(info.name)}`;
    ctaEl.innerHTML = `Tour ${info.name} <i class="fa-solid fa-arrow-right"></i>`;

    document.querySelectorAll("[data-program-id]").forEach((card) => {
      card.classList.toggle("is-highlighted", card.dataset.programId === key);
    });
  }

  ageSelect.addEventListener("change", updateFinder);
  schedSelect.addEventListener("change", updateFinder);
  updateFinder();
})();

/* =========================================================
   ADMISSIONS PAGE: TUITION ESTIMATOR & CHECKLIST
   ========================================================= */
(function initAdmissionsTools() {
  const progEl = document.getElementById("tuition-program");
  const schedEl = document.getElementById("tuition-schedule");
  const daysEl = document.getElementById("tuition-days");
  const billEl = document.getElementById("tuition-billing");
  const sibEl = document.getElementById("tuition-sibling");
  const totalEl = document.getElementById("tuition-total");
  const breakEl = document.getElementById("tuition-breakdown");

  function updateTuition() {
    if (!progEl || !totalEl) return;
    const base = parseFloat(progEl.value) || 12500;
    const schedMult = parseFloat(schedEl.value) || 1;
    const daysMult = parseFloat(daysEl.value) || 1;
    const billMult = billEl ? (parseFloat(billEl.value) || 1) : 1;
    const sibMult = sibEl?.checked ? 0.9 : 1;
    const monthly = Math.round((base * schedMult * daysMult * billMult * sibMult) / 50) * 50;

    totalEl.textContent = `₹${monthly.toLocaleString("en-IN")} / mo`;
    const schedLabel = schedEl.options[schedEl.selectedIndex].text.split(" (")[0];
    const daysLabel = daysEl.options[daysEl.selectedIndex].text.split(" (")[0];
    const billNote = billEl && billMult < 1 ? " · Quarterly 5% savings applied" : "";
    breakEl.textContent = `Includes ${daysLabel}, ${schedLabel} care${sibEl?.checked ? " + 10% sibling discount" : ""}${billNote}, nut-free meals, and enrichment clubs.`;
  }

  [progEl, schedEl, daysEl, billEl, sibEl].forEach((el) => el?.addEventListener("change", updateTuition));
  updateTuition();

  // Online Seat Reservation / Application Form
  const applyForm = document.getElementById("admission-apply-form");
  applyForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(applyForm);
    const child = escapeHtml(data.get("childName") || "Little Learner");
    const parent = escapeHtml(data.get("parentName") || "Parent");
    const prog = escapeHtml(data.get("program") || "Program");
    const refId = `BS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    safeStorageSet("brightsteps_last_application", { refId, child, parent, prog });
    const msgEl = document.getElementById("admission-apply-message");
    if (msgEl) {
      msgEl.innerHTML = `Application <strong>#${refId}</strong> saved for <strong>${child}</strong> (${prog}). Our Admissions Desk will reach out to ${parent} shortly!`;
    }
    showToast(`Application #${refId} submitted!`);
    applyForm.reset();
  });

  // Enrollment Checklist
  const checklist = document.getElementById("admissions-checklist");
  const progressBar = document.getElementById("checklist-progress");
  const statusText = document.getElementById("checklist-status");
  if (!checklist) return;

  const STORAGE_KEY = "brightsteps_admissions_checklist";
  const saved = safeStorageGet(STORAGE_KEY, {});
  const inputs = [...checklist.querySelectorAll("input[type='checkbox']")];

  function syncChecklist() {
    let done = 0;
    const state = {};
    inputs.forEach((input) => {
      const key = input.dataset.check;
      state[key] = input.checked;
      input.closest(".checklist-item")?.classList.toggle("checked", input.checked);
      if (input.checked) done++;
    });
    safeStorageSet(STORAGE_KEY, state);
    if (progressBar) progressBar.style.width = `${(done / inputs.length) * 100}%`;
    if (statusText) statusText.textContent = `${done} of ${inputs.length} steps completed`;
  }

  inputs.forEach((input) => {
    if (saved[input.dataset.check]) input.checked = true;
    input.addEventListener("change", syncChecklist);
  });
  syncChecklist();
})();

/* =========================================================
   EVENTS PAGE: PERSISTENT RSVP BUTTONS
   ========================================================= */
(function initEventsRSVP() {
  const buttons = [...document.querySelectorAll(".js-rsvp-btn")];
  if (!buttons.length) return;

  const STORAGE_KEY = "brightsteps_event_rsvps";
  const saved = safeStorageGet(STORAGE_KEY, {});

  function applyState(btn, isGoing) {
    btn.classList.toggle("rsvped", isGoing);
    if (isGoing) {
      btn.innerHTML = `<i class="fa-solid fa-check"></i> RSVP Saved (Click to cancel)`;
    } else {
      btn.textContent = btn.dataset.defaultLabel || "RSVP Now";
    }
  }

  buttons.forEach((btn) => {
    btn.dataset.defaultLabel = btn.textContent.trim();
    const id = btn.dataset.eventId;
    applyState(btn, Boolean(saved[id]));

    btn.addEventListener("click", () => {
      saved[id] = !saved[id];
      safeStorageSet(STORAGE_KEY, saved);
      applyState(btn, saved[id]);
      showToast(saved[id] ? "RSVP saved! We look forward to seeing you." : "RSVP removed.");
    });
  });
})();

// Events: Add-to-Calendar (.ics download)
document.querySelectorAll(".js-ics-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const title = btn.dataset.title || "BrightSteps Academy Event";
    const start = btn.dataset.start || "20260116T093000";
    const end = btn.dataset.end || "20260116T120000";
    const loc = "24 Sunshine Enclave, Indiranagar, Bengaluru 560038";
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//BrightSteps Academy//Events//EN",
      "BEGIN:VEVENT",
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${title}`,
      `LOCATION:${loc}`,
      "DESCRIPTION:BrightSteps Academy Community Event",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Calendar invite (.ics) downloaded!");
  });
});

// Curriculum: Menu Diet Filter & Print Schedule
document.getElementById("menu-diet-filter")?.addEventListener("change", (e) => {
  const mode = e.target.value;
  document.querySelectorAll("#kitchen-menu-table tbody tr").forEach((row) => {
    if (mode === "all") row.style.display = "";
    else if (mode === "veg") row.style.display = row.dataset.veg === "yes" ? "" : "none";
    else if (mode === "allergen") row.style.display = row.dataset.allergen === "yes" ? "" : "none";
  });
});
document.querySelector(".js-print-schedule")?.addEventListener("click", () => window.print());

// Home: Virtual Classroom Walkthrough Modal
document.querySelectorAll(".js-virtual-tour-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    globalModal.open(`
      <span class="eyebrow"><i class="fa-solid fa-video"></i> 30-Second Virtual Walkthrough</span>
      <h2 style="margin:8px 0 8px;font:800 30px/1.1 var(--display);">Step inside BrightSteps Academy</h2>
      <p style="color:var(--muted);font-size:13.5px;margin-bottom:16px;">Preview our Sunlit Art Atelier, Discovery Homerooms, and Outdoor Courtyard Garden.</p>
      <div class="photo-trio-grid" style="grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px;">
        <div class="photo-trio-card"><img style="height:140px;" src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=700&q=80" alt="Art Atelier"><div class="photo-trio-body" style="padding:12px;"><h3 style="font-size:16px;">Art Atelier</h3><p style="font-size:11.5px;">Watercolors, clay &amp; collage.</p></div></div>
        <div class="photo-trio-card"><img style="height:140px;" src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=700&q=80" alt="Homeroom"><div class="photo-trio-body" style="padding:12px;"><h3 style="font-size:16px;">Homerooms</h3><p style="font-size:11.5px;">Calm wooden discovery tables.</p></div></div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:12px;">
        <a class="button button-yellow" href="events.html#gallery">Open full-screen photo gallery <i class="fa-solid fa-arrow-right"></i></a>
        <button class="button button-dark js-virtual-to-tour" type="button">Book an in-person visit</button>
      </div>
    `);
    globalModal.backdrop.querySelector(".js-virtual-to-tour")?.addEventListener("click", openQuickTourModal);
  });
});

/* =========================================================
   HOME PAGE: 5-SECOND AGE & TUITION PLANNER
   ========================================================= */
(function initHomeQuickPlanner() {
  const wrap = document.getElementById("home-quick-planner");
  if (!wrap) return;

  const pills = [...wrap.querySelectorAll(".quick-age-pill")];
  const metaEl = document.getElementById("quick-age-meta");
  const titleEl = document.getElementById("quick-age-title");
  const descEl = document.getElementById("quick-age-desc");

  const PLANS = {
    tiny: {
      meta: "Ratio 1 : 5 · Half or Full Day",
      title: "Tiny Explorers",
      desc: "Gentle sensory routines, early friendships, and loving care. Full-day plans start at ₹12,500/mo with meals included."
    },
    cubs: {
      meta: "Ratio 1 : 6 · Half or Full Day",
      title: "Curious Cubs",
      desc: "Daily watercolor, clay, and dramatic-play studios for ages 3–4. Full-day plans start at ₹11,800/mo with meals included."
    },
    rockets: {
      meta: "Ratio 1 : 7 · Full or Extended Day",
      title: "Ready Rockets",
      desc: "Hands-on STEM projects, phonics games, and garden science for ages 4–5. Full-day plans start at ₹11,200/mo."
    },
    beginnings: {
      meta: "Ratio 1 : 8 · Full or Extended Day",
      title: "Bright Beginnings",
      desc: "Small-group reading, math ateliers, and joyful kindergarten readiness for ages 5–6. Full-day plans start at ₹10,800/mo."
    }
  };

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const plan = PLANS[pill.dataset.quickAge] || PLANS.tiny;
      if (metaEl) metaEl.textContent = plan.meta;
      if (titleEl) titleEl.textContent = plan.title;
      if (descEl) descEl.textContent = plan.desc;
    });
  });
})();

/* =========================================================
   STORIES PAGE: SHARE YOUR STORY FORM (Persisted in localStorage)
   ========================================================= */
(function initShareStory() {
  const form = document.getElementById("share-story-form");
  const grid = document.getElementById("stories-grid");
  if (!form || !grid) return;

  const STORAGE_KEY = "brightsteps_custom_stories";
  const LABELS = {
    tiny: "Tiny Explorers",
    cubs: "Curious Cubs",
    rockets: "Ready Rockets",
    beginnings: "Bright Beginnings"
  };

  function renderStoryCard({ parent, room, quote }) {
    const initials = parent
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || "")
      .join("") || "BS";

    const card = document.createElement("article");
    card.className = "testimonial-card";
    card.dataset.category = room;
    card.innerHTML = `
      <div class="quote-stars">★★★★★</div>
      <blockquote>“${escapeHtml(quote)}”</blockquote>
      <div class="parent">
        <span class="parent-avatar yellow">${escapeHtml(initials)}</span>
        <span><b>${escapeHtml(parent)}</b><small>BrightSteps Parent · ${LABELS[room] || "Family"}</small></span>
      </div>
      <i class="fa-solid fa-quote-right quote-watermark"></i>
    `;
    grid.prepend(card);
  }

  const savedStories = safeStorageGet(STORAGE_KEY, []);
  savedStories.forEach(renderStoryCard);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const parent = (data.get("parentName") || "").toString().trim();
    const room = (data.get("classroom") || "tiny").toString();
    const quote = (data.get("quote") || "").toString().trim();
    if (!parent || !quote) return;

    const entry = { parent, room, quote };
    savedStories.push(entry);
    safeStorageSet(STORAGE_KEY, savedStories);
    renderStoryCard(entry);
    form.reset();
    showToast("Thank you! Your story is saved to the wall.");
  });
})();

/* =========================================================
   CONTACT PAGE: PRE-FILL, TIME SLOTS, SUBMIT & COPY ADDRESS
   ========================================================= */
(function initContactPage() {
  const form = document.getElementById("main-contact-form");
  const programSelect = document.getElementById("contact-program-select");
  const dateInput = document.getElementById("contact-tour-date");
  const slotInput = document.getElementById("contact-slot-input");
  const slotPills = document.querySelectorAll(".slot-pill");

  if (dateInput) {
    dateInput.min = new Date().toISOString().split("T")[0];
  }

  if (programSelect) {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("program");
    if (requested) {
      [...programSelect.options].forEach((opt) => {
        if (opt.value.toLowerCase() === requested.toLowerCase()) opt.selected = true;
      });
    }
  }

  slotPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      slotPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      if (slotInput) slotInput.value = pill.dataset.slot || "";
    });
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get("name");
    const prog = data.get("program");
    const slot = data.get("slot");
    const date = data.get("tourDate");
    const msgEl = form.querySelector(".contact-form-message");
    if (msgEl) {
      msgEl.textContent = `Thanks, ${name}! Request logged for ${prog}${date ? ` on ${date}` : ""} (${slot}). For immediate help, call +91 91920 00000.`;
    }
    showToast("Inquiry saved! Our team will reach out shortly.");
    form.reset();
  });

  document.querySelector(".js-copy-address")?.addEventListener("click", async () => {
    const addr = "24 Sunshine Enclave, Indiranagar, Bengaluru 560038";
    try {
      await navigator.clipboard.writeText(addr);
      showToast("Campus address copied to clipboard!");
    } catch {
      showToast(addr);
    }
  });

  // Contact Page: WhatsApp Quick Message Builder
  const waForm = document.getElementById("wa-builder-form");
  waForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(waForm);
    const name = (data.get("parentName") || "Parent").toString().trim();
    const age = (data.get("childAge") || "3").toString().trim();
    const prog = (data.get("program") || "Curious Cubs").toString().trim();
    const msg = `Hi BrightSteps Academy! I am ${name}, looking for ${prog} for my ${age}-year-old child. Please share tour slots and fee details.`;
    window.open(`https://wa.me/919192000000?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  });
})();

/* =========================================================
   NEWSLETTER FORM
   ========================================================= */
document.querySelectorAll(".newsletter-form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = form.querySelector(".form-message");
    if (msg) msg.textContent = "Thanks! You’re subscribed to BrightSteps seasonal updates.";
    showToast("Subscribed to BrightSteps Dispatch!");
    form.reset();
  });
});

/* =========================================================
   ANIMATED STAT COUNTERS & GSAP SCROLL REVEALS
   ========================================================= */
(function initCounters() {
  const counters = [...document.querySelectorAll(".js-counter")];
  if (!counters.length) return;

  const animateCounter = (el) => {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const target = parseInt(el.dataset.target || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1100;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) animateCounter(entry.target);
      });
    }, { threshold: 0.3 });
    counters.forEach((c) => observer.observe(c));
  } else {
    counters.forEach(animateCounter);
  }
})();

// Career Application Modal
document.querySelectorAll(".js-open-career-modal").forEach((btn) => {
  btn.addEventListener("click", () => {
    globalModal.open(`
      <span class="eyebrow"><i class="fa-solid fa-seedling"></i> Careers at BrightSteps</span>
      <h2 style="margin:8px 0 6px;font:800 30px/1.1 var(--display);">Join our teaching family</h2>
      <p style="color:var(--muted);font-size:13.5px;margin-bottom:20px;">Tell us about your early-childhood experience and teaching passion.</p>
      <form class="contact-form" id="career-apply-form" style="padding:0;border:0;box-shadow:none;">
        <div class="form-row">
          <label>Your name<input name="name" type="text" placeholder="Full name" required></label>
          <label>Email<input name="email" type="email" placeholder="you@example.com" required></label>
        </div>
        <label>Role of interest
          <select name="role" required>
            <option>Lead Early-Years Teacher</option>
            <option>Assistant Classroom Educator</option>
            <option>Art / Music Enrichment Specialist</option>
            <option>Substitute / Float Educator</option>
          </select>
        </label>
        <label>Tell us about your teaching style<textarea name="note" rows="3" placeholder="Share your credentials or favorite classroom moment..." required></textarea></label>
        <button class="button button-yellow" type="submit" style="width:100%;">Submit Interest <i class="fa-solid fa-arrow-right"></i></button>
      </form>
    `);
    const form = globalModal.backdrop.querySelector("#career-apply-form");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = escapeHtml(new FormData(form).get("name"));
      globalModal.close();
      showToast(`Thank you, ${name}! Our director will review your note.`);
    });
  });
});

if (window.gsap) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    const pageHeroItems = document.querySelectorAll(".page-hero-copy > *");
    if (pageHeroItems.length) {
      gsap.from(pageHeroItems, { y: 18, duration: 0.55, stagger: 0.08, ease: "power2.out", clearProps: "transform" });
    }
    if ("IntersectionObserver" in window) {
      const revealObs = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          obs.unobserve(entry.target);
          gsap.from(entry.target, { y: 20, duration: 0.55, ease: "power2.out", clearProps: "transform" });
        });
      }, { threshold: 0.08 });
      document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));
    }
  }
}
