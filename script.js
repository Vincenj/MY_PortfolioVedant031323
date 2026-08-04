/* ============================================================
   PORTFOLIO SCRIPT
   ------------------------------------------------------------
   Handles: theme (dark/light) toggle + persistence, live date/
   time, session uptime, rendering content from data.js, scroll
   reveal animations, mobile nav, and the contact form.
   You should not need to edit this file — update js/data.js
   instead to change what appears on the page.
   ============================================================ */

(function () {
  "use strict";

  const icons = {
    code: '<path d="M8 3 3 9l5 6M16 3l5 6-5 6M11 2 9 20"/>',
    gamepad: '<path d="M6 12h4m-2-2v4"/><circle cx="16" cy="11" r="1"/><circle cx="18" cy="13" r="1"/><path d="M4 8h16a2 2 0 0 1 2 2.5l-1.5 7A2 2 0 0 1 18.5 19c-1 0-1.5-.5-2-1l-1-1.5a2 2 0 0 0-1.7-1H10.2a2 2 0 0 0-1.7 1L7.5 18c-.5.5-1 1-2 1a2 2 0 0 1-2-1.5l-1.5-7A2 2 0 0 1 4 8Z"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
    pen: '<path d="m12 19 7-7 3 3-7 7-3-3Z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6Z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z"/><path d="M17.5 6.5h.01"/>',
    twitter: '<path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C4 15.5 2.7 12.2 3.2 9c1.9 1.9 4.3 3 7 3.2C9.1 8.1 12.7 4.8 16.5 6c1.2-.7 2.5-1.9 3.5-3.4-.4 1.4-1.3 2.6-2.5 3.4C18.9 5.8 21 5.2 22 4Z"/>',
    leetcode: '<path d="m16 18-4-4 4-4M8 6l-4 4 4 4M14 4l-4 16"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 6-10 7L2 6"/>'
  };

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $all = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  function svgIcon(name) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.code}</svg>`;
  }

  /* -------------------- THEME -------------------- */
  function initTheme() {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = stored || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);

    $("#theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }

  /* -------------------- LIVE CLOCK -------------------- */
  function initClock() {
    const dateEl = $("#live-date");
    const timeEl = $("#live-time");
    const footClock = $("#footer-clock");
    const uptimeEl = $("#live-uptime");
    const start = Date.now();

    function pad(n) { return String(n).padStart(2, "0"); }

    function tick() {
      const now = new Date();
      const dateStr = now.toLocaleDateString(undefined, { weekday: "short", year: "numeric", month: "short", day: "numeric" });
      const timeStr = now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      if (dateEl) dateEl.textContent = dateStr;
      if (timeEl) timeEl.textContent = timeStr;
      if (footClock) footClock.textContent = `${dateStr} · ${timeStr}`;

      const elapsed = Math.floor((Date.now() - start) / 1000);
      const h = pad(Math.floor(elapsed / 3600));
      const m = pad(Math.floor((elapsed % 3600) / 60));
      const s = pad(elapsed % 60);
      if (uptimeEl) uptimeEl.textContent = `${h}:${m}:${s}`;
    }

    tick();
    setInterval(tick, 1000);
  }

  /* -------------------- RENDER FROM data.js -------------------- */
  function renderContent() {
    if (typeof portfolioData === "undefined") return;
    const d = portfolioData;
    const p = d.personal;

    // Personal / hero / about
    document.title = `${p.name} — ${p.role}`;
    setText("#logo-initials", p.initials);
    setText("#hero-name", p.name);
    setText("#hero-role", `${p.role} — ${p.college}`);
    setText("#hero-tagline", p.tagline);
    setText("#about-bio", p.bio);
    setText("#about-college", p.college);
    setText("#about-location", p.location);
    setText("#about-email", p.email);
    setText("#footer-name", p.name);
    setText("#contact-phone", p.phone);
    setText("#contact-location", p.location);
    setText("#build-year", new Date().getFullYear());

    const resumeLink = $("#resume-link");
    if (resumeLink && p.resumeLink) resumeLink.href = p.resumeLink;

    const contactEmail = $("#contact-email");
    if (contactEmail) {
      contactEmail.textContent = p.email;
      contactEmail.href = `mailto:${p.email}`;
    }

    const aboutImg = $("#about-img");
    if (aboutImg && p.photo) aboutImg.src = p.photo;

    // Social links
    const socialRow = $("#social-row");
    if (socialRow && p.social) {
      socialRow.innerHTML = Object.entries(p.social)
        .filter(([, url]) => url)
        .map(([key, url]) => `<a class="social-link" href="${url}" target="_blank" rel="noopener" aria-label="${key}">${svgIcon(key)}</a>`)
        .join("");
    }

    // Education timeline
    const eduList = $("#education-list");
    if (eduList && d.education) {
      eduList.innerHTML = d.education.map((item, i) => `
        <div class="timeline-item reveal">
          <span class="timeline-num">${String(i + 1).padStart(2, "0")}</span>
          <h3 class="timeline-degree">${item.degree}</h3>
          <p class="timeline-meta">${item.institute} · ${item.duration} · ${item.score}</p>
          <p class="timeline-desc">${item.description}</p>
        </div>
      `).join("");
    }

    // Certificates
    const certList = $("#certificates-list");
    if (certList && d.certificates) {
      certList.innerHTML = d.certificates.map(cert => `
        <div class="cert-card reveal">
          <div class="cert-thumb">
            <img src="${cert.image}" alt="${cert.title}" onerror="this.style.display='none'">
            <span>CERTIFICATE</span>
          </div>
          <div class="cert-body">
            <p class="cert-title">${cert.title}</p>
            <p class="cert-issuer">${cert.issuer}</p>
            <p class="cert-date">${cert.date}</p>
            ${cert.link && cert.link !== "#" ? `<a class="cert-link" href="${cert.link}" target="_blank" rel="noopener">View credential →</a>` : ""}
          </div>
        </div>
      `).join("");
    }

    // Skills
    const skillsList = $("#skills-list");
    if (skillsList && d.skills) {
      const labels = {
        languages: "Languages",
        webAndTools: "Web & Tools",
        concepts: "Concepts",
        software: "Software"
      };
      skillsList.innerHTML = Object.entries(d.skills).map(([group, items]) => `
        <div class="skill-group reveal">
          <p class="skill-group-title">${labels[group] || group}</p>
          <div class="chip-row">
            ${items.map(s => `<span class="chip">${s}</span>`).join("")}
          </div>
        </div>
      `).join("");
    }

    // Projects
    const projList = $("#projects-list");
    if (projList && d.projects) {
      projList.innerHTML = d.projects.map(proj => `
        <div class="project-card reveal">
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-desc">${proj.description}</p>
          <div class="project-tech">
            ${(proj.tech || []).map(t => `<span class="tech-tag">${t}</span>`).join("")}
          </div>
          <div class="project-links">
            ${proj.github && proj.github !== "#" ? `<a href="${proj.github}" target="_blank" rel="noopener">GitHub →</a>` : ""}
            ${proj.live && proj.live !== "#" ? `<a href="${proj.live}" target="_blank" rel="noopener">Live →</a>` : ""}
          </div>
        </div>
      `).join("");
    }

    // Hobbies
    const hobbiesList = $("#hobbies-list");
    if (hobbiesList && d.hobbies) {
      hobbiesList.innerHTML = d.hobbies.map(h => `
        <div class="hobby-card reveal">
          <span class="hobby-icon">${svgIcon(h.icon)}</span>
          <p class="hobby-name">${h.name}</p>
          <p class="hobby-desc">${h.description}</p>
        </div>
      `).join("");
    }
  }

  function setText(sel, text) {
    const el = $(sel);
    if (el && text !== undefined) el.textContent = text;
  }

  /* -------------------- SCROLL REVEAL -------------------- */
  function initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("in"), i * 60);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    $all(".reveal").forEach(el => observer.observe(el));
  }

  /* -------------------- NAV: mobile drawer + active link -------------------- */
  function initNav() {
    const menuBtn = $("#menu-toggle");
    const drawer = $("#mobile-drawer");
    menuBtn.addEventListener("click", () => drawer.classList.toggle("open"));
    $all(".mobile-drawer .nav-link").forEach(link =>
      link.addEventListener("click", () => drawer.classList.remove("open"))
    );

    $("#to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    const sections = $all("main .section, .hero");
    const navLinks = $all(".nav-links .nav-link");
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
        }
      });
    }, { rootMargin: "-40% 0px -50% 0px" });
    sections.forEach(s => navObserver.observe(s));
  }

  /* -------------------- CONTACT FORM (mailto) -------------------- */
  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#cf-name").value;
      const email = $("#cf-email").value;
      const message = $("#cf-message").value;
      const to = portfolioData?.personal?.email || "";
      const subject = encodeURIComponent(`Portfolio contact from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    });
  }

  /* -------------------- INIT -------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    renderContent();
    initClock();
    initReveal();
    initNav();
    initContactForm();
  });
})();
