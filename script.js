const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const intro = document.getElementById("intro");
if (intro && !prefersReducedMotion) {
  window.addEventListener("load", () => {
    setTimeout(() => intro.classList.add("hide"), 1100);
  });
} else if (intro) {
  intro.classList.add("hide");
}

const headshot = document.getElementById("headshot");
const headshotFallback = document.getElementById("headshot-fallback");
if (headshot && headshotFallback) {
  headshot.addEventListener("error", () => {
    headshot.style.display = "none";
    headshotFallback.style.display = "flex";
  });
}

const cursorGlow = document.getElementById("cursor-glow");
if (cursorGlow && !prefersReducedMotion) {
  window.addEventListener("mousemove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const smoothScrollTo = (targetY, duration = 720) => {
  if (prefersReducedMotion) {
    window.scrollTo(0, targetY);
    return;
  }

  const startY = window.scrollY;
  const diff = targetY - startY;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    window.scrollTo(0, startY + diff * easeInOutCubic(progress));
    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
};

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href.length < 2) return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 76;
    smoothScrollTo(top);
    history.replaceState(null, "", href);
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const animateCounter = (el) => {
  const target = Number(el.dataset.counter || 0);
  const duration = 1150;
  const start = performance.now();

  const run = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = `${Math.floor(target * eased)}`;
    if (progress < 1) requestAnimationFrame(run);
  };

  requestAnimationFrame(run);
};

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      countObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.45 }
);

document.querySelectorAll("[data-counter]").forEach((el) => countObserver.observe(el));

if (!prefersReducedMotion) {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(700px) rotateX(0deg) rotateY(0deg)";
    });
  });

  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (event) => {
      const rect = btn.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0, 0)";
    });
  });
}

const storyData = [
  {
    kicker: "Stage 01: Crisis Intake",
    title: "Signal detection and triage ownership",
    text: "Escalation severity is assessed quickly and routed with explicit accountability and customer impact framing.",
    logs: [
      "[HIGH] Partner booking failure reported",
      "[HIGH] Multi-team sync initiated",
      "[MED] Customer comms updated with ETA",
    ],
  },
  {
    kicker: "Stage 02: Cross-Functional Action",
    title: "One stream of owners, not siloed updates",
    text: "Operations, Product, Tech, and Sales run on one timeline with shared checkpoints and escalation-safe communication.",
    logs: [
      "[OPS] Queue and workload rebalance activated",
      "[TECH] Root signal isolated and patched",
      "[SALES] Partner updates sent with recovery steps",
    ],
  },
  {
    kicker: "Stage 03: Prevention Engine",
    title: "RCA converted into operating standards",
    text: "Retrospective findings are codified into SOPs, dashboards, and coaching loops to reduce repeat incident probability.",
    logs: [
      "[RCA] Trigger conditions documented",
      "[QA] New audit checklist aligned",
      "[OK] Repeat incident probability lowered",
    ],
  },
];

const storySteps = Array.from(document.querySelectorAll(".story-step"));
const stageKicker = document.getElementById("stage-kicker");
const stageTitle = document.getElementById("stage-title");
const stageText = document.getElementById("stage-text");
const storyProgress = document.getElementById("story-progress");
const incidentLog = document.getElementById("incident-log");

const setStoryStage = (index) => {
  const data = storyData[index];
  if (!data) return;
  storySteps.forEach((step, i) => step.classList.toggle("active", i === index));
  if (stageKicker) stageKicker.textContent = data.kicker;
  if (stageTitle) stageTitle.textContent = data.title;
  if (stageText) stageText.textContent = data.text;
  if (storyProgress) storyProgress.style.width = `${34 + index * 33}%`;
  if (incidentLog) {
    incidentLog.innerHTML = "";
    data.logs.forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      incidentLog.appendChild(p);
    });
  }
};

const storyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const idx = Number(entry.target.dataset.stage || 0);
      setStoryStage(idx);
    });
  },
  { threshold: 0.6 }
);

storySteps.forEach((step) => {
  storyObserver.observe(step);
  step.addEventListener("mouseenter", () => setStoryStage(Number(step.dataset.stage || 0)));
});

const caseDetails = {
  "case-1": {
    kicker: "Escalation Governance",
    title: "Unified ownership model for critical customer incidents",
    body: "At Go Global Travel, Nikita led the design of one escalation framework connecting Operations, Product, Tech, and Sales. The focus was faster triage, clearer accountability, and stronger communication quality under pressure.",
    points: [
      "Defined severity matrix and owner mapping",
      "Established executive-ready status communication cadence",
      "Improved cross-team decision speed during high-impact events",
    ],
  },
  "case-2": {
    kicker: "Service Improvement",
    title: "Balanced customer satisfaction growth with SLA control",
    body: "Through coaching systems, QA calibration, and workflow refinement, Nikita improved CSAT while reducing FRT and sustaining strict SLA adherence in high-volume environments.",
    points: [
      "CSAT improved by 15-18%",
      "FRT improved by 25%",
      "Maintained 100% SLA adherence during operating changes",
    ],
  },
  "case-3": {
    kicker: "Root Cause Prevention",
    title: "Converted incident patterns into prevention architecture",
    body: "Nikita implemented RCA and retrospective loops to identify recurring issue patterns, then translated findings into SOP updates and prevention actions that reduced repeat contacts.",
    points: [
      "Repeat contacts reduced by 12%",
      "SOPs and QA checks aligned to RCA findings",
      "More stable customer experience and lower recurring load",
    ],
  },
};

const modal = document.getElementById("case-modal");
const modalKicker = document.getElementById("modal-kicker");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalPoints = document.getElementById("modal-points");

const openModal = (key) => {
  const details = caseDetails[key];
  if (!details || !modal || !modalKicker || !modalTitle || !modalBody || !modalPoints) return;

  modalKicker.textContent = details.kicker;
  modalTitle.textContent = details.title;
  modalBody.textContent = details.body;
  modalPoints.innerHTML = "";
  details.points.forEach((point) => {
    const p = document.createElement("p");
    p.textContent = point;
    modalPoints.appendChild(p);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

document.querySelectorAll(".case-open").forEach((button) => {
  button.addEventListener("click", () => openModal(button.dataset.case));
});

if (modal) {
  modal.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.dataset.close === "true") closeModal();
  });
}

const modalClose = document.getElementById("modal-close");
if (modalClose) modalClose.addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

const testimonials = Array.from(document.querySelectorAll(".testimonial"));
const dots = Array.from(document.querySelectorAll(".t-dot"));
let tIndex = 0;
let tTimer;

const setTestimonial = (idx) => {
  tIndex = idx;
  testimonials.forEach((item, i) => item.classList.toggle("active", i === idx));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === idx));
};

const startTestimonialLoop = () => {
  if (prefersReducedMotion) return;
  clearInterval(tTimer);
  tTimer = setInterval(() => {
    const next = (tIndex + 1) % testimonials.length;
    setTestimonial(next);
  }, 4600);
};

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const idx = Number(dot.dataset.t || 0);
    setTestimonial(idx);
    startTestimonialLoop();
  });
});

setTestimonial(0);
startTestimonialLoop();
