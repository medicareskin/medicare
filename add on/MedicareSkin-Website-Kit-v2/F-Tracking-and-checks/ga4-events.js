/* =====================================================================
   ga4-events.js  -  measure the actions that bring patients
   ---------------------------------------------------------------------
   Replaces the inline onclick="return gtag_report_conversion(...)" on
   every link. One listener handles every call, WhatsApp and directions
   tap on the page, including links added later.

   Sends GA4 events:
     click_to_call      tap on any tel: link
     whatsapp_click     tap on any wa.me / api.whatsapp.com link
     get_directions     tap on any Google Maps link
     form_start         first time someone types in a booking form
     generate_lead      booking form finished (fired by medicare.js)
   and the existing Google Ads conversion for call + WhatsApp taps.

   In GA4: Admin > Events > mark click_to_call, whatsapp_click and
   generate_lead as KEY EVENTS.

   Privacy: no names, numbers or health concerns are sent to Google.
   Load after the gtag snippet:  <script src="/js/ga4-events.js" defer></script>
   ===================================================================== */
(function () {
  "use strict";

  /* Existing Google Ads conversion (from the current site). Change if you
     create separate conversions for calls and WhatsApp. */
  var ADS_CONVERSION = "AW-16538695288/gAjTCOqyjrMdEPjsoc49";

  function send(name, params) {
    if (typeof window.gtag === "function") window.gtag("event", name, params || {});
  }

  function adsConversion() {
    if (typeof window.gtag === "function" && ADS_CONVERSION) {
      window.gtag("event", "conversion", { send_to: ADS_CONVERSION, value: 1.0, currency: "INR" });
    }
  }

  /* Where on the page the tap happened: nearest section id, or
     "whatsapp_button" / "menu" / "header" / "footer" / "action_bar" */
  function whereIs(el) {
    if (el.closest(".wa-fab")) return "whatsapp_button";            /* brand edition: bottom-right button */
    if (el.closest(".menu-panel")) return "menu";
    if (el.closest(".action-bar, .medicare-mobile-bar")) return "action_bar";
    if (el.closest(".site-header, body > header")) return "header";   /* not every <header>: sections have them too */
    if (el.closest(".site-footer, body > footer")) return "footer";
    var section = el.closest("section[id]");
    return section ? section.id : "page";
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var place = whereIs(a);

    if (href.indexOf("tel:") === 0) {
      send("click_to_call", { link_location: place });
      adsConversion();
    } else if (/wa\.me\/|api\.whatsapp\.com/.test(href)) {
      send("whatsapp_click", { link_location: place });
      adsConversion();
    } else if (/google\.[a-z.]+\/maps|maps\.google\.|maps\.app\.goo\.gl/.test(href)) {
      send("get_directions", { link_location: place });
    }
  }, true);

  /* form_start: once per form per page view */
  var started = {};
  document.addEventListener("input", function (e) {
    var form = e.target.form;
    if (!form) return;
    var id = form.id || "form";
    if (started[id]) return;
    started[id] = true;
    send("form_start", { form_id: id });
  }, true);

  /* generate_lead: medicare.js fires "clinic:lead" after a successful request */
  document.addEventListener("clinic:lead", function (e) {
    var d = e.detail || {};
    send("generate_lead", { form_id: d.form || "booking", method: d.method || "unknown", currency: "INR", value: 1 });
  });
})();
