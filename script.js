(function () {
  "use strict";

  // Deployed Google Apps Script Web App URL. See scripts/google-apps-script/SETUP.md.
  const ONE_ON_ONE_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbyWTXm0C_9fzG2nHgCDiZPYF2_40YUfA-2PLcnNLbyX5zjjKXjrYMGoaO_7SCsc7pcm/exec";
  var ONE_ON_ONE_STORAGE_KEY = "omat_one_on_one_dismissed";
  var ONE_ON_ONE_EMAIL = "mosesomat123@gmail.com";
  var ONE_ON_ONE_WHATSAPP = "2349060158102";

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
      themeMeta.setAttribute("content", theme === "dark" ? "#1c1916" : "#f7f3ec");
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

  var brandLink = document.querySelector("a.brand[href='#top']");
  if (brandLink) {
    brandLink.addEventListener("click", function (event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: reduceMotion ? "auto" : "smooth"
      });
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", "#top");
      }
    });
  }

  var aboutStory = document.getElementById("about-full-story");
  var aboutStoryToggle = document.getElementById("about-story-toggle");

  function setAboutStory(open) {
    if (!aboutStory || !aboutStoryToggle) return;
    aboutStory.classList.toggle("is-open", open);
    aboutStoryToggle.setAttribute("aria-expanded", open ? "true" : "false");
    aboutStoryToggle.textContent = open ? "Show less" : "Read full story";
    if (open) {
      aboutStory.removeAttribute("aria-hidden");
    } else {
      aboutStory.setAttribute("aria-hidden", "true");
    }
  }

  if (aboutStory && aboutStoryToggle) {
    setAboutStory(false);
    aboutStoryToggle.addEventListener("click", function () {
      setAboutStory(aboutStoryToggle.getAttribute("aria-expanded") !== "true");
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

  var oneOnOneDialog = document.getElementById("one-on-one-dialog");
  var oneOnOneForm = document.getElementById("one-on-one-form");
  var oneOnOneClose = document.getElementById("one-on-one-close");
  var oneOnOneDone = document.getElementById("one-on-one-done");
  var oneOnOneSuccess = document.getElementById("one-on-one-success");
  var oneOnOneSuccessCopy = document.getElementById("one-on-one-success-copy");
  var oneOnOneHandoff = document.getElementById("one-on-one-handoff");
  var oneOnOneMailto = document.getElementById("one-on-one-mailto");
  var oneOnOneWhatsapp = document.getElementById("one-on-one-whatsapp");
  var oneOnOneSubmit = document.getElementById("one-on-one-submit");
  var oneOnOneSubmitLabel = oneOnOneSubmit ? oneOnOneSubmit.querySelector(".one-on-one-submit-label") : null;
  var oneOnOneSpinner = oneOnOneSubmit ? oneOnOneSubmit.querySelector(".one-on-one-spinner") : null;
  var oneOnOneFormError = document.getElementById("one-on-one-form-error");
  var oneOnOneDate = document.getElementById("one-on-one-date");
  var oneOnOneTime = document.getElementById("one-on-one-time");
  var oneOnOneTimezone = document.getElementById("one-on-one-timezone");
  var oneOnOneNudge = document.getElementById("one-on-one-nudge");
  var oneOnOneNudgeDismiss = document.getElementById("one-on-one-nudge-dismiss");
  var oneOnOneOpeners = document.querySelectorAll(".js-open-one-on-one");
  var oneOnOneLastFocus = null;
  var oneOnOneNudgeShown = false;
  var oneOnOneNudgeTimer = null;

  function oneOnOneStored() {
    try {
      return localStorage.getItem(ONE_ON_ONE_STORAGE_KEY) === "1";
    } catch (err) {
      return false;
    }
  }

  function markOneOnOneDone() {
    try {
      localStorage.setItem(ONE_ON_ONE_STORAGE_KEY, "1");
    } catch (err) {}
  }

  function todayISODate() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  function fillTimeSlots() {
    if (!oneOnOneTime) return;
    var hour;
    var minute;
    for (hour = 8; hour <= 18; hour += 1) {
      for (minute = 0; minute < 60; minute += 30) {
        if (hour === 18 && minute > 0) break;
        var value = String(hour).padStart(2, "0") + ":" + String(minute).padStart(2, "0");
        var option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        oneOnOneTime.appendChild(option);
      }
    }
  }

  function detectTimezone() {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    } catch (err) {
      return "";
    }
  }

  function hideOneOnOneNudge() {
    if (!oneOnOneNudge) return;
    oneOnOneNudge.hidden = true;
    document.body.classList.remove("has-one-on-one-nudge");
  }

  function showOneOnOneNudge() {
    if (!oneOnOneNudge || oneOnOneNudgeShown || oneOnOneStored()) return;
    if (oneOnOneDialog && oneOnOneDialog.open) return;
    if (dialog && dialog.open) return;
    oneOnOneNudge.hidden = false;
    document.body.classList.add("has-one-on-one-nudge");
    oneOnOneNudgeShown = true;
    if (oneOnOneNudgeTimer) {
      window.clearTimeout(oneOnOneNudgeTimer);
      oneOnOneNudgeTimer = null;
    }
  }

  function scrolledPastSixtyPercent() {
    var doc = document.documentElement;
    var scrollable = doc.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return true;
    return window.scrollY / scrollable >= 0.6;
  }

  function maybeShowNudgeFromScroll() {
    if (scrolledPastSixtyPercent()) showOneOnOneNudge();
  }

  function setFieldError(id, message) {
    var field = document.getElementById(id);
    var error = document.getElementById(id + "-error");
    if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) {
      error.hidden = !message;
      error.textContent = message || "";
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function readOneOnOneForm() {
    return {
      name: (document.getElementById("one-on-one-name").value || "").trim(),
      email: (document.getElementById("one-on-one-email").value || "").trim(),
      phone: (document.getElementById("one-on-one-phone").value || "").trim(),
      topic: (document.getElementById("one-on-one-topic").value || "").trim(),
      notes: (document.getElementById("one-on-one-notes").value || "").trim(),
      date: (oneOnOneDate && oneOnOneDate.value) || "",
      time: (oneOnOneTime && oneOnOneTime.value) || "",
      timezone: (oneOnOneTimezone && oneOnOneTimezone.value.trim()) || detectTimezone()
    };
  }

  function validateOneOnOneForm(payload) {
    var valid = true;
    setFieldError("one-on-one-name", "");
    setFieldError("one-on-one-email", "");
    setFieldError("one-on-one-topic", "");
    setFieldError("one-on-one-date", "");
    setFieldError("one-on-one-time", "");
    if (oneOnOneFormError) {
      oneOnOneFormError.hidden = true;
      oneOnOneFormError.textContent = "";
    }

    if (!payload.name) {
      setFieldError("one-on-one-name", "Please enter your full name.");
      valid = false;
    }
    if (!payload.email) {
      setFieldError("one-on-one-email", "Please enter your email address.");
      valid = false;
    } else if (!isValidEmail(payload.email)) {
      setFieldError("one-on-one-email", "Please enter a valid email address.");
      valid = false;
    }
    if (!payload.topic) {
      setFieldError("one-on-one-topic", "Please choose a topic.");
      valid = false;
    }
    if (!payload.date) {
      setFieldError("one-on-one-date", "Please choose a preferred date.");
      valid = false;
    } else if (payload.date < todayISODate()) {
      setFieldError("one-on-one-date", "Please choose today or a later date.");
      valid = false;
    }
    if (!payload.time) {
      setFieldError("one-on-one-time", "Please choose a preferred time.");
      valid = false;
    }
    if (!payload.timezone) {
      if (oneOnOneFormError) {
        oneOnOneFormError.hidden = false;
        oneOnOneFormError.textContent = "Please confirm your timezone.";
      }
      valid = false;
    }
    return valid;
  }

  function leadMessage(payload) {
    return [
      "One-on-One conversation request",
      "Name: " + payload.name,
      "Email: " + payload.email,
      "Phone / WhatsApp: " + (payload.phone || "—"),
      "Topic: " + payload.topic,
      "Notes: " + (payload.notes || "—"),
      "Preferred date: " + payload.date,
      "Preferred time: " + payload.time,
      "Timezone: " + payload.timezone
    ].join("\n");
  }

  function setSubmitting(isSubmitting) {
    if (!oneOnOneSubmit) return;
    oneOnOneSubmit.disabled = isSubmitting;
    if (oneOnOneSubmitLabel) {
      oneOnOneSubmitLabel.textContent = isSubmitting ? "Sending request…" : "Request this conversation";
    }
    if (oneOnOneSpinner) oneOnOneSpinner.hidden = !isSubmitting;
  }

  function showOneOnOneSuccess(payload, usedWebhook) {
    if (oneOnOneForm) {
      oneOnOneForm.hidden = true;
      oneOnOneForm.setAttribute("hidden", "");
    }
    if (oneOnOneSuccess) oneOnOneSuccess.hidden = false;
    if (oneOnOneSuccessCopy) {
      oneOnOneSuccessCopy.textContent = usedWebhook
        ? "Request received — check your inbox shortly for your Google Meet invite."
        : "Your details are ready. Send them now so Moses can confirm the conversation.";
    }
    if (oneOnOneHandoff) oneOnOneHandoff.hidden = usedWebhook;
    if (!usedWebhook) {
      var message = leadMessage(payload);
      if (oneOnOneMailto) {
        oneOnOneMailto.href =
          "mailto:" +
          ONE_ON_ONE_EMAIL +
          "?subject=" +
          encodeURIComponent("One-on-One conversation request") +
          "&body=" +
          encodeURIComponent(message);
      }
      if (oneOnOneWhatsapp) {
        oneOnOneWhatsapp.href =
          "https://wa.me/" + ONE_ON_ONE_WHATSAPP + "?text=" + encodeURIComponent(message);
      }
    }
    markOneOnOneDone();
    hideOneOnOneNudge();
    if (oneOnOneDone) oneOnOneDone.focus();
  }

  function resetOneOnOneDialog() {
    if (oneOnOneForm) {
      oneOnOneForm.hidden = false;
      oneOnOneForm.removeAttribute("hidden");
      oneOnOneForm.reset();
    }
    if (oneOnOneSuccess) oneOnOneSuccess.hidden = true;
    if (oneOnOneHandoff) oneOnOneHandoff.hidden = true;
    setSubmitting(false);
    setFieldError("one-on-one-name", "");
    setFieldError("one-on-one-email", "");
    setFieldError("one-on-one-topic", "");
    setFieldError("one-on-one-date", "");
    setFieldError("one-on-one-time", "");
    if (oneOnOneFormError) {
      oneOnOneFormError.hidden = true;
      oneOnOneFormError.textContent = "";
    }
    if (oneOnOneDate) oneOnOneDate.min = todayISODate();
    if (oneOnOneTimezone) oneOnOneTimezone.value = detectTimezone();
  }

  function openOneOnOneDialog() {
    if (!oneOnOneDialog) return;
    hideOneOnOneNudge();
    if (oneOnOneNudgeShown) markOneOnOneDone();
    oneOnOneLastFocus = document.activeElement;
    resetOneOnOneDialog();
    if (typeof oneOnOneDialog.showModal === "function") {
      oneOnOneDialog.showModal();
    } else {
      oneOnOneDialog.setAttribute("open", "");
    }
    var nameField = document.getElementById("one-on-one-name");
    if (nameField) nameField.focus();
  }

  function closeOneOnOneDialog() {
    if (!oneOnOneDialog) return;
    if (typeof oneOnOneDialog.close === "function") {
      oneOnOneDialog.close();
    } else {
      oneOnOneDialog.removeAttribute("open");
    }
    if (oneOnOneLastFocus && typeof oneOnOneLastFocus.focus === "function") {
      oneOnOneLastFocus.focus();
    }
  }

  fillTimeSlots();
  if (oneOnOneDate) oneOnOneDate.min = todayISODate();
  if (oneOnOneTimezone) oneOnOneTimezone.value = detectTimezone();

  oneOnOneOpeners.forEach(function (opener) {
    opener.addEventListener("click", function (event) {
      event.preventDefault();
      openOneOnOneDialog();
    });
  });

  if (oneOnOneClose) {
    oneOnOneClose.addEventListener("click", closeOneOnOneDialog);
  }
  if (oneOnOneDone) {
    oneOnOneDone.addEventListener("click", closeOneOnOneDialog);
  }
  if (oneOnOneDialog) {
    oneOnOneDialog.addEventListener("click", function (event) {
      if (event.target === oneOnOneDialog) closeOneOnOneDialog();
    });
    oneOnOneDialog.addEventListener("cancel", function (event) {
      event.preventDefault();
      closeOneOnOneDialog();
    });
  }

  if (oneOnOneForm) {
    oneOnOneForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var payload = readOneOnOneForm();
      if (!validateOneOnOneForm(payload)) {
        var firstInvalid = oneOnOneForm.querySelector("[aria-invalid='true']");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (!ONE_ON_ONE_WEBHOOK_URL) {
        showOneOnOneSuccess(payload, false);
        return;
      }

      setSubmitting(true);
      fetch(ONE_ON_ONE_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      })
        .then(function () {
          showOneOnOneSuccess(payload, true);
        })
        .catch(function () {
          setSubmitting(false);
          if (oneOnOneFormError) {
            oneOnOneFormError.hidden = false;
            oneOnOneFormError.textContent =
              "The request could not be sent automatically. You can still email or WhatsApp the details below.";
          }
          showOneOnOneSuccess(payload, false);
        });
    });
  }

  if (oneOnOneNudgeDismiss) {
    oneOnOneNudgeDismiss.addEventListener("click", function () {
      markOneOnOneDone();
      hideOneOnOneNudge();
    });
  }

  if (!oneOnOneStored()) {
    window.addEventListener("scroll", maybeShowNudgeFromScroll, { passive: true });
    maybeShowNudgeFromScroll();
    oneOnOneNudgeTimer = window.setTimeout(showOneOnOneNudge, 35000);
  }
})();
