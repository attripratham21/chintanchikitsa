
import { ytId, EMAIL } from "./util";

export { EMAIL };

export const SITE = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000")
).replace(/\/$/, "");

export const NAME = "Chintan.Chikitsa";

export const OG_IMAGE = "/og-image.jpg";

// Social media profiles
export const SOCIAL = {
  instagram: "https://www.instagram.com/chintan.chikitsa/",
  facebook:
    "https://www.facebook.com/people/ChintanChikitsa/61575065488942/",
  youtube: "https://youtube.com/@chintanchikitsa",
};

export const abs = (u) =>
  /^https?:/.test(u) ? u : SITE + u;

// Full metadata for a page:
// title, description, canonical, Open Graph and Twitter tags
export function meta({
  title,
  description,
  path = "/",
  image = OG_IMAGE,
  type = "website",
  absoluteTitle = false,
  published,
  modified,
}) {
  const full = absoluteTitle ? title : `${title} | ${NAME}`;

  const img = {
    url: image,
    alt: title,
    ...(image === OG_IMAGE
      ? { width: 1200, height: 630 }
      : {}),
  };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,

    alternates: {
      canonical: path,
    },

    openGraph: {
      type,
      url: path,
      siteName: NAME,
      title: full,
      description,
      locale: "en_IN",
      images: [img],
      ...(type === "article"
        ? {
            publishedTime: published,
            modifiedTime: modified,
            authors: ["Deepalli Sharma"],
          }
        : {}),
    },

    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: [image],
    },
  };
}

// Image used for a post:
// Uploaded images are served from /blog/image/<id>,
// never inlined as base64.
export const postImage = (p) => {
  if (p.image) {
    return p.image.startsWith("data:")
      ? `/blog/image/${p.id}`
      : p.image;
  }

  const v = ytId((p.videos || "").split("\n")[0]);

  return v
    ? `https://img.youtube.com/vi/${v}/hqdefault.jpg`
    : null;
};

export const postDesc = (p) =>
  p.excerpt ||
  (p.content || "")
    .replace(/^## .*$/gm, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 155);

export const iso = (ms) =>
  new Date(ms || Date.now()).toISOString();

// Structured data
const PRACTICE = SITE + "/#practice";

export const orgLd = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": PRACTICE,
      name: NAME,
      url: SITE,
      slogan: "Understand the Unseen. Heal the Root.",

      description:
        "A space for exploring the deeper patterns that shape emotional experiences, relationships, beliefs and personal choices, through systemic exploration, emotional awareness, subconscious inquiry, breathwork and sound.",

      logo: {
        "@type": "ImageObject",
        url: SITE + "/logo.jpg",
      },

      image: SITE + OG_IMAGE,

      founder: {
        "@type": "Person",
        name: "Deepalli Sharma",
        jobTitle: "Founder, Chintan.Chikitsa",
      },

      email: EMAIL,

      // Instagram, Facebook and YouTube profiles
      sameAs: [
        SOCIAL.instagram,
        SOCIAL.facebook,
        SOCIAL.youtube,
      ],

      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-96461-18555",
        email: EMAIL,
        contactType: "customer service",
        availableLanguage: "English",
      },

      knowsAbout: [
        "Family and Business Constellation",
        "Breathwork and Pranayama",
        "Subconscious and inner-child exploration",
        "Sound-based wellbeing experiences",
        "Bach Flower Remedies",
      ],
    },

    {
      "@type": "WebSite",
      "@id": SITE + "/#website",
      url: SITE,
      name: NAME,
      inLanguage: "en",
      publisher: {
        "@id": PRACTICE,
      },
    },
  ],
};

export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": SITE + "/#deepalli",
  name: "Deepalli Sharma",
  jobTitle: "Founder, Chintan.Chikitsa",

  description:
    "Founder of Chintan.Chikitsa, exploring the deeper patterns that shape emotional experiences, relationships, beliefs and personal choices.",

  url: SITE + "/about",
  image: SITE + "/deepalli.jpg",

  worksFor: {
    "@id": PRACTICE,
  },
};

export const articleLd = (p) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: postDesc(p),
  inLanguage: "en",

  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${SITE}/blog/${p.id}`,
  },

  url: `${SITE}/blog/${p.id}`,

  ...(postImage(p)
    ? { image: [abs(postImage(p))] }
    : {}),

  datePublished: iso(p.createdAt),
  dateModified: iso(p.updatedAt || p.createdAt),

  author: {
    "@type": "Person",
    name: "Deepalli Sharma",
    url: SITE + "/about",
  },

  publisher: {
    "@type": "Organization",
    name: NAME,
    logo: {
      "@type": "ImageObject",
      url: SITE + "/logo.jpg",
    },
  },
});

export const eventImage = (e) =>
  e.image
    ? e.image.startsWith("data:")
      ? `/events/image/${e.id}`
      : e.image
    : null;

export const eventLd = (e) => {
  const online = /online/i.test(e.place || "") || !e.place;

  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    description: e.description || e.subtitle || e.title,

    startDate: e.date,
    ...(e.endDate ? { endDate: e.endDate } : {}),

    inLanguage: "en",

    eventStatus: "https://schema.org/EventScheduled",

    eventAttendanceMode: online
      ? "https://schema.org/OnlineEventAttendanceMode"
      : "https://schema.org/OfflineEventAttendanceMode",

    location: online
      ? {
          "@type": "VirtualLocation",
          url: `${SITE}/events/${e.id}`,
        }
      : {
          "@type": "Place",
          name: e.place,
          address: e.place,
        },

    image: [abs(eventImage(e) || OG_IMAGE)],

    url: `${SITE}/events/${e.id}`,

    organizer: {
      "@type": "Organization",
      name: NAME,
      url: SITE,
    },
  };
};
