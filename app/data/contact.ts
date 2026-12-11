// Company contact details shown on the website (from the Warrantys.co FAQ).

export const contact = {
  company: "Deetya Warranty Private Limited",
  // GST registration (confirmed by Amit). Shown in the footer for customer
  // trust, the way established companies display it.
  gstin: "09AAJCD3178N1Z0",
  // Registered address as given by Amit (2026-10-21).
  address: [
    "C/O Devender Singh, Thekayali Gali, Nayabans",
    "Gautam Buddha Nagar, Noida",
    "Uttar Pradesh 201301, India",
  ],
  // Short form for the footer on every page (2026-12-11: the full line above
  // starts "C/O ..." and reads like a home address to customers). The full
  // registered address stays on the Contact page.
  footerAddress: "Registered office: Noida, Uttar Pradesh 201301, India",
  brand: "Warrantys.co",
  email: "business@warrantys.co",
  phone: "8875192691",
  phoneHref: "tel:+918875192691",
  whatsappHref: "https://wa.me/918875192691",
  // Official brand profiles. Used in the footer and in the Organization
  // JSON-LD "sameAs" so search engines and AI tools link them to this site.
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/Warrantys.co" },
    { label: "Instagram", href: "https://www.instagram.com/warrantys.co_112151/" },
    { label: "YouTube", href: "https://www.youtube.com/@Warrantysco" },
    { label: "Quora", href: "https://www.quora.com/profile/Amit-Verma-7060" },
    { label: "Reddit", href: "https://www.reddit.com/user/WarrantysCo/" },
    // Hidden from the footer until the page has real reviews (an empty
    // Trustpilot page hurts trust); still listed for search engines.
    { label: "Trustpilot", href: "https://www.trustpilot.com/review/warrantys.co", hideInFooter: true },
  ],
};
