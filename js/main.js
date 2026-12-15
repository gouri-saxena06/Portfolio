/**
 * Main Portfolio Controller — Rendering, Filtering, Ad Reel Mode, Modal & Contact
 */
(function () {
  const data = window.PortfolioData;
  const demos = window.PortfolioDemos;

  const state = {
    category: "all",
    skillFilter: null,
    reelPlaying: false,
    reelIndex: 0,
    reelProgress: 0,
    reelTimer: null,
    modalIndex: 0
  };

  const els = {
    heroTagline: document.getElementById("heroTagline"),
    availabilityText: document.getElementById("availabilityText"),
    heroMetrics: document.getElementById("heroMetrics"),
    projectsContainer: document.getElementById("projectsContainer"),
    moreProjectsHeader: document.getElementById("moreProjectsHeader"),
    moreProjectsContainer: document.getElementById("moreProjectsContainer"),
    experienceContainer: document.getElementById("experienceContainer"),
    skillsContainer: document.getElementById("skillsContainer"),
    educationCard: document.getElementById("educationCard"),
    certsContainer: document.getElementById("certsContainer"),
    skillFilterBanner: document.getElementById("skillFilterBanner"),
    activeSkillName: document.getElementById("activeSkillName"),
    clearSkillFilter: document.getElementById("clearSkillFilter"),
    toggleReelBtn: document.getElementById("toggleReelBtn"),
    reelLabel: document.getElementById("reelLabel"),
    reelProgressBar: document.getElementById("reelProgressBar"),
    prevReelBtn: document.getElementById("prevReelBtn"),
    nextReelBtn: document.getElementById("nextReelBtn"),
    adModal: document.getElementById("adModal"),
    adModalBackdrop: document.getElementById("adModalBackdrop"),
    adModalBody: document.getElementById("adModalBody"),
    modalBadge: document.getElementById("modalBadge"),
    modalTitle: document.getElementById("modalTitle"),
    closeAdModal: document.getElementById("closeAdModal"),
    modalPrevBtn: document.getElementById("modalPrevBtn"),
    modalNextBtn: document.getElementById("modalNextBtn"),
    themeToggle: document.getElementById("themeToggle"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    navLinks: document.getElementById("navLinks"),
    toast: document.getElementById("toast"),
    contactForm: document.getElementById("contactForm"),
    copyEmailHero: document.getElementById("copyEmailHero"),
    copyFormMsgBtn: document.getElementById("copyFormMsgBtn"),
    yearNow: document.getElementById("yearNow")
  };

  let toastTimeout = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => els.toast.classList.remove("show"), 2600);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`${label} copied to clipboard!`),
        () => showToast(`Copy: ${text}`)
      );
    } else {
      showToast(`${label}: ${text}`);
    }
  }

  function getAllProjects() {
    return [...data.projects, ...data.moreProjects];
  }

  function filterList(list) {
    return list.filter((p) => {
      const catOk = state.category === "all" || p.categories.includes(state.category);
      const skillOk =
        !state.skillFilter ||
        p.stack.some((s) => s.toLowerCase().includes(state.skillFilter.toLowerCase()));
      return catOk && skillOk;
    });
  }

  function getFilteredProjects() {
    return filterList(data.projects);
  }

  function getFilteredMoreProjects() {
    return filterList(data.moreProjects);
  }

  function renderHero() {
    els.heroTagline.textContent = data.profile.tagline;
    els.availabilityText.textContent = data.profile.availability;
    els.heroMetrics.innerHTML = data.metrics
      .map(
        (m) => `
      <div class="metric-box">
        <div class="metric-val">${m.value}<span>${m.suffix}</span></div>
        <div class="metric-lbl">${m.label}</div>
      </div>`
      )
      .join("");
  }

  function renderProjects() {
    const projects = getFilteredProjects();
    const moreProjects = getFilteredMoreProjects();
    if (state.reelIndex >= projects.length) state.reelIndex = 0;

    if (state.skillFilter) {
      els.skillFilterBanner.classList.remove("hidden");
      els.activeSkillName.textContent = state.skillFilter;
    } else {
      els.skillFilterBanner.classList.add("hidden");
    }

    if (projects.length === 0 && moreProjects.length === 0) {
      els.projectsContainer.innerHTML = `
        <div class="exp-card" style="text-align:center;">
          <h3>No projects match that exact filter</h3>
          <p style="color:var(--text-muted);">Reset filters to explore all 11 interactive demo ads.</p>
          <button type="button" class="btn btn-primary btn-sm" id="resetEmptyFilter">Show All Demo Ads</button>
        </div>
      `;
      els.moreProjectsHeader.classList.add("hidden");
      els.moreProjectsContainer.innerHTML = "";
      const btn = document.getElementById("resetEmptyFilter");
      if (btn) {
        btn.addEventListener("click", () => {
          state.category = "all";
          state.skillFilter = null;
          syncFilterUI();
          renderProjects();
        });
      }
      updateReelLabel(0, 0);
      return;
    }

    if (projects.length === 0) {
      if (state.reelPlaying) setReelPlaying(false);
      els.projectsContainer.innerHTML = "";
      updateReelLabel(0, 0);
    } else {
      els.projectsContainer.innerHTML = projects
        .map(
          (p, idx) => `
        <article class="demo-ad-card reveal visible ${idx === state.reelIndex ? "reel-active" : ""}" data-accent="${p.accent}" data-index="${idx}">
          <div class="ad-copy">
            <div>
              <div class="ad-badge-row">
                <span class="ad-badge">● ${p.badge}</span>
                <span class="ad-scene-num">DEMO AD 0${idx + 1}</span>
              </div>
              <p class="ad-tagline">${p.adTagline}</p>
              <h3 class="ad-title">${p.title}</h3>
              <p class="ad-summary">${p.summary}</p>
            </div>

            <ul class="ad-highlights">
              ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>

            <div class="ad-specs">
              ${p.metrics
                .map(
                  (m) => `
                <div class="spec-pill">
                  <small>${m.label}</small>
                  <span>${m.value}</span>
                </div>`
                )
                .join("")}
            </div>

            <div class="ad-stack">
              ${p.stack.map((tech) => `<span class="stack-tag">${tech}</span>`).join("")}
            </div>

            <div class="ad-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-modal="${p.id}">
                ⛶ Expand Interactive Ad
              </button>
              <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                GitHub Repo ↗
              </a>
              ${
                p.liveUrl
                  ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Live App ↗</a>`
                  : ""
              }
            </div>
          </div>

          <div class="demo-stage">
            <div class="stage-topbar">
              <div class="chrome-dots"><span></span><span></span><span></span></div>
              <div class="stage-url">demo://gouri.dev/${p.id}</div>
              <span class="stage-live-pill">INTERACTIVE DEMO</span>
            </div>
            <div class="stage-canvas" id="stage-${p.id}"></div>
          </div>
        </article>
      `
        )
        .join("");

      projects.forEach((p) => {
        const stageEl = document.getElementById(`stage-${p.id}`);
        if (stageEl) demos.mount(p.demoType, stageEl, p);
      });

      updateReelLabel(state.reelIndex + 1, projects.length);
    }

    if (moreProjects.length === 0) {
      els.moreProjectsHeader.classList.add("hidden");
      els.moreProjectsContainer.innerHTML = "";
    } else {
      els.moreProjectsHeader.classList.remove("hidden");
      els.moreProjectsContainer.innerHTML = moreProjects
        .map(
          (p, idx) => `
        <article class="mini-ad-card reveal visible" data-accent="${p.accent}">
          <div>
            <div class="ad-badge-row">
              <span class="ad-badge">● ${p.badge}</span>
              <span class="ad-scene-num">DEMO AD ${String(idx + 4).padStart(2, "0")}</span>
            </div>
            <p class="ad-tagline">${p.adTagline}</p>
            <h4>${p.title}</h4>
            <p>${p.summary}</p>
          </div>
          <div class="ad-stack">
            ${p.stack.map((tech) => `<span class="stack-tag">${tech}</span>`).join("")}
          </div>
          <div class="ad-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-modal="${p.id}">
              ▶ Launch Interactive Ad
            </button>
            <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
              GitHub Repo ↗
            </a>
          </div>
        </article>
      `
        )
        .join("");
    }

    document.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-open-modal");
        openModalById(id);
      });
    });
  }

  function updateReelLabel(current, total) {
    if (total === 0) {
      els.reelLabel.textContent = "No scenes";
      els.reelProgressBar.style.width = "0%";
      return;
    }
    els.reelLabel.textContent = `Scene ${current} / ${total}`;
  }

  function highlightActiveReelCard(scrollIntoView) {
    const cards = els.projectsContainer.querySelectorAll(".demo-ad-card");
    cards.forEach((c, idx) => {
      c.classList.toggle("reel-active", idx === state.reelIndex);
    });
    updateReelLabel(state.reelIndex + 1, cards.length);
    if (scrollIntoView && cards[state.reelIndex]) {
      cards[state.reelIndex].scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function stepReel(delta, shouldScroll) {
    const projects = getFilteredProjects();
    if (projects.length === 0) return;
    state.reelIndex = (state.reelIndex + delta + projects.length) % projects.length;
    state.reelProgress = 0;
    els.reelProgressBar.style.width = "0%";
    highlightActiveReelCard(shouldScroll);
  }

  function setReelPlaying(playing) {
    state.reelPlaying = playing;
    els.toggleReelBtn.classList.toggle("playing", playing);
    els.toggleReelBtn.textContent = playing ? "⏸ Pause Ad Reel" : "▶ Play Ad Reel";

    clearInterval(state.reelTimer);
    if (playing) {
      highlightActiveReelCard(true);
      state.reelTimer = setInterval(() => {
        state.reelProgress += 2;
        if (state.reelProgress >= 100) {
          stepReel(1, true);
        } else {
          els.reelProgressBar.style.width = `${state.reelProgress}%`;
        }
      }, 120);
    } else {
      state.reelProgress = 0;
      els.reelProgressBar.style.width = "0%";
    }
  }

  function openModalById(projectId) {
    const all = getAllProjects();
    const idx = all.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    state.modalIndex = idx;
    renderModalContent();
    els.adModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    els.adModal.hidden = true;
    document.body.style.overflow = "";
  }

  function renderModalContent() {
    const all = getAllProjects();
    const p = all[state.modalIndex];
    els.modalBadge.textContent = `DEMO AD ${String(state.modalIndex + 1).padStart(2, "0")} · ${p.badge.toUpperCase()}`;
    els.modalTitle.textContent = p.title;
    els.adModalBody.innerHTML = `
      <div style="display:grid;gap:1.1rem;">
        <p style="margin:0;color:var(--cyan);font-weight:600;">${p.adTagline}</p>
        <p style="margin:0;color:var(--text-muted);font-size:0.95rem;">${p.summary}</p>
        <div class="demo-stage" style="min-height:360px;" data-accent="${p.accent}">
          <div class="stage-topbar">
            <div class="chrome-dots"><span></span><span></span><span></span></div>
            <div class="stage-url">fullscreen-ad://gouri.dev/${p.id}</div>
            <span class="stage-live-pill">LIVE SANDBOX</span>
          </div>
          <div class="stage-canvas" id="modalStageCanvas"></div>
        </div>
        <div class="ad-specs">
          ${p.metrics
            .map(
              (m) => `
            <div class="spec-pill">
              <small>${m.label}</small>
              <span>${m.value}</span>
            </div>`
            )
            .join("")}
        </div>
        <div class="ad-actions">
          <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            Open GitHub Repository ↗
          </a>
        </div>
      </div>
    `;
    demos.mount(p.demoType, document.getElementById("modalStageCanvas"), p);
  }

  function renderExperience() {
    els.experienceContainer.innerHTML = data.experience
      .map(
        (exp) => `
      <article class="exp-card reveal">
        <div class="exp-header">
          <div>
            <h3>${exp.role}</h3>
            <div class="exp-company">${exp.company}</div>
          </div>
          <span class="exp-period">${exp.period}</span>
        </div>
        <ul class="exp-bullets">
          ${exp.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
        <div class="ad-stack">
          ${exp.tags.map((t) => `<span class="stack-tag">${t}</span>`).join("")}
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderSkills() {
    els.skillsContainer.innerHTML = data.skillGroups
      .map(
        (group) => `
      <article class="skill-card reveal">
        <h3>${group.title}</h3>
        <div class="skill-pills">
          ${group.skills
            .map(
              (skill) => `
            <button type="button" class="skill-pill ${state.skillFilter === skill ? "active" : ""}" data-skill="${skill}">
              ${skill}
            </button>`
            )
            .join("")}
        </div>
      </article>
    `
      )
      .join("");

    els.skillsContainer.querySelectorAll("[data-skill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const clicked = btn.getAttribute("data-skill");
        state.skillFilter = state.skillFilter === clicked ? null : clicked;
        state.category = "all";
        syncFilterUI();
        renderSkills();
        renderProjects();
        if (state.skillFilter) {
          document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  function renderCredentials() {
    const edu = data.education;
    els.educationCard.innerHTML = `
      <div>
        <span class="eyebrow">Education</span>
        <h3 style="font-size:1.35rem;margin-bottom:0.35rem;">${edu.institution}</h3>
        <p style="margin:0;color:var(--text-muted);">${edu.degree}</p>
        <p style="margin:0.4rem 0 0;font-family:var(--font-mono);font-size:0.82rem;color:var(--text-soft);">${edu.period}</p>
      </div>
      <div class="cgpa-badge">
        <strong>${edu.cgpa}</strong>
        <span style="font-size:0.84rem;color:var(--text-muted);">Cumulative GPA</span>
      </div>
    `;

    els.certsContainer.innerHTML = data.certifications
      .map(
        (c) => `
      <article class="cert-card reveal">
        <div>
          <h3>${c.title}</h3>
          <p>${c.issuer} · ${c.date}</p>
        </div>
        <span class="cert-badge">${c.badge}</span>
      </article>
    `
      )
      .join("");
  }

  function syncFilterUI() {
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-filter") === state.category);
    });
  }

  function setupEvents() {
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.category = pill.getAttribute("data-filter");
        state.reelIndex = 0;
        syncFilterUI();
        renderProjects();
      });
    });

    els.clearSkillFilter.addEventListener("click", () => {
      state.skillFilter = null;
      renderSkills();
      renderProjects();
    });

    els.toggleReelBtn.addEventListener("click", () => setReelPlaying(!state.reelPlaying));
    els.prevReelBtn.addEventListener("click", () => {
      if (state.reelPlaying) setReelPlaying(false);
      stepReel(-1, true);
    });
    els.nextReelBtn.addEventListener("click", () => {
      if (state.reelPlaying) setReelPlaying(false);
      stepReel(1, true);
    });

    els.closeAdModal.addEventListener("click", closeModal);
    els.adModalBackdrop.addEventListener("click", closeModal);
    els.modalPrevBtn.addEventListener("click", () => {
      const total = getAllProjects().length;
      state.modalIndex = (state.modalIndex - 1 + total) % total;
      renderModalContent();
    });
    els.modalNextBtn.addEventListener("click", () => {
      const total = getAllProjects().length;
      state.modalIndex = (state.modalIndex + 1) % total;
      renderModalContent();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.adModal.hidden) closeModal();
    });

    els.copyEmailHero.addEventListener("click", () => copyText(data.profile.email, "Email"));

    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-copy");
        copyText(val, "Contact info");
      });
    });

    // Theme Toggle
    try {
      const savedTheme = localStorage.getItem("gouri-portfolio-theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        document.documentElement.setAttribute("data-theme", savedTheme);
      }
    } catch (_) {}

    els.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("gouri-portfolio-theme", next);
      } catch (_) {}
    });

    // Mobile Menu
    els.mobileMenuBtn.addEventListener("click", () => {
      const open = els.navLinks.classList.toggle("open");
      els.mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });

    els.navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        els.navLinks.classList.remove("open");
        els.mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Contact Form
    els.contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();
      if (!name || !email || !message) {
        showToast("Please fill in your name, email, and message.");
        return;
      }
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
      showToast("Opening your email app with message draft...");
    });

    els.copyFormMsgBtn.addEventListener("click", () => {
      const name = document.getElementById("senderName").value.trim() || "Visitor";
      const message = document.getElementById("senderMessage").value.trim() || "Hi Gouri, let's connect!";
      copyText(`To: ${data.profile.email}\nFrom: ${name}\n\n${message}`, "Message draft");
    });
  }

  function setupRevealObserver() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((el) => observer.observe(el));
  }

  function setupScrollSpy() {
    const sections = ["projects", "experience", "skills", "credentials", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navItems = Array.from(els.navLinks.querySelectorAll("a"));
    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navItems.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  function init() {
    els.yearNow.textContent = String(new Date().getFullYear());
    renderHero();
    renderProjects();
    renderExperience();
    renderSkills();
    renderCredentials();
    setupEvents();
    setupRevealObserver();
    setupScrollSpy();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
