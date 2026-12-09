/* =====================================================================
   clinic-config.js  -  ONE place for the clinic's facts
   ---------------------------------------------------------------------
   The "Open now" line, the hours table, the booking day/time lists and
   the WhatsApp messages all read from this object. Change a value here
   and every page updates.

   IMPORTANT: the same facts must appear, word for word, on Google
   Business Profile, Practo, Lybrate, Justdial, Sulekha, Drlogy, the
   footer and the schema (see E-Local-SEO/nap-and-hours-master.md).

   Search for "REPLACE" to find values the clinic must confirm.
   ===================================================================== */
window.CLINIC = {
  name: "Medicare Skin & Cosmetic Clinic",
  nameKannada: "ಮೆಡಿಕೇರ್ ಚರ್ಮ ಮತ್ತು ಕಾಸ್ಮೆಟಿಕ್ ಕ್ಲಿನಿಕ್", /* as shown on Google Maps - ask a Kannada speaker to check */

  doctor: {
    name: "Dr. Sujay M",
    qualifications: "MBBS, DDVL",
    registration: "Karnataka Medical Council Reg. No. REPLACE_KMC_REG_NO",
    practisingSince: 2005
  },

  phoneDisplay: "+91\u00A092428\u00A055707",   /* non-breaking spaces: the number never splits across lines */
  phoneLink: "tel:+919242855707",
  whatsappNumber: "919242855707",          /* country code + number, no + or spaces */
  email: "info@medicareskin.com",          /* REPLACE if this mailbox does not exist */

  address: {
    line1: "REPLACE_DOOR_NO, 2nd Main, 2nd Cross, Jyothi Layout",
    line2: "Yelachenahalli, Kanakapura Main Road",
    city: "Bengaluru",
    pin: "560078",
    landmark: "Back gate of Jyothi Kendriya Vidyalaya, about 2 minutes' walk from Yelachenahalli Metro (Green Line)"
  },

  /* Google Maps pin of the verified Business Profile (9 Dec 2026) */
  map: {
    lat: 12.8943407,
    lng: 77.5712319,
    placeUrl: "https://www.google.com/maps?cid=13339308734151430524",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=12.8943407,77.5712319",
    embedUrl: "https://www.google.com/maps?q=12.8943407,77.5712319&z=17&output=embed"
  },

  timeZone: "Asia/Kolkata",

  /* Opening hours. 0 = Sunday ... 6 = Saturday. 24-hour "HH:MM".
     An empty list means closed that day.
     REPLACE: Google Business Profile says Mon-Sat 10:00-18:00, the
     website said 10:00-19:30. Confirm the real hours, then update here,
     on Google Business Profile and on every directory on the same day. */
  hours: {
    0: [],
    1: [["10:00", "18:00"]],
    2: [["10:00", "18:00"]],
    3: [["10:00", "18:00"]],
    4: [["10:00", "18:00"]],
    5: [["10:00", "18:00"]],
    6: [["10:00", "18:00"]]
  },

  /* Days the clinic is closed (YYYY-MM-DD). The booking list skips them. */
  closedDates: ["2026-12-25", "2027-01-01"],

  /* Time windows offered in the booking form. Windows outside a day's
     hours are dropped automatically. */
  bookingWindows: [
    { from: "10:00", to: "13:00", label: "Morning, 10 am to 1 pm" },
    { from: "13:00", to: "16:00", label: "Afternoon, 1 pm to 4 pm" },
    { from: "16:00", to: "18:00", label: "Evening, 4 pm to 6 pm" }
  ],
  bookingDaysAhead: 10,

  /* Where the booking form posts. Leave empty to fall back to WhatsApp.
     Field names match the current formController2.php:
     firstname, phone, concern, appointment_date, appointment_time, b_website */
  bookingEndpoint: "",

  consultationFee: "REPLACE_FEE",          /* e.g. "₹350" - directories show ₹350 */

  links: {
    googleReviews: "https://www.google.com/maps?cid=13339308734151430524",
    instagram: "https://www.instagram.com/medicareskinclinic/",
    practo: "https://www.practo.com/bangalore/clinic/medicare-skin-cosmetic-clinic-jp-nagar-1-phase-1"
  }
};
