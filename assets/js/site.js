(function () {
  "use strict";

  /* ---------------- Live Date Frequency Sync (NGU DD.MM MHz) ---------------- */
  var freqNodes = document.querySelectorAll(".js-ngu-freq");
  if (freqNodes.length) {
    var now = new Date();
    var dd = String(now.getDate()).padStart(2, "0");
    var mm = String(now.getMonth() + 1).padStart(2, "0");
    var freqText = "NGU " + dd + "." + mm + " MHz";
    freqNodes.forEach(function (node) { node.textContent = freqText; });
  }

  /* ---------------- Theme Switch (Dark / Light) ---------------- */
  var themeBtn = document.getElementById("site-theme-toggle");
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }
  function applyTheme(next) {
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  /* ---------------- Mobile Navigation Drawer ---------------- */
  var menuBtn = document.getElementById("mobile-menu-toggle");
  var menuDrawer = document.getElementById("mobile-nav-drawer");
  if (menuBtn && menuDrawer) {
    menuBtn.addEventListener("click", function () {
      var open = menuDrawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------------- Modals (Contact, Request PDF, Tune In) ---------------- */
  var contactModal = document.getElementById("contact-modal");
  var tuneModal = document.getElementById("tune-modal");
  var contactTitle = document.getElementById("contact-modal-title");
  var contactDesc = document.getElementById("contact-modal-desc");
  var contactSubject = document.getElementById("modal-subject");
  var contactMessage = document.getElementById("modal-message");

  function openModal(el) {
    if (!el) return;
    el.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeAllModals() {
    if (contactModal) contactModal.classList.remove("is-open");
    if (tuneModal) tuneModal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  window.openContactModal = function () {
    if (contactTitle) contactTitle.textContent = "Contact";
    if (contactDesc) {
      contactDesc.textContent = "Let\u2019s connect - whether it\u2019s about electronics design, a project inquiry, or a consulting engagement, I\u2019d be happy to discuss and explore how we can work together.";
    }
    if (contactSubject) contactSubject.value = "";
    if (contactMessage) contactMessage.value = "";
    openModal(contactModal);
  };

  window.openRequestPdfModal = function () {
    if (contactTitle) contactTitle.textContent = "Request Resume PDF";
    if (contactDesc) {
      contactDesc.textContent = "Drop your details below and I\u2019ll share the latest full PDF copy of my resume.";
    }
    if (contactSubject) contactSubject.value = "Resume PDF Request \u2014 Navadeep Ganesh";
    if (contactMessage) {
      contactMessage.value = "Hi Navadeep,\n\nI came across your portfolio and would like to request a copy of your detailed resume PDF.\n\nThanks!";
    }
    openModal(contactModal);
  };

  window.openTuneModal = function () {
    openModal(tuneModal);
  };

  document.querySelectorAll("[data-open-contact]").forEach(function (el) {
    el.addEventListener("click", window.openContactModal);
  });
  document.querySelectorAll("[data-open-pdf-request]").forEach(function (el) {
    el.addEventListener("click", window.openRequestPdfModal);
  });
  document.querySelectorAll("[data-open-tune]").forEach(function (el) {
    el.addEventListener("click", window.openTuneModal);
  });
  document.querySelectorAll("[data-close-modal]").forEach(function (el) {
    el.addEventListener("click", closeAllModals);
  });

  [contactModal, tuneModal].forEach(function (backdrop) {
    if (!backdrop) return;
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAllModals();
  });

  /* ---------------- Home Projects Tab Switcher ---------------- */
  var tabButtons = document.querySelectorAll("[data-home-proj-tab]");
  var tabPanels = document.querySelectorAll("[data-home-proj-panel]");
  if (tabButtons.length && tabPanels.length) {
    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-home-proj-tab");
        tabButtons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        tabPanels.forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-home-proj-panel") !== target;
        });
      });
    });
  }

  /* ---------------- Generic Category Filter (Projects & Blog pages) ---------------- */
  document.querySelectorAll("[data-filter-group]").forEach(function (bar) {
    var group = bar.getAttribute("data-filter-group");
    var buttons = bar.querySelectorAll("[data-filter]");
    var items = document.querySelectorAll('[data-filter-item="' + group + '"]');
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-filter");
        buttons.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
        items.forEach(function (item) {
          var cats = (item.getAttribute("data-cats") || "").split(",");
          item.hidden = val !== "all" && cats.indexOf(val) === -1;
        });
      });
    });
  });

  /* ---------------- Lightweight Live Mixed-Signal Hero Canvas ---------------- */
  var canvas = document.getElementById("hero-wave-canvas");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var phase = 0;

    function resize() {
      var parent = canvas.parentElement;
      if (!parent) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var rect = parent.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      var parent = canvas.parentElement;
      if (!parent) return;
      var rect = parent.getBoundingClientRect();
      var w = rect.width;
      var h = rect.height;
      if (w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);
        var isDark = currentTheme() === "dark";

        // Soft oscilloscope graticule
        ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.055)" : "rgba(15, 23, 42, 0.045)";
        ctx.lineWidth = 1;
        var step = 40;
        ctx.beginPath();
        for (var gx = step; gx < w; gx += step) { ctx.moveTo(gx, 0); ctx.lineTo(gx, h); }
        for (var gy = step; gy < h; gy += step) { ctx.moveTo(0, gy); ctx.lineTo(w, gy); }
        ctx.stroke();

        // Ch-1 modulated carrier wave
        ctx.beginPath();
        for (var x = 0; x <= w; x += 3) {
          var norm = x / w;
          var env = 0.55 + 0.45 * Math.sin(norm * Math.PI * 2.2 - phase * 0.45);
          var y = h * 0.70 + Math.sin(x * 0.017 + phase) * (h * 0.11) * env;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = isDark ? "rgba(56, 189, 248, 0.22)" : "rgba(3, 105, 161, 0.15)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Ch-2 secondary wave
        ctx.beginPath();
        for (var x2 = 0; x2 <= w; x2 += 3) {
          var y2 = h * 0.34 + Math.sin(x2 * 0.011 - phase * 0.65) * (h * 0.08);
          if (x2 === 0) ctx.moveTo(x2, y2); else ctx.lineTo(x2, y2);
        }
        ctx.strokeStyle = isDark ? "rgba(34, 197, 94, 0.15)" : "rgba(22, 163, 74, 0.12)";
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Travelling signal pulse node
        var pulseX = ((phase * 48) % (w + 40)) - 20;
        if (pulseX >= 0 && pulseX <= w) {
          var pNorm = pulseX / w;
          var pEnv = 0.55 + 0.45 * Math.sin(pNorm * Math.PI * 2.2 - phase * 0.45);
          var pulseY = h * 0.70 + Math.sin(pulseX * 0.017 + phase) * (h * 0.11) * pEnv;
          ctx.beginPath();
          ctx.arc(pulseX, pulseY, 2.8, 0, Math.PI * 2);
          ctx.fillStyle = isDark ? "rgba(245, 158, 11, 0.72)" : "rgba(180, 83, 9, 0.62)";
          ctx.fill();
        }
      }
      if (!reduced) {
        phase += 0.016;
        requestAnimationFrame(draw);
      }
    }

    window.addEventListener("resize", resize);
    resize();
    draw();
  }

  /* ---------------- Latest GitHub Commit Repos (Live with 10m cache) ---------------- */
  var ghGrid = document.getElementById("github-latest-repos");
  if (ghGrid) {
    var ghUser = ghGrid.getAttribute("data-github-user") || "ngu25";
    var cacheKey = "gh_repos_" + ghUser;
    var cacheTtlMs = 10 * 60 * 1000;

    function esc(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function fmtPushed(iso) {
      if (!iso) return "";
      var d = new Date(iso);
      if (isNaN(d.getTime())) return "";
      var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      return months[d.getMonth()] + " " + d.getFullYear();
    }

    function renderRepos(repos) {
      if (!Array.isArray(repos) || !repos.length) return;
      var siteRepoName = (ghUser + ".github.io").toLowerCase();
      var owned = repos.filter(function (r) {
        return !r.fork && r.name && r.name.toLowerCase() !== siteRepoName;
      }).slice(0, 2);
      if (!owned.length) return;

      ghGrid.innerHTML = owned.map(function (r) {
        var lang = r.language ? '<span class="tag">' + esc(r.language) + '</span>' : '';
        var stars = r.stargazers_count > 0 ? '<span>★ ' + r.stargazers_count + '</span>' : '';
        var desc = r.description ? esc(r.description) : "Hardware / code repository on GitHub.";
        var pushed = fmtPushed(r.pushed_at);
        return (
          '<a class="card card-interactive gh-repo-card" href="' + esc(r.html_url) + '" target="_blank" rel="noopener">' +
            '<div class="gh-repo-head">' +
              '<span class="gh-repo-name">' +
                '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="flex-shrink:0;color:var(--muted);" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>' +
                '<span>' + esc(r.name) + '</span>' +
              '</span>' +
              '<span class="accent-text" style="font-size:0.75rem;flex-shrink:0;">↗</span>' +
            '</div>' +
            '<p class="gh-repo-desc">' + desc + '</p>' +
            '<div class="gh-repo-foot">' +
              '<span style="display:inline-flex;align-items:center;gap:0.45rem;">' + lang + stars + '</span>' +
              '<span>Updated ' + esc(pushed) + '</span>' +
            '</div>' +
          '</a>'
        );
      }).join("");
    }

    var cached = null;
    try {
      var raw = sessionStorage.getItem(cacheKey);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && (Date.now() - parsed.ts) < cacheTtlMs && Array.isArray(parsed.data)) {
          cached = parsed.data;
        }
      }
    } catch (e) {}

    if (cached) {
      renderRepos(cached);
    } else if (window.fetch) {
      fetch("https://api.github.com/users/" + encodeURIComponent(ghUser) + "/repos?sort=pushed&per_page=8&type=owner")
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (data) {
          if (Array.isArray(data) && data.length) {
            try { sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data: data })); } catch (e) {}
            renderRepos(data);
          }
        })
        .catch(function () {});
    }
  }
})();
