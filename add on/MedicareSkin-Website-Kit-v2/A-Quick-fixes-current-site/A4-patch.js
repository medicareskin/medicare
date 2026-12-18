/* =====================================================================
   medicareskin.in  |  QUICK-FIX PATCH (JavaScript)          Kit file A4
   ---------------------------------------------------------------------
   HOW TO USE
   1. Upload as /assets/js/patch.js
   2. Load it right AFTER main.js, at the end of <body>:
        <script src="/assets/js/main.js?v=9"></script>
        <script src="/assets/js/patch.js?v=1" defer></script>   <-- new
   3. Needs patch.css (A3) for the label/error styles.

   What it does (no markup changes needed):
   1) stops the booking pop-up that opens by itself after 5 seconds
   2) gives icon-only buttons a spoken name
   3) tells screen readers whether each FAQ answer is open or closed
   4) adds form labels for screen readers + autofill hints
   5) replaces alert() pop-ups with inline error messages and checks
      for a real 10-digit Indian mobile number
   6) stops the carousels from moving under a finger, and for people
      who turned on "reduce motion"

   Every change here is also described as a permanent fix in A1/A2.
   ===================================================================== */
(function () {
  "use strict";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* -------------------------------------------------------------------
     1) No auto pop-up. main.js opens the modal after 5 s unless this
        session flag is set. Permanent fix: delete that setTimeout (A2 §1).
     ------------------------------------------------------------------- */
  try { sessionStorage.setItem("medicare_popup_seen", "true"); } catch (err) { /* private mode */ }

  /* -------------------------------------------------------------------
     2) Spoken names for icon-only controls
     ------------------------------------------------------------------- */
  var drawerClose = document.getElementById("mobileDrawerClose");
  if (drawerClose) {
    drawerClose.setAttribute("aria-label", "Close menu");
    drawerClose.setAttribute("type", "button");
  }

  $$(".medicare-service-card__btn-wa").forEach(function (link) {
    var card = link.closest(".medicare-service-card, .medicare-service-card-item");
    var title = card ? $("h3", card) : null;
    var name = title ? title.textContent.trim() : "this treatment";
    link.setAttribute("aria-label", "Ask about " + name + " on WhatsApp");
    link.setAttribute("rel", "noopener");
  });

  /* Links with href="javascript:void(0)" behave like buttons.
     Tell assistive tech, and let the Space key work like on a button. */
  $$('a[href^="javascript:"]').forEach(function (link) {
    link.setAttribute("role", "button");
    link.addEventListener("keydown", function (e) {
      if (e.key === " ") { e.preventDefault(); link.click(); }
    });
  });

  /* -------------------------------------------------------------------
     3) FAQ accordion state for screen readers
     ------------------------------------------------------------------- */
  $$(".fauna-faq-item").forEach(function (item, i) {
    var btn = $(".fauna-faq-item__trigger", item);
    var panel = $(".fauna-faq-item__content", item);
    if (!btn || !panel) return;
    if (!panel.id) panel.id = "faq-answer-" + (i + 1);
    btn.setAttribute("type", "button");
    btn.setAttribute("aria-controls", panel.id);
    function sync() {
      btn.setAttribute("aria-expanded", item.classList.contains("fauna-faq-item--active") ? "true" : "false");
    }
    sync();
    new MutationObserver(sync).observe(item, { attributes: true, attributeFilter: ["class"] });
  });

  /* -------------------------------------------------------------------
     4) Labels + autofill hints for the two booking forms
     ------------------------------------------------------------------- */
  var FIELDS = {
    triageName:     { label: "Your name",                   autocomplete: "name" },
    triagePhone:    { label: "Mobile number (WhatsApp)",    autocomplete: "tel", inputmode: "tel" },
    triageConcern:  { label: "Your main concern" },
    modalFirstname: { label: "First name",                  autocomplete: "given-name" },
    modalLastname:  { label: "Last name (optional)",        autocomplete: "family-name" },
    modalPhone:     { label: "Mobile number (WhatsApp)",    autocomplete: "tel", inputmode: "tel" },
    modalConcern:   { label: "Concern or treatment" },
    modalDate:      { label: "Preferred date" },
    modalTime:      { label: "Preferred time" }
  };

  Object.keys(FIELDS).forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    var cfg = FIELDS[id];
    if (cfg.autocomplete) el.setAttribute("autocomplete", cfg.autocomplete);
    if (cfg.inputmode) el.setAttribute("inputmode", cfg.inputmode);
    if (!document.querySelector('label[for="' + id + '"]')) {
      var label = document.createElement("label");
      label.htmlFor = id;
      label.className = "mq-sr-only";
      label.textContent = cfg.label;
      el.parentNode.insertBefore(label, el);
    }
  });

  /* No past dates in the date picker (clinic time zone) */
  var dateInput = document.getElementById("modalDate");
  if (dateInput) {
    var parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date());                       /* "2026-12-09" */
    dateInput.min = parts;
  }

  /* -------------------------------------------------------------------
     5) Inline validation (runs before main.js, so its alert() never fires)
     ------------------------------------------------------------------- */
  var FORMS = "#heroTriageForm, #modalAppointmentForm";
  var MOBILE = /^[6-9]\d{9}$/;

  $$(FORMS).forEach(function (form) {
    form.noValidate = true; /* we show our own messages instead of browser bubbles */
  });

  function normalisePhone(value) {
    var d = String(value || "").replace(/\D/g, "");
    if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);   /* +91 98765 43210 */
    if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);    /* 098765 43210   */
    return d;
  }

  function clearError(field) {
    if (!field) return;
    field.removeAttribute("aria-invalid");
    var old = document.getElementById(field.id + "-error");
    if (old) old.parentNode.removeChild(old);
    var described = (field.getAttribute("aria-describedby") || "").replace(field.id + "-error", "").trim();
    if (described) field.setAttribute("aria-describedby", described); else field.removeAttribute("aria-describedby");
  }

  function showError(field, message) {
    clearError(field);
    var p = document.createElement("p");
    p.id = field.id + "-error";
    p.className = "mq-error";
    p.textContent = message;
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", ((field.getAttribute("aria-describedby") || "") + " " + p.id).trim());
    /* place the message after the field (or after its wrapper with the chevron) */
    var anchor = field.parentElement && /select-wrap/.test(field.parentElement.className) ? field.parentElement : field;
    anchor.insertAdjacentElement("afterend", p);
  }

  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form || !form.matches || !form.matches(FORMS)) return;

    var name = $('[name="firstname"]', form);
    var phone = $('[name="phone"]', form);
    var concern = $('[name="concern"]', form);
    var date = $('[name="appointment_date"]', form);
    var errors = [];

    [name, phone, concern, date].forEach(clearError);

    if (name && name.value.trim().length < 2) errors.push([name, "Please enter your name."]);

    if (phone) {
      var digits = normalisePhone(phone.value);
      if (!MOBILE.test(digits)) errors.push([phone, "Enter a 10-digit mobile number, for example 98765 43210."]);
      else phone.value = digits;
    }

    if (concern && !concern.value) errors.push([concern, "Choose your concern. Not sure? Pick “General Doctor Consultation”."]);

    if (date && date.hasAttribute("required") && !date.value) errors.push([date, "Choose a date for your visit."]);

    if (errors.length) {
      e.preventDefault();
      e.stopImmediatePropagation();
      errors.forEach(function (pair) { showError(pair[0], pair[1]); });
      errors[0][0].focus();
    }
  }, true);

  /* Clear a field's error as soon as the person fixes it */
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (t && t.getAttribute && t.getAttribute("aria-invalid") === "true") clearError(t);
  }, true);
  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t && t.getAttribute && t.getAttribute("aria-invalid") === "true") clearError(t);
  }, true);

  /* -------------------------------------------------------------------
     6) Carousels: stop auto-advance when touched/focused, and never
        auto-advance for people who asked for reduced motion.
        main.js already stops autoplay on "mouseenter", so we reuse it.
     ------------------------------------------------------------------- */
  var autoplayAreas = [
    document.getElementById("treatmentsSliderViewport"),
    (document.getElementById("reviewsCarouselTrack") || {}).parentElement
  ].filter(Boolean);

  function stopAutoplay(area) { area.dispatchEvent(new Event("mouseenter")); }

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  autoplayAreas.forEach(function (area) {
    if (reduceMotion) stopAutoplay(area);
    ["touchstart", "focusin"].forEach(function (type) {
      area.addEventListener(type, function () { stopAutoplay(area); }, { passive: true });
    });
  });
})();
