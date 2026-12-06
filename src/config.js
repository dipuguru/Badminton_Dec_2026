// Tournament details. Update fees, venue and Google Apps Script URL before launch.
export const tournamentConfig = {
  name: "HEER & AYUSHMAN",
  dates: "19 & 20 December 2026",
  whatsappNumber: "918208762130",
  whatsappDisplay: "8208762130",
  googlePayNumber: "8208762130",
  googleAppsScriptUrl: "https://script.google.com/macros/s/AKfycbx0qwgSJxa8e9ZYEP-qirUzpvXopzXkTtH2so9Mh5-qHLvLKNH_f5m-mYLppQGgeUWg0A/exec",
  upiId: "dipu.gaikwad@oksbi",
  qrImage: "images/payment-qr.webp",
  fees: { singles: 700, doubles: 1000 },
  venue: "In front of Golden Winds Society, near DY Patil College, Lohegaon, Pune, Maharashtra 411047",
  venueMapUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("In front of Golden Winds Society, near DY Patil College, Lohegaon, Pune, Maharashtra 411047"),
  eventTimings: "9:00 AM to 5:00 PM",
  organizerName: "Gurucharan Singh",
  organizerMobile: "8237225640",
  contactName: "Dipali",
  contactMobile: "8208762130",
  registrationNote: "Entry is confirmed only after the organiser verifies the payment."
};

export const categories = [
  "U9 Boys", "U9 Girls", "U11 Boys", "U11 Girls",
  "U13 Boys", "U13 Girls", "U15 Boys", "U15 Girls",
  "U17 Boys", "U17 Girls", "U19 Boys", "U19 Girls",
  "Open Men", "Open Women", "30+ Age (Men)", "40+ Age (Men)", "30+ Age (Women)", "40+ Age (Women)"
];
