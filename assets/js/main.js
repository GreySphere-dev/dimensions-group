/* Dimensions Group — site behaviour (vanilla JS, no dependencies) */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  /* ---------- Header: scrolled state + mobile nav ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var onScroll = function () {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle) {
    var setOpen = function (open) {
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", function () {
      setOpen(!document.body.classList.contains("nav-open"));
    });
    document.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1000) setOpen(false);
    });
  }

  /* The 404 page can sit at any address, so its base is the site root: keep "Skip to content" on the page */
  if (document.querySelector("base")) {
    var skip = document.querySelector(".skip-link");
    if (skip) skip.href = location.pathname + location.search + "#main";
  }

  /* ---------- Smooth scrolling for clicks within a page; links from other pages arrive at once ---------- */
  window.addEventListener("load", function () {
    setTimeout(function () { document.documentElement.classList.add("smooth"); }, 300);
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Ventures filter ---------- */
  var chips = document.querySelectorAll(".chip[data-filter]");
  var groups = document.querySelectorAll(".venture-group");
  if (chips.length && groups.length) {
    var applyFilter = function (key, updateUrl) {
      var valid = key === "all" || document.querySelector('.venture-group[data-vertical="' + key + '"]');
      if (!valid) key = "all";
      chips.forEach(function (c) {
        c.setAttribute("aria-pressed", c.dataset.filter === key ? "true" : "false");
      });
      groups.forEach(function (g) {
        g.hidden = !(key === "all" || g.dataset.vertical === key);
      });
      // Keep the active chip visible in the horizontally scrolling bar (mobile)
      var active = document.querySelector('.chip[aria-pressed="true"]');
      var bar = active && active.parentElement;
      if (bar && bar.scrollWidth > bar.clientWidth) {
        bar.scrollLeft = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2;
      }
      if (updateUrl && history.replaceState) {
        var url = new URL(window.location.href);
        if (key === "all") url.searchParams.delete("vertical");
        else url.searchParams.set("vertical", key);
        url.hash = "";
        history.replaceState(null, "", url.toString());
      }
    };
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        applyFilter(c.dataset.filter, true);
        var list = document.getElementById("venture-list");
        if (list && list.getBoundingClientRect().top < 0) {
          list.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
    var params = new URLSearchParams(window.location.search);
    var initial = params.get("vertical") || "all";
    // A deep link to a single venture (#slug) always shows everything
    if (window.location.hash) initial = "all";
    applyFilter(initial, false);
  }

  /* ---------- Venture detail dialog (Ventures page) ---------- */
  var dlg = document.getElementById("vdialog");
  if (dlg && typeof dlg.showModal === "function") {
    var lastTrigger = null;
    var openVenture = function (article, updateUrl) {
      if (!article || !article.classList.contains("venture")) return;
      dlg.setAttribute("style", article.getAttribute("style") || "");
      dlg.querySelector(".dhead img").src = article.querySelector(".cover img").getAttribute("src");
      dlg.querySelector("#vd-title").textContent = article.dataset.name || "";
      dlg.querySelector("#vd-vertical").textContent = article.dataset.verticalName || "";
      dlg.querySelector(".dbody").innerHTML = article.querySelector(".vmore").innerHTML;
      dlg.querySelector(".dbody").scrollTop = 0;
      if (!dlg.open) dlg.showModal();
      document.body.classList.add("dialog-open");
      if (updateUrl && history.replaceState) history.replaceState(null, "", "#" + article.id);
    };
    var closeVenture = function () { if (dlg.open) dlg.close(); };

    document.querySelectorAll(".venture [data-open]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        lastTrigger = a;
        openVenture(a.closest(".venture"), true);
      });
    });
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target.closest("[data-close]")) closeVenture();
    });
    dlg.addEventListener("close", function () {
      document.body.classList.remove("dialog-open");
      if (history.replaceState && window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    });
    var fromHash = function () {
      var id = decodeURIComponent(window.location.hash.slice(1));
      var target = id && document.getElementById(id);
      if (target && target.classList.contains("venture")) {
        target.scrollIntoView({ block: "center" });
        lastTrigger = target.querySelector("[data-open]");
        openVenture(target, false);
      }
    };
    if (window.location.hash.length > 1) window.addEventListener("load", fromHash);
    window.addEventListener("hashchange", fromHash);
  }

  /* ---------- Forms ---------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^[+()\-\s\d]{7,20}$/;

  var setFieldError = function (field, message) {
    if (!field) return;
    field.classList.toggle("invalid", !!message);
    var err = field.querySelector(".err");
    if (err && message) err.textContent = message;
    // Tell screen readers which field is wrong and why
    field.querySelectorAll("input, select, textarea").forEach(function (input, i) {
      if (message) {
        input.setAttribute("aria-invalid", "true");
        if (err && i === 0) {
          if (!err.id) err.id = "err-" + (input.id || input.name);
          input.setAttribute("aria-describedby", err.id);
        }
      } else {
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
      }
    });
  };

  var validate = function (form) {
    var firstBad = null;
    form.querySelectorAll(".field").forEach(function (field) {
      if (field.hidden) return setFieldError(field, ""); // belongs to another topic
      var msg = "";
      var input = field.querySelector("input:not([type=checkbox]), select, textarea");
      var group = field.querySelectorAll("input[type=checkbox]");
      if (field.dataset.required === "checkbox-group") {
        var any = Array.prototype.some.call(group, function (cb) { return cb.checked; });
        if (!any) msg = field.dataset.message || "Please choose at least one option.";
      } else if (input) {
        var v = (input.value || "").trim();
        if (input.required && !v) msg = field.dataset.message || "This field is required.";
        else if (v && input.type === "email" && !EMAIL_RE.test(v)) msg = "Please enter a valid email address.";
        else if (v && input.type === "tel" && !PHONE_RE.test(v)) msg = "Please enter a valid phone number.";
        else if (v && input.type === "url" && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}/i.test(v) && !/^@/.test(v)) msg = "Please enter a valid link or handle.";
      }
      setFieldError(field, msg);
      if (msg && !firstBad) firstBad = field;
    });
    var consent = form.querySelector('input[name="consent"]');
    var consentWrap = consent && consent.closest(".field");
    if (consent && !consent.checked) {
      setFieldError(consentWrap, "Please confirm your consent so we can respond.");
      if (!firstBad) firstBad = consentWrap;
    } else if (consentWrap) {
      setFieldError(consentWrap, "");
    }
    return firstBad;
  };

  var serialize = function (form) {
    var data = new FormData(form);
    var out = {};
    data.forEach(function (value, key) {
      value = typeof value === "string" ? value.trim() : value;
      if (out[key]) out[key] = out[key] + ", " + value;
      else out[key] = value;
    });
    out.consent = out.consent ? "Yes" : "No";
    out.pageUrl = window.location.href.split("#")[0];
    out.submittedAt = new Date().toISOString();
    return out;
  };

  var showStatus = function (form, type, message, addEmail) {
    var box = form.querySelector(".form-status");
    if (!box) return;
    box.className = "form-status show " + type;
    box.textContent = message;
    if (addEmail) {
      var mail = document.createElement("a");
      mail.href = "mailto:info@thedimensionsgroup.com";
      mail.textContent = "info@thedimensionsgroup.com";
      box.appendChild(mail);
      box.appendChild(document.createTextNode("."));
    }
    box.setAttribute("tabindex", "-1");
    box.focus({ preventScroll: true });
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  document.querySelectorAll("form[data-dg-form]").forEach(function (form) {
    // Live re-validation once a field has been flagged
    form.addEventListener("input", function (e) {
      var field = e.target.closest(".field");
      if (field && field.classList.contains("invalid")) validate(form);
    });
    form.addEventListener("change", function (e) {
      var field = e.target.closest(".field");
      if (field && field.classList.contains("invalid")) validate(form);
      updatePickerCount(form);
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = validate(form);
      if (bad) {
        var focusable = bad.querySelector("input, select, textarea");
        bad.scrollIntoView({ behavior: "smooth", block: "center" });
        if (focusable) setTimeout(function () { focusable.focus({ preventScroll: true }); }, 350);
        return;
      }
      var payload = serialize(form);
      if (payload.website_hp) return; // honeypot: silently drop bots

      var endpoint = (window.DG_CONFIG && window.DG_CONFIG.FORM_ENDPOINT || "").trim();
      if (!endpoint) {
        showStatus(form, "err", "This form cannot send messages at the moment, so nothing was sent. Please write to us at ", true);
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      var label = btn ? btn.innerHTML : "";
      if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }

      // Sent as form-encoded text (a "simple" request) so Apps Script needs no CORS preflight.
      fetch(endpoint, {
        method: "POST",
        body: new URLSearchParams(payload),
        redirect: "follow"
      })
        .then(function (res) { return res.json().catch(function () { return { ok: res.ok }; }); })
        .then(function (json) {
          if (json && json.ok) {
            var topic = currentTopic();
            form.reset();
            setTopic(form, topic);
            updatePickerCount(form);
            showStatus(form, "ok", (currentTopic() === "collaboration" && form.dataset.successCollaboration) || form.dataset.success || "Thank you. Your message has been received, and a confirmation is on its way to your inbox.");
          } else {
            throw new Error((json && json.error) || "Submission failed");
          }
        })
        .catch(function () {
          showStatus(form, "err", "Sorry, something went wrong while sending. Please try again, or write to us at ", true);
        })
        .then(function () {
          if (btn) { btn.disabled = false; btn.innerHTML = label; }
        });
    });

    // The four topic cards sit above the form and decide which fields it shows
    document.querySelectorAll('input[name="enquiryType"]').forEach(function (radio) {
      radio.addEventListener("change", function () { setTopic(form, currentTopic()); });
    });
    prefill(form);
    updatePickerCount(form);
  });

  // "Enquire about this" links choose Collaboration and the matching area
  document.querySelectorAll("[data-area]").forEach(function (a) {
    a.addEventListener("click", function () {
      var form = document.getElementById("enquiry");
      setTopic(form, "collaboration");
      form.elements.collabArea.value = a.getAttribute("data-area");
    });
  });

  function currentTopic() {
    var on = document.querySelector('input[name="enquiryType"]:checked');
    return on ? on.getAttribute("data-topic") : "general";
  }

  // data-for="a b": shown for those topics. data-not="a": hidden for them. Hidden fields are switched off, so they are never sent.
  function setTopic(form, topic) {
    var radio = document.querySelector('input[data-topic="' + topic + '"]');
    if (!radio) return;
    radio.checked = true;
    var area = form.closest("section");
    area.querySelectorAll("[data-for], [data-not]").forEach(function (el) {
      var list = (el.getAttribute("data-for") || el.getAttribute("data-not")).split(" ");
      el.hidden = (list.indexOf(topic) > -1) !== el.hasAttribute("data-for");
      el.querySelectorAll("input, select, textarea").forEach(function (input) { input.disabled = el.hidden; });
    });
    form.querySelectorAll("[data-required-for]").forEach(function (input) {
      input.required = input.getAttribute("data-required-for") === topic;
    });
    form.querySelectorAll(".field.invalid").forEach(function (field) { setFieldError(field, ""); });
  }

  function updatePickerCount(form) {
    var counter = form.querySelector(".picker-count");
    if (!counter) return;
    var n = form.querySelectorAll('.picker input[type=checkbox]:checked').length;
    counter.textContent = n ? n + " selected" : "None selected";
  }

  // ?topic=general|venture|collaboration|media opens the form on that topic.
  // ?venture=slug chooses that venture (links from the Ventures page).
  function prefill(form) {
    var params = new URLSearchParams(window.location.search);
    var slug = params.get("venture");
    var topic = params.get("topic") || (slug ? "venture" : "");
    // After "back" or a reload the browser may restore an earlier choice: show the fields that match it
    setTopic(form, document.querySelector('input[data-topic="' + topic + '"]') ? topic : currentTopic());
    if (!slug) return;
    var box = form.querySelector('.picker input[data-slug="' + slug + '"]');
    var option = form.querySelector('select[name="venture"] option[data-slug="' + slug + '"]');
    if (box) box.checked = true;
    if (option) option.selected = true;
  }
})();
