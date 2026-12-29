/**
 * =========================================================================
 * Editable Business Configuration — Update all details in one place!
 * =========================================================================
 * Any change you make here automatically updates the header logo, hero/SEO
 * text, contact links, WhatsApp booking URL, Instagram link, pricing cards,
 * and LocalBusiness structured data (JSON-LD).
 */

window.SITE_CONFIG = {
  // Brand & Artist Identity (placeholders — replace with your real details)
  brandName: "Meher Henna Artistry",
  brandMonogram: "MH",
  artistName: "Ananya Sharma", // [Mehendi Artist Name]
  artistRole: "Founder & Lead Bridal Mehendi Artist",
  tagline: "Bespoke Bridal & Celebration Henna",

  // Location & SEO Target City (replace with your primary city)
  city: "Jaipur", // [City]
  state: "Rajasthan",
  country: "India",
  addressLocality: "C-Scheme, Jaipur",
  postalCode: "302001",
  serviceAreas: [
    "Jaipur",
    "Udaipur",
    "Jodhpur",
    "Ajmer",
    "Delhi NCR",
    "Destination Weddings Across India"
  ],

  // Experience & Studio Highlights (editable placeholders)
  yearsExperience: "8+",
  bridesAdorned: "450+",
  hennaFormula: "100% Organic Sojat Henna",

  // Contact Information (replace with your real business details)
  phoneDisplay: "+91 98765 43210",
  phoneRaw: "+919876543210",
  whatsappNumber: "919876543210", // Country code + number, digits only
  email: "bookings@meherhenna.example",
  instagramHandle: "@meherhenna.artistry",
  instagramUrl: "https://instagram.com/meherhenna.artistry",
  siteUrl: "https://tomarayushi667-dot.github.io/mehendi-artist-landing-page/",
  workingHours: "Mon – Sun · 9:00 AM – 8:30 PM (By Appointment)",

  // Optional Form Submission Endpoint (e.g., Formspree, Web3Forms, or your API)
  // Leave as empty string "" until configured. When empty, the form validates
  // inputs and shows a clear preview confirmation with a one-click WhatsApp handoff.
  formEndpoint: "",

  // Editable Package Prices
  // Leave as null (or "") to display "Get a Custom Quote" instead of a fixed price.
  // Example: "Starting from ₹15,000"
  packagePrices: {
    bridal: null,
    engagement: null,
    arabic: null,
    party: null
  },

  // Default WhatsApp Message Greeting
  whatsappGreeting:
    "Hello! I found your website and would love to enquire about a mehendi appointment."
};
