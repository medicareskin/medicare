# A2. Changes to /assets/js/main.js (v=9)

## 1. Delete the automatic pop-up (5 seconds after load)

Find and delete this block:

```js
// Auto-Popup: Open after exactly 5 seconds
setTimeout(() => {
  if (!modalOpened && !sessionStorage.getItem('medicare_popup_seen')) {
    window.openBookingModal();
  }
}, 5000);
```

Why: it covers the page on phones 5 seconds after landing (Google treats this as an intrusive interstitial), and while testing it also triggered the phone's zoom-in on the 14 px name field. People who want to book already have the header button, the bottom bar and the hero form.

## 2. Replace the alert() pop-ups with inline messages

Today:
```js
if (!phone || phone.length < 8) { e.preventDefault(); alert('Please enter a valid phone number'); ... }
```
`phone.length < 8` accepts "12345678". Use a real check and show the message under the field:

```js
var MOBILE = /^[6-9]\d{9}$/;               // Indian mobile, 10 digits
function normalisePhone(v) {
  var d = String(v || "").replace(/\D/g, "");
  if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);   // +91 98765 43210
  if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);    // 098765 43210
  return d;
}
function showError(field, msg) {
  var id = field.id + "-error", p = document.getElementById(id);
  if (!p) { p = document.createElement("p"); p.id = id; p.className = "mq-error"; field.insertAdjacentElement("afterend", p); }
  p.textContent = msg;
  field.setAttribute("aria-invalid", "true");
  field.setAttribute("aria-describedby", id);
}

// inside each submit handler, instead of alert():
var digits = normalisePhone(phone);
if (!MOBILE.test(digits)) {
  e.preventDefault();
  showError(document.getElementById("modalPhone"), "Enter a 10-digit mobile number, for example 98765 43210.");
  document.getElementById("modalPhone").focus();
  return;
}
document.getElementById("modalPhone").value = digits;
```
Do the same for the name (`"Please enter your name."`) and the concern (`"Choose your concern, or pick General Doctor Consultation."`). A4-patch.js already does all of this from the outside until main.js is changed. The server (`formController2.php`) must run the same checks.

## 3. One source for opening hours

Today the "Open today" badge uses hard-coded numbers:
```js
const isOpen = (day !== 0 && decimalHour >= 10.0 && decimalHour < 19.5);
```
while Google says the clinic closes at 6 pm. Put the hours in one object and use it for the badge, the time-slot lists and the footer:

```js
var HOURS = {            // 0 = Sunday. Empty = closed. CONFIRM, then match Google Business Profile.
  0: [], 1: [["10:00","18:00"]], 2: [["10:00","18:00"]], 3: [["10:00","18:00"]],
  4: [["10:00","18:00"]], 5: [["10:00","18:00"]], 6: [["10:00","18:00"]]
};
```
The new site already does this in `C-New-pages-and-components/clinic-config.js` + `medicare.js` (status line, hours table and booking slots all read from it).

## 4. Carousels: respect "reduce motion" and stop when touched

Before `startAutoPlay();` (treatments) and before the reviews `setInterval(...)`:
```js
var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) startAutoPlay();
viewport.addEventListener("touchstart", stopAutoPlay, { passive: true });
viewport.addEventListener("focusin", stopAutoPlay);
```
On phones, A3-patch.css turns the treatments carousel into a list, which is the better fix: people can see all 11 treatments instead of one at a time.

## 5. Conversion tracking

Remove every inline `onclick="return gtag_report_conversion(this.href);"` from index.html and the `gtag_report_conversion` function, and load `F-Tracking-and-checks/ga4-events.js` after the Google tag. It sends the same Google Ads conversion for WhatsApp and call taps, plus GA4 events (`click_to_call`, `whatsapp_click`, `get_directions`, `form_start`, `generate_lead`).
