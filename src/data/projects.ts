export type ProjectCategory = "Drupal" | "React / Gatsby" | "CiviCRM" | "React" | "Web App" | "Support";

export type ProjectImage = { src: string; alt: string };

export type Project = {
  slug: string;
  category: ProjectCategory;
  filterGroup: "drupal" | "react-gatsby" | "civicrm" | "web-apps" | "support";
  title: string;
  /** Longer title for the case study page and "Next project" link. */
  headline?: string;
  breadcrumb?: string;
  shortDescription: string;
  heroEyebrow: string;
  heroDescription: string;
  tags: string[];
  scope: string;
  stack: string;
  client: string;
  timeline?: string;
  /** Public website, for real client projects. */
  liveUrl?: string;
  /** Homepage screenshot first, then an inner page. Placeholders show when missing. */
  images?: [ProjectImage, ProjectImage];
  challenge: string;
  approach: string;
  outcome: string;
  outcomePoints: { title: string; description: string }[];
  isFeatured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "travelostyle",
    category: "Drupal",
    filterGroup: "drupal",
    title: "TravelOStyle",
    headline: "TravelOStyle: journeys made for you",
    breadcrumb: "TravelOStyle",
    shortDescription:
      "A travel website with a trip finder and detailed journeys, built on headless Drupal and Next.js.",
    heroEyebrow: "Case study",
    heroDescription:
      "TravelOStyle offers group, private and tailor-made journeys around the world. We built a website where travellers can find, compare and enquire about trips.",
    tags: ["Headless Drupal", "Next.js", "Travel"],
    scope: "Website design and build",
    stack: "Next.js, Drupal (JSON:API)",
    client: "TravelOStyle",
    liveUrl: "https://travelostyle.com",
    images: [
      { src: "/work/travelostyle-home.webp", alt: "TravelOStyle homepage with trip finder" },
      { src: "/work/travelostyle-inner.webp", alt: "TravelOStyle India Golden Triangle journey page" },
    ],
    challenge:
      "Each journey carries a lot of detail: itinerary, stays, inclusions and pricing. Travellers needed a simple way to narrow down the options and compare trips.",
    approach:
      "We paired a Drupal back end for journeys and destinations with a Next.js front end, and added a trip finder, trip comparison and structured journey pages.",
    outcome:
      "TravelOStyle now has one place to present its destinations, journeys and offers, with a clear path from browsing a trip to requesting a quote.",
    outcomePoints: [
      { title: "Guided trip search", description: "Search by travel date, destination and way of travel" },
      { title: "Side-by-side comparison", description: "Travellers can compare trips before they enquire" },
      { title: "Structured journey pages", description: "Highlights, itinerary, stays and inclusions in one place" },
    ],
  },
  {
    slug: "britsoap",
    category: "React",
    filterGroup: "react-gatsby",
    title: "BritSoap Machinery",
    headline: "BritSoap: a digital home for soap plant machinery",
    breadcrumb: "BritSoap",
    shortDescription:
      "A Next.js product website for a manufacturer of complete soap plants and machinery.",
    heroEyebrow: "Case study",
    heroDescription:
      "BritSoap designs, manufactures and installs complete soap plants. We built a website that presents its machinery and services and makes it easy to get in touch.",
    tags: ["Next.js", "React", "Manufacturing"],
    scope: "Website design and build",
    stack: "Next.js, React",
    client: "BritSoap Machinery Pvt. Ltd.",
    liveUrl: "https://britsoap.net",
    images: [
      { src: "/work/britsoap-home.webp", alt: "BritSoap homepage" },
      { src: "/work/britsoap-inner.webp", alt: "BritSoap product catalogue" },
    ],
    challenge:
      "BritSoap’s range covers every stage of soap making, from saponification to stamping. Buyers needed to find the right machine without getting lost in technical detail.",
    approach:
      "We organised the range into clear product categories with a page for each machine, and kept quote, phone and WhatsApp options within easy reach.",
    outcome:
      "BritSoap now has a clear online catalogue of its machinery and services, with direct ways for buyers to start a conversation.",
    outcomePoints: [
      { title: "Organised product catalogue", description: "Machines grouped by stage of the production line" },
      { title: "Direct enquiries", description: "Quote requests, phone and WhatsApp from any page" },
      { title: "Services explained", description: "Plant design, manufacturing and installation in one place" },
    ],
  },
  {
    slug: "environmental-ngo-website",
    category: "Drupal",
    filterGroup: "drupal",
    title: "Environmental NGO Website",
    shortDescription:
      "A clean, accessible Drupal website for an international NGO.",
    heroEyebrow: "Sample case study",
    heroDescription:
      "A sample project showing how an international environmental NGO’s website was rebuilt on Drupal for better accessibility and content management.",
    tags: ["Drupal", "Accessibility", "NGO"],
    scope: "Website design and build",
    stack: "Drupal",
    client: "Sample organisation",
    timeline: "10 weeks",
    challenge:
      "The NGO’s previous website was difficult to update, inaccessible for some users and didn’t reflect the scale of their work.",
    approach:
      "We designed and built a clean, accessible Drupal website with a flexible content structure the NGO’s team can manage themselves.",
    outcome:
      "The new Drupal website gives the NGO an accessible, easy-to-manage platform that better represents their work and reach.",
    outcomePoints: [
      { title: "Easier content management", description: "A flexible structure the team can manage without developer help" },
      { title: "Improved accessibility", description: "A WCAG-aligned website that works for every visitor" },
      { title: "Ready for growth", description: "A scalable foundation to support future campaigns" },
    ],
  },
  {
    slug: "startup-product-platform",
    category: "React / Gatsby",
    filterGroup: "react-gatsby",
    title: "Startup Product Platform",
    shortDescription:
      "A modern marketing site built with Gatsby for a growing startup.",
    heroEyebrow: "Sample case study",
    heroDescription:
      "A sample project showing how a growing startup’s marketing presence was rebuilt with Gatsby for speed and flexibility.",
    tags: ["Gatsby", "React", "Marketing site"],
    scope: "Marketing website",
    stack: "Gatsby · React",
    client: "Sample organisation",
    timeline: "8 weeks",
    challenge:
      "The startup needed a fast, modern marketing site that could keep pace with frequent product and messaging updates.",
    approach:
      "We built a component-driven Gatsby site with a flexible content layer, so the team can update pages without engineering support.",
    outcome:
      "The new platform loads fast, ranks well and gives the team full control over ongoing content updates.",
    outcomePoints: [
      { title: "Faster page loads", description: "A static-first build that performs well on every device" },
      { title: "Flexible content", description: "Marketing pages the team can update independently" },
      { title: "Built to scale", description: "A component library ready for future campaigns" },
    ],
  },
  {
    slug: "membership-management-portal",
    category: "CiviCRM",
    filterGroup: "civicrm",
    title: "Membership Management Portal",
    shortDescription:
      "A customised CiviCRM solution for a member-based organisation.",
    heroEyebrow: "Sample case study",
    heroDescription:
      "A sample project showing how a member-based organisation streamlined membership management with a customised CiviCRM solution.",
    tags: ["CiviCRM", "Drupal", "Membership"],
    scope: "CRM implementation",
    stack: "CiviCRM · Drupal",
    client: "Sample organisation",
    timeline: "12 weeks",
    challenge:
      "Membership records were spread across spreadsheets and legacy tools, making renewals and reporting slow and error-prone.",
    approach:
      "We implemented CiviCRM integrated with the organisation’s Drupal website, with custom workflows for renewals and reporting.",
    outcome:
      "The organisation now manages its entire membership lifecycle in one place, with far less manual admin work.",
    outcomePoints: [
      { title: "One source of truth", description: "All membership data consolidated in a single CRM" },
      { title: "Automated renewals", description: "Less manual admin work for the membership team" },
      { title: "Better reporting", description: "Clear visibility into membership trends over time" },
    ],
  },
  {
    slug: "city-council-website",
    category: "Drupal",
    filterGroup: "drupal",
    title: "City Council Website",
    shortDescription:
      "A modern, accessible website with improved content management.",
    heroEyebrow: "Sample case study",
    heroDescription:
      "A sample project showing how a local authority modernised its public-facing website on Drupal 10.",
    tags: ["Drupal 10", "Government", "Accessibility"],
    scope: "Website redesign",
    stack: "Drupal 10",
    client: "Sample organisation",
    timeline: "14 weeks",
    challenge:
      "The council’s existing site was outdated, hard to navigate and difficult for staff across departments to update.",
    approach:
      "We rebuilt the site on Drupal 10 with a clear information architecture and simple, department-friendly editing tools.",
    outcome:
      "Residents can now find services more easily, and council staff can confidently manage content themselves.",
    outcomePoints: [
      { title: "Clearer navigation", description: "Residents find services and information faster" },
      { title: "Staff-friendly editing", description: "Departments can update their own content confidently" },
      { title: "Accessible by design", description: "Built to meet public sector accessibility standards" },
    ],
  },
  {
    slug: "wordpress-to-react-migration",
    category: "React",
    filterGroup: "react-gatsby",
    title: "WordPress to React Migration",
    headline: "From WordPress to a flexible React experience.",
    breadcrumb: "CMS Migration",
    shortDescription:
      "A headless rebuild with Contentful for a flexible editorial workflow.",
    heroEyebrow: "Sample case study",
    heroDescription:
      "A sample project showing how a WordPress website can be migrated to a modern, flexible React experience using Contentful as a headless CMS.",
    tags: ["Contentful", "React", "CMS Migration"],
    scope: "CMS migration and front-end",
    stack: "Contentful · React",
    client: "Sample organisation",
    timeline: "12 weeks",
    challenge:
      "The existing WordPress website was becoming difficult to maintain, lacked flexibility for new content types and couldn’t easily support a more dynamic, modern user experience.",
    approach:
      "We migrated the content to Contentful and built a custom React front-end, giving the team a flexible, future-ready platform with richer content, improved performance and a more streamlined editorial workflow.",
    outcome:
      "The new React and Contentful solution provides a flexible, scalable platform that makes it easier to create and manage content, supports richer digital experiences and positions the website for future growth.",
    outcomePoints: [
      { title: "Greater flexibility", description: "Easier to create and manage content" },
      { title: "Improved user experience", description: "A faster, more engaging website" },
      { title: "Ready for the future", description: "A scalable foundation for continued growth" },
    ],
    isFeatured: true,
  },
  {
    slug: "travel-booking-platform",
    category: "Web App",
    filterGroup: "web-apps",
    title: "Travel Booking Platform",
    headline: "Digital platform for sustainable travel",
    shortDescription:
      "A Next.js booking experience backed by a Drupal API.",
    heroEyebrow: "Sample case study",
    heroDescription:
      "A sample project showing how a sustainable travel platform was built with Next.js on top of a Drupal-powered API.",
    tags: ["Next.js", "Drupal API", "Booking"],
    scope: "Web application",
    stack: "Next.js · Drupal API",
    client: "Sample organisation",
    timeline: "16 weeks",
    challenge:
      "The business needed a booking experience fast and flexible enough for modern travellers, built on top of their existing Drupal content.",
    approach:
      "We built a Next.js booking application that consumes a Drupal API, combining a fast front-end with the content team’s familiar workflow.",
    outcome:
      "Travellers now get a fast, modern booking experience, while the content team keeps working in the Drupal tools they already know.",
    outcomePoints: [
      { title: "Faster bookings", description: "A streamlined, modern booking flow for travellers" },
      { title: "Familiar content tools", description: "The team keeps managing content in Drupal" },
      { title: "Scalable architecture", description: "An API-first approach ready for new features" },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getFeaturedProject() {
  return PROJECTS.find((project) => project.isFeatured) ?? PROJECTS[0];
}
