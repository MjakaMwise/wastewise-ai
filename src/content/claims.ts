/**
 * Statements about the company that nobody has confirmed yet.
 *
 * Ask the company. When a statement is true, correct it where needed and set
 * `confirmed: true`. It then appears on the website. Until then visitors do not see it,
 * and the page says something that is certain, or closes the gap.
 */
export const claims = {
  /** Numbers on Home and About. */
  stats: {
    years: { confirmed: false, value: "15+" },
    clients: { confirmed: false, value: "500+" },
    recycled: { confirmed: false, value: "1000+" },
    programs: { confirmed: false, value: "50+" },
  },

  /** "Hundreds of" clients in Our Story, and "Trusted by businesses across Kenya" on Home. */
  manyClients: { confirmed: false },

  /** The customer quote on Home. Use real words of a real customer who agreed. */
  testimonial: {
    confirmed: false,
    text: "Dessmi Ltd has transformed our waste management operations. Their professional team and reliable service have made compliance effortless.",
    name: "Hotel Operations Manager",
    detail: "Hospitality Sector, Mombasa",
  },

  /** The partnership with WWF Kenya, on Home, About and in the footer. WWF must agree too. */
  wwfPartnership: { confirmed: false },

  /** Services page: "Hazardous waste handling certification". */
  hazardousWaste: { confirmed: false },

  /** Services page: "Real-time tracking and reporting". */
  tracking: { confirmed: false },

  /** Services page: certificates for recycled waste. */
  recyclingCertificates: { confirmed: false },

  /** "24/7 emergency" service, on Services and Contact. */
  emergency: { confirmed: false },

  /** Contact page. The two times contradicted each other: choose one promise for each. */
  answerTime: { confirmed: false, usual: "within 24 hours", officeHours: "within 2 hours" },
};
