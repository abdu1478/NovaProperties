import { COMPANY } from "@/constants/company";

const siteUrl =
  import.meta.env.VITE_FRONTEND_URL ?? "https://nova-properties-rho.vercel.app";

export const routeMeta = {
  HOME: {
    title: "Homes to buy and rent in Addis Ababa | Nova Properties",
    description:
      "Villas, apartments and offices to buy or rent in Addis Ababa. Set your budget, see what fits, and book a viewing.",
    canonical: siteUrl,
  },

  PROPERTIES: {
    title: "Homes for sale and rent in Addis Ababa | Nova Properties",
    description:
      "Houses, apartments and offices for sale and rent across Addis Ababa. Filter by neighbourhood, budget and bedrooms.",
    canonical: `${siteUrl}/properties/listings`,
  },

  AGENTS: {
    title: "Our agents | Nova Properties",
    description:
      "Meet the agents who show you around each home, and find one who speaks your language.",
    canonical: `${siteUrl}/agents`,
  },

  AGENT_DETAIL: {
    title: "Agent | Nova Properties",
    description:
      "See the homes this agent looks after, and how to reach them.",
  },

  ABOUT: {
    title: "About Nova Properties",
    description:
      "How Nova Properties helps people buy and rent homes in Addis Ababa.",
    canonical: `${siteUrl}/about-us`,
  },

  CONTACT: {
    title: "Contact Nova Properties",
    description:
      "Call, email or visit us in Bole, or send a message to book a viewing.",
    canonical: `${siteUrl}/contact`,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      name: "Nova Properties",
      image: `${siteUrl}/favIcon.svg`,
      url: siteUrl,
      telephone: COMPANY.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: COMPANY.address[0],
        addressLocality: "Addis Ababa",
        addressRegion: "AA",
        postalCode: "1000",
        addressCountry: "ET",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "10:00",
          closes: "16:00",
        },
      ],
    },
  },

  FAVORITES: {
    title: "Saved homes | Nova Properties",
    description:
      "The homes you saved.",
    robots: "noindex, nofollow", // personal page — don't index
  },

  SIGNIN: {
    title: "Sign in | Nova Properties",
    description:
      "Sign in to access your saved listings and property preferences.",
    canonical: `${siteUrl}/signin`,
    robots: "noindex, nofollow",
  },

  SIGNUP: {
    title: "Create an account | Nova Properties",
    description:
      "Sign up to explore properties, save favorites, and receive tailored recommendations.",
    canonical: `${siteUrl}/signup`,
    robots: "noindex, nofollow",
  },

  NOT_FOUND: {
    title: "Page not found | Nova Properties",
    description: "Sorry, the page you're looking for doesn't exist.",
    robots: "noindex, nofollow",
  },
};
