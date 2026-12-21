(function () {
  "use strict";

  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var themeMeta = document.getElementById("theme-color");

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
      theme = "light";
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#1D1814" : "#F8F3EA");
    }
    if (themeBtn) {
      var dark = theme === "dark";
      themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
      themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  applyTheme(currentTheme());

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch (err) {}
    });
  }

  var menuBtn = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");
  var filters = document.querySelectorAll("[data-filter]");
  var roles = document.querySelectorAll(".role");
  var status = document.getElementById("filter-status");

  function setMenu(open) {
    if (!nav || !menuBtn) return;
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.textContent = open ? "Close" : "Menu";
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || menuBtn.contains(event.target)) return;
      setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });

    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 1100px)").matches) setMenu(false);
    });
  }

  var navLinks = nav ? nav.querySelectorAll("a[href^='#']") : [];
  var spyTargets = [];
  navLinks.forEach(function (link) {
    var id = link.getAttribute("href").slice(1);
    var section = document.getElementById(id);
    if (section) spyTargets.push({ link: link, section: section });
  });

  function markCurrent() {
    var marker = window.scrollY + 96;
    var current = null;
    spyTargets.forEach(function (item) {
      if (item.section.offsetTop <= marker) current = item;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 12) {
      current = spyTargets[spyTargets.length - 1];
    }
    spyTargets.forEach(function (item) {
      if (item === current) item.link.setAttribute("aria-current", "true");
      else item.link.removeAttribute("aria-current");
    });
  }

  if (spyTargets.length) {
    markCurrent();
    window.addEventListener("scroll", markCurrent, { passive: true });
  }

  function filterLabel(name) {
    var label = name;
    filters.forEach(function (btn) {
      if (btn.getAttribute("data-filter") === name) {
        label = btn.textContent.replace(/\s+/g, " ").trim();
      }
    });
    return label;
  }

  function applyFilter(name) {
    var visible = 0;
    roles.forEach(function (role) {
      var show = name === "all" || role.getAttribute("data-category") === name;
      role.hidden = !show;
      if (show) visible += 1;
    });

    filters.forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-filter") === name ? "true" : "false"
      );
    });

    if (status) {
      var noun = visible === 1 ? " role" : " roles";
      status.textContent = visible + noun + " in " + filterLabel(name);
    }
  }

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-filter"));
    });
  });

  var dialog = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var proofCards = document.querySelectorAll(".proof-card");

  function hydrateSeriesCard(card, issue) {
    if (!card || !issue) return;
    var thumbLink = card.querySelector(".series-thumb");
    var thumbImg = card.querySelector(".series-thumb img");
    var badge = card.querySelector(".series-badge");
    var title = card.querySelector(".series-title");
    var summary = card.querySelector(".series-summary");
    var cta = card.querySelector(".series-cta");
    var label = issue.label || issue.series || "";
    var displayDate = issue.displayDate || "";
    var url = issue.url || "";
    var thumbnail = issue.thumbnail || "";

    if (badge && (label || displayDate)) {
      badge.textContent = displayDate ? label + " · " + displayDate : label;
    }
    if (title && issue.title) title.textContent = issue.title;
    if (summary && issue.summary) summary.textContent = issue.summary;
    if (url) {
      if (thumbLink) thumbLink.setAttribute("href", url);
      if (cta) cta.setAttribute("href", url);
    }
    if (thumbImg && thumbnail) {
      thumbImg.src = thumbnail;
      if (issue.title) {
        thumbImg.alt = (label ? label + " graphic: " : "") + issue.title;
      }
    }
  }

  function hydrateLatestSeries() {
    var tipCard = document.getElementById("series-tip");
    var fridayCard = document.getElementById("series-friday");
    if (!tipCard && !fridayCard) return;
    if (typeof fetch !== "function") return;

    fetch("assets/series/latest-series.json", { cache: "no-cache" })
      .then(function (response) {
        if (!response.ok) throw new Error("series json unavailable");
        return response.json();
      })
      .then(function (data) {
        if (!data || typeof data !== "object") return;
        hydrateSeriesCard(tipCard, data.tipTuesday);
        hydrateSeriesCard(fridayCard, data.followUpFriday);
      })
      .catch(function () {});
  }

  hydrateLatestSeries();

  function openProof(card) {
    if (!dialog || !lightboxImg || !lightboxCaption) return;
    var src = card.getAttribute("data-src");
    lightboxImg.src = src;
    lightboxImg.alt = card.getAttribute("data-alt") || "";
    lightboxCaption.textContent = card.getAttribute("data-caption") || "";
    dialog.classList.toggle("lightbox-fit", card.classList.contains("snapshot-card"));
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      window.open(src, "_blank", "noopener");
    }
  }

  proofCards.forEach(function (card) {
    card.addEventListener("click", function () {
      openProof(card);
    });
  });

  if (dialog) {
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      dialog.classList.remove("lightbox-fit");
      if (lightboxImg) {
        lightboxImg.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
        lightboxImg.alt = "";
      }
    });
  }
})();
