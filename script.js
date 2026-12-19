// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// READING PROGRESS
const progress = document.getElementById("readingProgress");

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;

  const value = max > 0 ? (window.scrollY / max) * 100 : 0;

  if (progress) {
    progress.style.width = value + "%";
  }
}

window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// ACTIVE NAVIGATION
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav a")];

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + entry.target.id,
            );
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );

  sections.forEach((section) => observer.observe(section));
}

// EVIDENCE SLIDESHOW
const evidenceSlides = [...document.querySelectorAll(".evidence-slide")];

const evidenceDots = document.getElementById("evidenceDots");
const evidenceCounter = document.getElementById("evidenceCounter");
const evidencePrev = document.getElementById("evidencePrev");
const evidenceNext = document.getElementById("evidenceNext");

let currentEvidence = 0;

function showEvidence(index) {
  if (evidenceSlides.length === 0) return;

  currentEvidence = (index + evidenceSlides.length) % evidenceSlides.length;

  evidenceSlides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentEvidence);
  });

  const dots = evidenceDots?.querySelectorAll(".evidence-dot");

  dots?.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentEvidence);
  });

  if (evidenceCounter) {
    evidenceCounter.textContent = `0${currentEvidence + 1} / 0${evidenceSlides.length}`;
  }
}

// CREATE NAVIGATION DOTS
evidenceSlides.forEach((slide, i) => {
  const dot = document.createElement("button");

  dot.type = "button";
  dot.className = "evidence-dot";
  dot.setAttribute("aria-label", `Show evidence ${i + 1}`);

  dot.addEventListener("click", () => showEvidence(i));

  evidenceDots?.appendChild(dot);
});

// PREVIOUS AND NEXT BUTTONS
evidencePrev?.addEventListener("click", () => {
  showEvidence(currentEvidence - 1);
});

evidenceNext?.addEventListener("click", () => {
  showEvidence(currentEvidence + 1);
});

// SHOW FIRST IMAGE
showEvidence(0);
