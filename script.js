(() => {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  // Sticky header border on scroll
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile navigation toggle
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  // Interactive workspace preview tabs
  const viewLabels = {
    overview: "Q4 Release Overview",
    roadmap: "Quarter Roadmap",
    decisions: "Decision Log",
  };
  const currentLabel = document.getElementById("frame-current-label");
  const tabs = document.querySelectorAll(".sidebar-tab");
  const panels = document.querySelectorAll(".workspace-view");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const view = tab.dataset.view;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panels.forEach((panel) => {
        const match = panel.dataset.panel === view;
        panel.classList.toggle("is-active", match);
        panel.hidden = !match;
      });
      if (currentLabel && viewLabels[view]) {
        currentLabel.textContent = viewLabels[view];
      }
    });
  });

  // Interactive checklist updating progress bar & confidence
  const taskContainer = document.getElementById("interactive-tasks");
  const cyclePercent = document.getElementById("cycle-percent");
  const cycleProgress = document.getElementById("cycle-progress");
  const cycleMeta = document.getElementById("cycle-meta");
  const confidenceValue = document.getElementById("confidence-value");

  const updateCycleStats = () => {
    if (!taskContainer) return;
    const boxes = taskContainer.querySelectorAll('input[type="checkbox"]');
    const total = boxes.length;
    let done = 0;

    boxes.forEach((box) => {
      const label = box.closest(".task-item");
      if (label) label.classList.toggle("is-done", box.checked);
      if (box.checked) done += 1;
    });

    const pct = total ? Math.round((done / total) * 100) : 0;
    if (cyclePercent) cyclePercent.textContent = `${pct}%`;
    if (cycleProgress) cycleProgress.style.width = `${pct}%`;
    if (cycleMeta) cycleMeta.textContent = `${done} of ${total} milestones complete`;
    if (confidenceValue) {
      const conf = Math.min(99, 74 + done * 6);
      confidenceValue.textContent = `${conf}%`;
    }
  };

  if (taskContainer) {
    taskContainer.addEventListener("change", updateCycleStats);
    updateCycleStats();
  }

  // Customer quote switcher
  const quotes = [
    {
      text: "“Cadence replaced three weekly status meetings and a fragile spreadsheet in our very first sprint. Writing feels calm again.”",
      initials: "ML",
      name: "Maya Lin",
      role: "VP of Product, Kestrel Labs",
    },
    {
      text: "“New engineers actually understand why we built things the way we did—the decision log pays for itself every single week.”",
      initials: "DR",
      name: "Daniel Reyes",
      role: "Head of Engineering, Fieldwork",
    },
    {
      text: "“Our founders read the Friday digest in two minutes and never have to ping Slack asking what shipped.”",
      initials: "SP",
      name: "Sana Patel",
      role: "Co-founder, Solstice",
    },
  ];

  const quoteEl = document.getElementById("testimonial-quote");
  const avatarEl = document.getElementById("testimonial-avatar");
  const nameEl = document.getElementById("testimonial-name");
  const roleEl = document.getElementById("testimonial-role");
  const quoteBtns = document.querySelectorAll(".switcher-btn");

  quoteBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.quote);
      const q = quotes[idx];
      if (!q || !quoteEl) return;

      quoteBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      quoteEl.style.opacity = "0";
      window.setTimeout(() => {
        quoteEl.textContent = q.text;
        if (avatarEl) avatarEl.textContent = q.initials;
        if (nameEl) nameEl.textContent = q.name;
        if (roleEl) roleEl.textContent = q.role;
        quoteEl.style.opacity = "1";
      }, 150);
    });
  });

  // Billing toggle (Monthly / Annual)
  const billingBtns = document.querySelectorAll(".toggle-btn");
  const priceAmounts = document.querySelectorAll(".amount[data-monthly]");

  billingBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cycle = btn.dataset.billing;
      billingBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      priceAmounts.forEach((el) => {
        el.textContent = el.dataset[cycle] ?? el.textContent;
      });
    });
  });

  // FAQ accordion
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", String(!expanded));
      if (answer) answer.hidden = expanded;
    });
  });

  // CTA email signup form
  const form = document.getElementById("cta-form");
  const emailInput = document.getElementById("cta-email");
  const feedback = document.getElementById("form-feedback");

  if (form && emailInput && feedback) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = emailInput.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!valid) {
        feedback.textContent = "Please enter a valid work email address.";
        feedback.classList.add("is-error");
        emailInput.focus();
        return;
      }

      feedback.classList.remove("is-error");
      feedback.textContent = `Workspace invite reserved for ${email} (demo mode).`;
      form.reset();
    });
  }

  // Subtle scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
