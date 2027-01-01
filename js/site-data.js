/* ==========================================================
   SITE CONTENT — EDIT THIS FILE TO UPDATE YOUR WEBSITE
   ----------------------------------------------------------
   1. Contact details, social links and highlights are below.
   2. Portfolio: put each project image in  assets/portfolio/
      then add an entry to the "portfolio" list.
   3. Leave a value as "" (empty) to hide it from the website.
   Tip: open admin.html in your browser for a form that writes
   this file for you.
   ========================================================== */
window.SITE_DATA = {
  contact: {
    email: "ernestkambadya4@gmail.com",
    phone: "+265 888 589 809",
    whatsapp: "+265997348224",                       // digits only, e.g. 265888000000 (shows a WhatsApp button)
    address: "Lilongwe, Malawi",
    hours: "Mon – Fri, 8:00 – 17:00"
  },

  // Full links, e.g. "https://facebook.com/yourpage". Empty = icon hidden.
  social: { facebook: "https://www.facebook.com/share/1H1iCUYfQr/", linkedin: "https://www.linkedin.com/in/ernest-kambadya-37339b405?utm_source=share_via&utm_content=profile&utm_medium=member_android", instagram: "https://www.instagram.com/comern26?bqrl=MXRkMG43YmJlejVoeQ==", x: "" },

  // Three short highlights shown under the hero.
  stats: [
    { value: "Custom", label: "Designs made for you" },
    { value: "Mobile", label: "Friendly on every phone" },
    { value: "Local", label: "Support when you need it" }
  ],

  // Your work. "sample": true shows a small "Sample" tag — remove it for real projects.
  portfolio: [
    { title: "Schofield School Management System", category: "Web Apps", description: "Student records, marks, report cards, fees and timetables for schools in Malawi.", image: "assets/portfolio/schofield.jpg", link: "https://schofied.site.je" },
    { title: "Lilongwe Maids and Cleaning Services", category: "Websites", description: "A mobile-friendly website for home and office cleaning, with quote and WhatsApp buttons.", image: "assets/portfolio/lilongwe-maids.jpg", link: "https://lilongwe-maids-and-cleaning-service.vercel.app/" },
   { title: "TimeFlow", category: "Mobile Apps", description: "An Android app you can download and install on your phone.", image: "assets/portfolio/timeflow-icon.png", link: "timeflow/" },
     { title: "Sample Project 2", category: "Online Shops", description: "Add a short description of what you built.", image: "assets/portfolio/sample-2.svg", link: "", sample: true },
    { title: "Sample Project 3", category: "Websites", description: "Upload a screenshot into assets/portfolio/.", image: "assets/portfolio/sample-3.svg", link: "", sample: true }
  ],

  // Add REAL client feedback only. Empty list = section is hidden.
  // Example: { quote: "Great work, delivered on time.", name: "Client Name", role: "Business Name" }
  testimonials: []
};
