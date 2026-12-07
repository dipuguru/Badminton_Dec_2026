// =========================================
// HEER POWER RALLY - TOURNAMENT CONFIG
// =========================================

// Update the venue in this one place. The Google Maps URL
// is generated automatically from this address.
const tournamentVenue =
  "Triple A Arena, Moze Nagar, DY Patil University Road, behind Chandraprabha Petroleum, Lohegaon, Pune, Maharashtra 411047";

export const tournamentConfig = {
  name: "HEER POWER RALLY",
  dates: "Sunday, 13th December 2026",

  whatsappNumber: "918208762130",
  whatsappDisplay: "8208762130",
  googlePayNumber: "8208762130",

  googleAppsScriptUrl:
    "https://script.google.com/macros/s/AKfycbx0qwgSJxa8e9ZYEP-qirUzpvXopzXkTtH2so9Mh5-qHLvLKNH_f5m-mYLppQGgeUWg0A/exec",

  upiId: "dipu.gaikwad@oksbi",
  qrImage: "images/payment-qr.webp",

  fees: {
    singles: 550,
    doubles: 750
  },

  venue: tournamentVenue,
  venueMapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(tournamentVenue),

  eventTimings: "10:00 AM to 6:00 PM",

  organizerName: "Gurucharan Singh",
  organizerMobile: "8237225640",
  contactName: "Dipali",
  contactMobile: "8208762130",

  registrationNote:
    "Entry is confirmed only after the organiser verifies the payment."
};

// Kept for compatibility with any other component importing categories.
// The registration form's event choices are maintained in App.vue.
export const categories = [
  "U9 Boys", "U9 Girls", "U11 Boys", "U11 Girls",
  "U13 Boys", "U13 Girls", "U15 Boys", "U15 Girls",
  "U17 Boys", "U17 Girls", "U19 Boys", "U19 Girls",
  "Open Men", "Open Women", "30+ Age (Men)", "40+ Age (Men)",
  "30+ Age (Women)", "40+ Age (Women)"
];
