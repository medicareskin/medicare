/* =====================================================================
   medicare.js  -  behaviour for the new medicareskin.com pages
   (brand edition: condensing header, WhatsApp button bottom right)
   ---------------------------------------------------------------------
   Load after clinic-config.js, at the end of <body>:
     <script src="/clinic-config.js"></script>
     <script src="/medicare.js" defer></script>
   No libraries. Works without JavaScript too: links, phone numbers,
   the FAQ (<details>) and the form fields all exist in the HTML.

   Parts:  1 time helpers   2 "open now" line   3 hours table
           4 booking form   5 header (logo swap + menu)
           6 WhatsApp button   7 map on demand   8 small helpers
   ===================================================================== */
(function () {
  "use strict";

  var C = window.CLINIC;
  if (!C) { console.warn("clinic-config.js is missing - load it before medicare.js"); return; }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* -------------------------------------------------------------------
     1) TIME HELPERS - always in clinic time (Asia/Kolkata), whatever
        the visitor's phone is set to.
     ------------------------------------------------------------------- */
  var DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var DAY_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function clinicNow(date) {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: C.timeZone, weekday: "short", year: "numeric", month: "2-digit",
      day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false
    }).formatToParts(date || new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    return {
      day: DAY_SHORT.indexOf(o.weekday),
      minutes: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10),
      iso: o.year + "-" + o.month + "-" + o.day
    };
  }

  function toMin(hhmm) { var p = hhmm.split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }

  function fmtTime(min) {                       /* 600 -> "10 am", 1110 -> "6:30 pm" */
    var h = Math.floor(min / 60), m = min % 60;
    var suffix = h >= 12 ? "pm" : "am";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + (m ? ":" + (m < 10 ? "0" : "") + m : "") + " " + suffix;
  }

  /* Add n days to an ISO date (works on the calendar, not the clock) */
  function addDays(iso, n) {
    var d = new Date(iso + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }
  function weekdayOf(iso) { return new Date(iso + "T12:00:00Z").getUTCDay(); }

  function slotsFor(iso) {
    if (C.closedDates && C.closedDates.indexOf(iso) !== -1) return [];
    return (C.hours[weekdayOf(iso)] || []).map(function (s) { return [toMin(s[0]), toMin(s[1])]; });
  }

  /* -------------------------------------------------------------------
     2) "OPEN NOW" LINE  ->  <p class="status" data-clinic-status>
     ------------------------------------------------------------------- */
  function statusText() {
    var now = clinicNow();
    var today = slotsFor(now.iso);
    for (var i = 0; i < today.length; i++) {
      if (now.minutes >= today[i][0] && now.minutes < today[i][1]) {
        return { open: true, text: "Open now, closes at " + fmtTime(today[i][1]) };
      }
    }
    for (var d = 0; d < 14; d++) {
      var iso = addDays(now.iso, d);
      var slots = slotsFor(iso);
      for (var j = 0; j < slots.length; j++) {
        if (d > 0 || slots[j][0] > now.minutes) {
          var when = d === 0 ? "today" : d === 1 ? "tomorrow" : DAY_LONG[weekdayOf(iso)];
          return { open: false, text: "Closed now. Opens " + when + " at " + fmtTime(slots[j][0]) };
        }
      }
    }
    return { open: false, text: "Call us for timings" };
  }

  function renderStatus() {
    var s = statusText();
    $$("[data-clinic-status]").forEach(function (el) {
      el.setAttribute("data-open", s.open ? "true" : "false");
      var t = $(".status__text", el) || el;
      t.textContent = s.text;
    });
  }

  /* -------------------------------------------------------------------
     3) HOURS TABLE  ->  <table class="hours"><tbody data-clinic-hours>
     ------------------------------------------------------------------- */
  function renderHours() {
    var now = clinicNow();
    $$("[data-clinic-hours]").forEach(function (tbody) {
      tbody.innerHTML = "";
      [1, 2, 3, 4, 5, 6, 0].forEach(function (day) {
        var tr = document.createElement("tr");
        var th = document.createElement("th");
        th.scope = "row";
        th.textContent = DAY_LONG[day];
        var td = document.createElement("td");
        var slots = C.hours[day] || [];
        td.textContent = slots.length
          ? slots.map(function (s) { return fmtTime(toMin(s[0])) + " to " + fmtTime(toMin(s[1])); }).join(", ")
          : "Closed";
        if (day === now.day) tr.setAttribute("aria-current", "date");
        tr.appendChild(th); tr.appendChild(td); tbody.appendChild(tr);
      });
    });
  }

  /* -------------------------------------------------------------------
     4) BOOKING FORM  ->  <form data-booking-form>
     ------------------------------------------------------------------- */
  var MOBILE = /^[6-9]\d{9}$/;

  function normalisePhone(v) {
    var d = String(v || "").replace(/\D/g, "");
    if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
    if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
    return d;
  }

  function dayLabel(iso, offset) {
    var d = new Date(iso + "T12:00:00Z");
    var base = DAY_SHORT[d.getUTCDay()] + " " + d.getUTCDate() + " " + MONTH[d.getUTCMonth()];
    return offset === 0 ? "Today, " + base : offset === 1 ? "Tomorrow, " + base : base;
  }

  function fillDays(select) {
    var now = clinicNow();
    var keep = select.value;
    select.length = 1;                              /* keep the "Choose a day" option */
    var added = 0;
    for (var d = 0; d < 21 && added < (C.bookingDaysAhead || 10); d++) {
      var iso = addDays(now.iso, d);
      var windows = windowsFor(iso, d === 0 ? now.minutes + 30 : -1);
      if (!windows.length) continue;
      select.add(new Option(dayLabel(iso, d), iso));
      added++;
    }
    if (keep) select.value = keep;
  }

  /* Booking windows that fall inside the day's hours (and not in the past) */
  function windowsFor(iso, notBefore) {
    var slots = slotsFor(iso);
    return (C.bookingWindows || []).filter(function (w) {
      var from = toMin(w.from), to = toMin(w.to);
      if (to <= notBefore) return false;
      return slots.some(function (s) { return from < s[1] && to > s[0]; });
    });
  }

  function fillTimes(daySelect, timeSelect) {
    var now = clinicNow();
    var iso = daySelect.value;
    var keep = timeSelect.value;
    timeSelect.length = 1;
    if (!iso) { timeSelect.disabled = true; return; }
    timeSelect.disabled = false;
    windowsFor(iso, iso === now.iso ? now.minutes + 30 : -1).forEach(function (w) {
      timeSelect.add(new Option(w.label, w.label));
    });
    if (keep) timeSelect.value = keep;
  }

  function errorFor(field) { return document.getElementById(field.id + "-error"); }

  function clearError(field) {
    field.removeAttribute("aria-invalid");
    var e = errorFor(field);
    if (e) e.remove();
    var ids = (field.getAttribute("aria-describedby") || "").split(/\s+/).filter(function (id) { return id && id !== field.id + "-error"; });
    if (ids.length) field.setAttribute("aria-describedby", ids.join(" ")); else field.removeAttribute("aria-describedby");
  }

  function showError(field, msg) {
    clearError(field);
    var p = document.createElement("p");
    p.className = "field__error";
    p.id = field.id + "-error";
    p.textContent = msg;
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", ((field.getAttribute("aria-describedby") || "") + " " + p.id).trim());
    var holder = field.type === "checkbox" ? field.closest(".check") : field;
    holder.insertAdjacentElement("afterend", p);
  }

  function initBooking(form) {
    var f = function (name) { return form.elements[name]; };
    var day = f("appointment_date"), time = f("appointment_time");
    var done = $("[data-booking-done]", form.parentElement);
    var startedAt = Date.now();

    if (day && time) {
      fillDays(day);
      fillTimes(day, time);
      day.addEventListener("change", function () { fillTimes(day, time); });
    }

    /* Pre-select a concern: from the form (data-default-concern on a
       treatment page), from the address (?concern=Acne%20scars), or from
       a clicked link like <a href="#book" data-concern="Acne scars"> */
    function selectConcern(want) {
      if (!want || !f("concern")) return;
      var opt = Array.prototype.find.call(f("concern").options, function (o) { return o.value === want || o.text === want; });
      if (opt) f("concern").value = opt.value;
    }
    selectConcern(form.getAttribute("data-default-concern"));
    try { selectConcern(new URLSearchParams(location.search).get("concern")); } catch (err) { /* old browser */ }
    document.addEventListener("click", function (e) {
      var link = e.target.closest ? e.target.closest("[data-concern]") : null;
      if (link) selectConcern(link.getAttribute("data-concern"));
    });

    form.addEventListener("input", function (e) { if (e.target.getAttribute("aria-invalid")) clearError(e.target); });
    form.addEventListener("change", function (e) { if (e.target.getAttribute("aria-invalid")) clearError(e.target); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var errors = [];
      var name = f("firstname"), phone = f("phone"), concern = f("concern"), consent = f("consent");
      [name, phone, concern, day, time, consent].forEach(function (x) { if (x) clearError(x); });

      if (name.value.trim().length < 2) errors.push([name, "Please enter your name."]);
      var digits = normalisePhone(phone.value);
      if (!MOBILE.test(digits)) errors.push([phone, "Enter a 10-digit mobile number, for example 98765 43210."]);
      if (!concern.value) errors.push([concern, "Choose what you need help with, or “Not sure, general consultation”."]);
      if (day && !day.value) errors.push([day, "Choose a day."]);
      else if (time && !time.value) errors.push([time, "Choose a time."]);   /* times appear once a day is chosen */
      if (consent && !consent.checked) errors.push([consent, "Please tick this box so we can contact you about the appointment."]);

      if (errors.length) {
        errors.forEach(function (x) { showError(x[0], x[1]); });
        errors[0][0].focus();
        return;
      }

      phone.value = digits;
      var hp = f("b_website");
      if (hp && hp.value) { showDone(form, done, "bot"); return; }   /* honeypot filled: quietly stop */

      var summary = {
        name: name.value.trim(), phone: digits, concern: concern.options[concern.selectedIndex].text,
        day: day ? day.options[day.selectedIndex].text : "", time: time ? time.value : ""
      };

      if (C.bookingEndpoint) {
        var btn = $("[type=submit]", form);
        btn.disabled = true;
        btn.textContent = "Sending…";
        var data = new FormData(form);
        data.append("form_seconds", String(Math.round((Date.now() - startedAt) / 1000)));
        fetch(C.bookingEndpoint, { method: "POST", body: data, headers: { "Accept": "application/json" } })
          .then(function (r) { if (!r.ok) throw new Error(r.status); showDone(form, done, "sent", summary); })
          .catch(function () { showDone(form, done, "failed", summary); })
          .then(function () { btn.disabled = false; btn.textContent = "Request consultation"; });
      } else {
        showDone(form, done, "whatsapp", summary);
      }
    });

    if (done) {
      $$("[data-booking-edit]", done).forEach(function (b) {
        b.addEventListener("click", function () { done.hidden = true; form.hidden = false; f("firstname").focus(); });
      });
    }
  }

  function showDone(form, done, mode, s) {
    if (!done) return;
    var title = $("[data-done-title]", done), text = $("[data-done-text]", done), wa = $("[data-done-whatsapp]", done);
    var msg = "Hello, I would like to book an appointment.\nName: " + (s ? s.name : "") +
      "\nConcern: " + (s ? s.concern : "") + "\nPreferred: " + (s ? s.day + ", " + s.time : "");
    wa.href = "https://wa.me/" + C.whatsappNumber + "?text=" + encodeURIComponent(msg);
    wa.hidden = false;

    if (mode === "sent") {
      title.textContent = "Request received";
      text.textContent = "Thank you, " + s.name + ". We will call " + s.phone + " during clinic hours to confirm a time for " + s.day + ".";
      wa.hidden = true;
    } else if (mode === "whatsapp") {
      title.textContent = "One more tap to send";
      text.textContent = "Send these details to the clinic on WhatsApp and we will reply with a confirmed time. You can also call " + C.phoneDisplay + ".";
    } else if (mode === "failed") {
      title.textContent = "Your request did not go through";
      text.textContent = "Please send it on WhatsApp instead, or call " + C.phoneDisplay + ". Your details are already filled in.";
    } else {
      title.textContent = "Request received";
      text.textContent = "We will be in touch.";
      wa.hidden = true;
    }
    form.hidden = true;
    done.hidden = false;
    title.setAttribute("tabindex", "-1");
    title.focus();
    if (mode !== "bot") {
      document.dispatchEvent(new CustomEvent("clinic:lead", { detail: { form: form.id || "booking", method: mode } }));
    }
  }

  /* -------------------------------------------------------------------
     5) HEADER
     a) Logo swap. The header is position:sticky with a negative top
        (medicare.css), so it slides up to a slim bar by itself. Here we
        only fade the full logo out and the lotus mark in once the logo
        has half scrolled away. Nothing changes size, so nothing jumps.
     ------------------------------------------------------------------- */
  function initHeader() {
    var header = $("[data-header]");
    if (!header) return;
    var ticking = false;
    function update() {
      ticking = false;
      var collapsible = header.offsetHeight - minBar();      /* px the header can slide up   */
      var moved = -header.getBoundingClientRect().top;        /* px it has slid up so far     */
      header.setAttribute("data-condensed", moved > collapsible / 2 ? "true" : "false");
    }
    function minBar() {
      var v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar"));
      return isNaN(v) ? 64 : v;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* b) MENU  ->  <button class="menu-toggle" aria-controls="menu-panel"> */
  function initMenu() {
    var btn = $(".menu-toggle");
    if (!btn) return;
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    function setOpen(open) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      $(".icon-menu", btn).hidden = open;
      $(".icon-close", btn).hidden = !open;
      panel.hidden = !open;
      document.documentElement.toggleAttribute("data-menu-open", open);   /* hides the WhatsApp button under the menu */
      if (open) { var first = $("a", panel); if (first) first.focus(); }
    }
    btn.addEventListener("click", function () { setOpen(btn.getAttribute("aria-expanded") !== "true"); });
    panel.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { setOpen(false); btn.focus(); }
    });
  }

  /* -------------------------------------------------------------------
     6) WHATSAPP BUTTON (bottom right) - hidden while the page's own
        call/WhatsApp links or the booking form are on screen, and while
        the keyboard is open, so it never covers text or a field.
     ------------------------------------------------------------------- */
  function initFab() {
    var fab = $("[data-fab]");
    if (!fab) return;
    var formVisible = false, typing = false, heroLinks = new Set();
    function update() { fab.setAttribute("data-hidden", formVisible || typing || heroLinks.size ? "true" : "false"); }
    if ("IntersectionObserver" in window) {
      /* the page's own Call / WhatsApp links are on screen: no need for the button */
      var heroObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) heroLinks.add(en.target); else heroLinks.delete(en.target); });
        update();
      });
      $$("[data-hide-fab]").forEach(function (el) { heroObserver.observe(el); });
      var book = document.getElementById("book");
      if (book) {
        new IntersectionObserver(function (entries) {
          formVisible = entries[0].isIntersecting; update();
        }, { threshold: 0.12 }).observe(book);
      }
    }
    document.addEventListener("focusin", function (e) {
      if (e.target.matches("input, select, textarea")) { typing = true; update(); }
    });
    document.addEventListener("focusout", function () { typing = false; setTimeout(update, 50); });
    update();
  }

  /* -------------------------------------------------------------------
     7) MAP ON DEMAND - the Google map loads only when asked
        (saves a large download for everyone who doesn't need it)
     ------------------------------------------------------------------- */
  function initMap() {
    $$("[data-load-map]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var box = btn.closest(".map");
        var frame = document.createElement("iframe");
        frame.src = C.map.embedUrl;
        frame.title = "Map showing " + C.name;
        frame.loading = "lazy";
        frame.referrerPolicy = "no-referrer-when-downgrade";
        frame.allowFullscreen = true;
        box.innerHTML = "";
        box.appendChild(frame);
        frame.focus();
      });
    });
  }

  /* -------------------------------------------------------------------
     8) SMALL HELPERS
     ------------------------------------------------------------------- */
  function initWhatsAppLinks() {
    /* <a data-wa="Acne scars"> -> WhatsApp with a ready-made first line */
    $$("a[data-wa]").forEach(function (a) {
      var topic = a.getAttribute("data-wa");
      var text = topic ? "Hello, I have a question about " + topic + "." : "Hello, I would like to book an appointment.";
      a.href = "https://wa.me/" + C.whatsappNumber + "?text=" + encodeURIComponent(text);
      a.rel = "noopener";
    });
  }

  function initYear() {
    var y = String(new Date().getFullYear());
    $$("[data-year]").forEach(function (el) { el.textContent = y; });
  }

  function warnPlaceholders() {
    /* Helps the developer: lists anything still marked REPLACE_ */
    if (document.body.innerHTML.indexOf("REPLACE_") !== -1) {
      console.warn("This page still contains REPLACE_ placeholders. Search the HTML for REPLACE_ before going live.");
    }
  }

  /* -------------------------------------------------------------------
     START
     ------------------------------------------------------------------- */
  renderStatus();
  renderHours();
  setInterval(renderStatus, 60 * 1000);
  $$("form[data-booking-form]").forEach(initBooking);
  initHeader();
  initMenu();
  initFab();
  initMap();
  initWhatsAppLinks();
  initYear();
  warnPlaceholders();
})();
