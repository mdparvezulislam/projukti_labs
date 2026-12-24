/**
 * Centralized, human-friendly project showcase list.
 * To add a new project, simply copy the commented template below and paste it into SHOWCASE_PROJECTS.
 * No technical jargon — write for everyday business owners and customers.
 */

export interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  status: "Live" | "In Progress" | "Concept";
  shortSummary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  domain?: string;
  liveUrl?: string;
  ctaLabel?: string;
  detailsHref?: string;
  detailsLabel?: string;
  featured?: boolean;
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "prj_eco_family",
    title: "Eco Family — সমিতি ও পরিবার ম্যানেজমেন্ট",
    category: "কমিউনিটি ও সমিতি অ্যাপ (Android, iOS, Web)",
    status: "Live",
    shortSummary:
      "একটি পরিবার, একটি সমিতি, স্বচ্ছ হিসাব। মাসিক চাঁদা, বার্ষিক ফি, অনুদান, কল্যাণ সহায়তা, ভোটিং ও রিপোর্ট—সব এক জায়গায় সহজ বাংলায়। চাইলে আপনার সমিতির নামে কিনে যেকোনো ফিচার পরিবর্তন করে নিতে পারবেন।",
    highlights: [
      "মোবাইল অ্যাপ (Android, iPhone) ও ওয়েব পোর্টাল",
      "মাসিক চাঁদা, বার্ষিক ফি ও স্বয়ংক্রিয় রসিদ (R001, D001)",
      "পেমেন্ট স্ক্রিনশট যাচাই ও নিরাপদ হিসাব",
      "কাস্টমাইজযোগ্য — নাম, লোগো, চাঁদা ও ফিচার পরিবর্তনযোগ্য",
    ],
    image: "/images/products/eco-family/cover.jpg",
    imageAlt: "Eco Family community savings and transparent ledger illustration",
    domain: "eco.projuktilabs.tech",
    liveUrl: "https://eco.projuktilabs.tech",
    ctaLabel: "লাইভ দেখুন",
    detailsHref: "/portfolio/eco-family",
    detailsLabel: "সম্পূর্ণ বাংলা বিবরণ",
    featured: true,
  },
  {
    id: "prj_projukti_landing",
    title: "Projukti Landing",
    category: "Online Store Builder",
    status: "Live",
    shortSummary:
      "Fast single-page stores built for Facebook sellers in Bangladesh. Take orders in seconds, spot risky buyers, and book couriers with one click.",
    highlights: [
      "Loads instantly on mobile data",
      "Checks fake & risky order history",
      "1-click Steadfast & Pathao booking",
      "Simple dashboard for daily orders",
    ],
    image: "/images/products/projukti-landing/dashboard-orders.webp",
    imageAlt: "Projukti Landing order management dashboard",
    domain: "lp.projuktilabs.tech",
    liveUrl: "https://lp.projuktilabs.tech",
    ctaLabel: "Open Live Site",
    detailsHref: "/services/projukti-landing",
    detailsLabel: "Details & Plans",
    featured: true,
  },
  {
    id: "prj_description_generator",
    title: "Product Description Studio",
    category: "Seller Writing Tool",
    status: "Live",
    shortSummary:
      "Helps online sellers write clear, ready-to-post product descriptions, feature lists, FAQs, and social captions in both Bangla and English.",
    highlights: [
      "Start with a name, photo, or link",
      "Bangla & English ready in minutes",
      "Includes product details & buyer FAQs",
      "Easy copy or download for any shop",
    ],
    image: "/images/products/description-generator/studio.png",
    imageAlt: "Product Description Studio workspace",
    domain: "d.projuktilabs.tech",
    liveUrl: "https://d.projuktilabs.tech",
    ctaLabel: "Try It Live",
    featured: true,
  },
  {
    id: "prj_01",
    title: "Unique Store BD",
    category: "Online Shop",
    status: "Live",
    shortSummary:
      "A clean, easy-to-browse online shop serving customers across Bangladesh with a smooth mobile checkout and simple order tracking.",
    highlights: [
      "Clean product browsing on any phone",
      "Simple one-page checkout flow",
      "Easy admin panel for orders & offers",
      "Safe daily backups of store records",
    ],
    domain: "uniquestorebd.com",
    liveUrl: "https://uniquestorebd.com",
    ctaLabel: "Visit Store",
    featured: false,
  },
  {
    id: "prj_05",
    title: "Pro Access Shop",
    category: "Digital Shop",
    status: "In Progress",
    shortSummary:
      "An online store designed for instant delivery of digital products, easy customer accounts, and live order status updates.",
    highlights: [
      "Fast delivery after confirmation",
      "Live order status for buyers",
      "Simple dashboard for managing items",
    ],
    domain: "proaccess.shop",
    featured: false,
  },
  /*
   * -----------------------------------------------------------
   * ADD YOUR NEXT PROJECT HERE
   * -----------------------------------------------------------
   * Copy this template and fill in your details:
   *
   * {
   *   id: "prj_new_project",
   *   title: "Your Project Name",
   *   category: "Online Store / Website / App",
   *   status: "Live",
   *   shortSummary: "One or two short sentences explaining what it does for normal users.",
   *   highlights: [
   *     "Key benefit 1",
   *     "Key benefit 2",
   *     "Key benefit 3",
   *   ],
   *   image: "/images/products/your-folder/preview.png",
   *   imageAlt: "Short image description",
   *   domain: "example.com",
   *   liveUrl: "https://example.com",
   *   ctaLabel: "Visit Site",
   *   detailsHref: "/portfolio/your-project",
   *   detailsLabel: "Read more",
   *   featured: true,
   * },
   */
];

export const FEATURED_PROJECTS = SHOWCASE_PROJECTS.filter((p) => p.featured);
