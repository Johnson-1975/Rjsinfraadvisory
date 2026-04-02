// UPDATED CODE
const header = document.querySelector(".site-header");
const navbar = document.querySelector(".navbar");
const navToggle = document.querySelector(".nav-toggle");
const cursorGlow = document.querySelector(".cursor-glow");
const revealItems = [...document.querySelectorAll(".reveal")];
const counterItems = [...document.querySelectorAll(".counter")];
const tiltCards = [...document.querySelectorAll(".tilt-card")];
const parallaxLayers = [...document.querySelectorAll("[data-parallax]")];
const navLinks = [...document.querySelectorAll('.nav-panel a[href^="#"], .brand[href^="#"]')];
// NEW CODE
const neonButtons = [...document.querySelectorAll(".button")];
// NEW CODE
const motionState = {
  cursorX: 0,
  cursorY: 0,
  targetCursorX: 0,
  targetCursorY: 0
};

function splitHeroWords() {
  const splitTargets = document.querySelectorAll('[data-split="words"]');

  splitTargets.forEach((target) => {
    const words = target.textContent.trim().split(/\s+/);
    target.textContent = "";

    words.forEach((word, index) => {
      const span = document.createElement("span");
      span.className = "hero-word";
      span.style.animationDelay = `${index * 0.08}s`;
      span.textContent = word;
      target.appendChild(span);
    });
  });
}

function initNavbar() {
  let ticking = false;

  function updateNavbar() {
    header.classList.toggle("is-shrunk", window.scrollY > 24);
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }

  updateNavbar();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (navToggle && navbar) {
    navToggle.addEventListener("click", () => {
      navbar.classList.toggle("is-open");
    });
  }
}

function initSmoothScroll() {
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href");
      if (!id || !id.startsWith("#")) return;

      const target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();
      navbar?.classList.remove("is-open");
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function initScrollReveal() {
  // UPDATED CODE: scoped stagger so each group cascades cleanly
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const delay = Number(entry.target.dataset.delay || 0);
        entry.target.style.transitionDelay = `${delay}s`;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.3,
      rootMargin: "0px 0px -6% 0px"
    }
  );

  const groups = [...document.querySelectorAll("[data-stagger-group]")];
  groups.forEach((group) => {
    const groupedItems = [...group.querySelectorAll("[data-stagger-item]")];
    groupedItems.forEach((item, index) => {
      if (!item.dataset.delay) item.dataset.delay = `${index * 0.08}`;
    });
  });

  revealItems.forEach((item) => {
    if (!item.dataset.delay && item.hasAttribute("data-stagger-item")) {
      item.dataset.delay = "0";
    }
    observer.observe(item);
  });
}

function animateCounter(element) {
  const targetValue = Number(element.dataset.counter || 0);
  const suffix = element.dataset.suffix || "";
  const duration = 1800;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(targetValue * eased);
    element.textContent = `${value}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}

function initCounters() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.3
    }
  );

  counterItems.forEach((counter) => observer.observe(counter));
}

function initTiltCards() {
  tiltCards.forEach((card) => {
    let rafId = null;

    function applyTilt(clientX, clientY) {
      const rect = card.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;
      const rotateY = (px - 0.5) * 12;
      const rotateX = (0.5 - py) * 12;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0,-6px,0)`;
    }

    card.addEventListener("mousemove", (event) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => applyTilt(event.clientX, event.clientY));
    });

    card.addEventListener("mouseleave", () => {
      if (rafId) cancelAnimationFrame(rafId);
      card.style.transform = "";
    });
  });
}

function initParallax() {
  if (!parallaxLayers.length) return;

  let currentScrollY = window.scrollY;
  let targetScrollY = window.scrollY;
  let rafId = null;

  function updateParallax() {
    const viewportHeight = window.innerHeight;
    currentScrollY += (targetScrollY - currentScrollY) * 0.08;

    parallaxLayers.forEach((layer) => {
      const speed = Number(layer.dataset.parallax || 0.08);
      const rect = layer.getBoundingClientRect();
      const centerOffset = rect.top + rect.height / 2 - viewportHeight / 2;
      const translateY = centerOffset * speed * -0.18 + (currentScrollY - targetScrollY) * speed * 0.06;
      layer.style.transform = `translate3d(0, ${translateY}px, 0) scale(1.04)`;
    });

    if (Math.abs(currentScrollY - targetScrollY) > 0.2) {
      rafId = requestAnimationFrame(updateParallax);
    } else {
      rafId = null;
    }
  }

  function onScroll() {
    targetScrollY = window.scrollY;
    if (!rafId) {
      rafId = requestAnimationFrame(updateParallax);
    }
  }

  updateParallax();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// NEW CODE
function initButtonMicroInteractions() {
  neonButtons.forEach((button) => {
    let rafId = null;

    function moveGlow(clientX, clientY) {
      const rect = button.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      button.style.setProperty("--mx", `${x}%`);
      button.style.setProperty("--my", `${y}%`);
    }

    button.addEventListener("mousemove", (event) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => moveGlow(event.clientX, event.clientY));
    });

    button.addEventListener("mouseleave", () => {
      if (rafId) cancelAnimationFrame(rafId);
      button.style.removeProperty("--mx");
      button.style.removeProperty("--my");
    });
  });
}

function initCursorGlow() {
  if (!cursorGlow || window.matchMedia("(pointer: coarse)").matches) {
    if (cursorGlow) cursorGlow.style.display = "none";
    return;
  }

  function renderCursorGlow() {
    motionState.cursorX += (motionState.targetCursorX - motionState.cursorX) * 0.18;
    motionState.cursorY += (motionState.targetCursorY - motionState.cursorY) * 0.18;
    cursorGlow.style.transform = `translate3d(${motionState.cursorX - 90}px, ${motionState.cursorY - 90}px, 0)`;
    requestAnimationFrame(renderCursorGlow);
  }

  window.addEventListener("mousemove", (event) => {
    cursorGlow.style.opacity = "1";
    motionState.targetCursorX = event.clientX;
    motionState.targetCursorY = event.clientY;
  });

  window.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = "0";
  });

  requestAnimationFrame(renderCursorGlow);
}

splitHeroWords();
initNavbar();
initSmoothScroll();
initScrollReveal();
initCounters();
initTiltCards();
initParallax();
initButtonMicroInteractions();
initCursorGlow();
