import { AccessibilityIcon, AtomIcon, BoltIcon, DropletIcon, type IconComponent } from "@/components/ui/icons";
import {
  Layers,
  Users,
  Sun,
  ChartNoAxesColumn,
} from "lucide-react";

export type BlogCategory =
  | "Web Development"
  | "Drupal"
  | "React"
  | "Gatsby"
  | "CiviCRM"
  | "Support"
  | "Accessibility"
  | "Integration"
  | "Strategy";

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  quote?: string;
};

export type BlogPost = {
  slug: string;
  icon: IconComponent;
  category: BlogCategory;
  title: string;
  excerpt: string;
  author: string;
  authorInitials: string;
  date: string;
  readTime: string;
  intro: string[];
  sections: BlogSection[];
  comparisonTable?: {
    aspect: string;
    drupal: string;
    headless: string;
  }[];
  isFeatured?: boolean;
  /** Short label for the last breadcrumb; falls back to the title. */
  breadcrumb?: string;
  /** Icon in the article hero when it differs from the card icon. */
  heroIcon?: IconComponent;
  /** Slugs shown under "Related articles"; falls back to the latest posts. */
  related?: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "choosing-the-right-cms",
    icon: DropletIcon,
    category: "Web Development",
    title: "Choosing the right CMS for your next website",
    excerpt:
      "Explore key considerations, trade-offs and practical advice for selecting a CMS that fits your organisation’s goals, technical needs and long-term growth.",
    author: "Sagar Bharvadiya",
    authorInitials: "SB",
    date: "12 Oct 2026",
    readTime: "6 min read",
    intro: [
      "A content management system (CMS) is the foundation of your website. It gives your team the freedom to create, manage and grow digital experiences without relying on constant developer support. But with so many options available, the choice between a traditional platform like Drupal and a headless CMS can be tricky.",
      "Both approaches can power great websites. The right choice depends on your content, your team, integrations and your long-term goals.",
    ],
    sections: [
      {
        heading: "Start with your content",
        paragraphs: [
          "Think about the type and volume of content you need to manage. If you have complex content structures, multiple content types and detailed publishing workflows, Drupal’s structured approach can be a strong fit. For content delivered across multiple channels, a headless CMS offers more flexibility through APIs.",
        ],
      },
      {
        heading: "Plan for integrations",
        paragraphs: [
          "Your website rarely exists in isolation. Consider the tools you need to connect with, such as a CRM, marketing automation, ecommerce or custom applications. Drupal has a rich ecosystem of modules, while a headless CMS can integrate with almost any tool through APIs.",
        ],
        quote:
          "Choose a platform that supports your content, your team and your next stage of growth.",
      },
      {
        heading: "Think beyond launch",
        paragraphs: [
          "A website is a long-term investment. Consider who will manage the site, how it will need to evolve and what new channels or technologies you might want to support in the future.",
        ],
      },
    ],
    comparisonTable: [
      {
        aspect: "Content management",
        drupal: "Powerful, structured and flexible for complex content",
        headless: "Simple, API-driven content model",
      },
      {
        aspect: "Flexibility",
        drupal: "Great for traditional websites and complex builds",
        headless: "Ideal for multi-channel delivery (web, mobile, apps, IoT)",
      },
      {
        aspect: "Integrations",
        drupal: "Large module ecosystem",
        headless: "Integrates easily via APIs",
      },
      {
        aspect: "Technical expertise",
        drupal: "Requires experienced developers",
        headless: "Often easier for modern frontend teams",
      },
      {
        aspect: "Best for",
        drupal: "Complex websites with advanced content needs",
        headless: "Businesses needing flexibility across multiple channels",
      },
    ],
    isFeatured: true,
    breadcrumb: "CMS Guide",
    heroIcon: Layers,
    related: ["drupal-best-practices", "cms-integration-planning", "future-proofing-website"],
  },
  {
    slug: "scalable-content-architecture-drupal",
    icon: Layers,
    category: "Drupal",
    title: "Building a scalable content architecture in Drupal",
    excerpt:
      "Learn how to structure content, use content types and taxonomies, and plan for growth.",
    author: "Vinod Keshariya",
    authorInitials: "VK",
    date: "02 Oct 2026",
    readTime: "7 min read",
    intro: [
      "A scalable content architecture is what keeps a Drupal website manageable as it grows. Getting the structure right early saves significant rework later.",
    ],
    sections: [
      {
        heading: "Start with content modelling",
        paragraphs: [
          "Before building anything, map out the types of content your site needs and how they relate to one another. This becomes the backbone of your Drupal architecture.",
        ],
      },
      {
        heading: "Use taxonomies with intent",
        paragraphs: [
          "Taxonomies are powerful, but only when used deliberately. Define a clear purpose for each vocabulary before adding it to your site.",
        ],
      },
      {
        heading: "Plan for growth from day one",
        paragraphs: [
          "Build content types and fields that can flex as your organisation’s needs change, rather than over-fitting to today’s requirements.",
        ],
      },
    ],
  },
  {
    slug: "reusable-react-components",
    icon: AtomIcon,
    category: "React",
    title: "Reusable React components for modern web applications",
    excerpt:
      "Discover how component-based development helps you build flexible, maintainable apps.",
    author: "Alka Singh",
    authorInitials: "AS",
    date: "24 Sep 2026",
    readTime: "5 min read",
    intro: [
      "Reusable components are at the heart of maintainable React applications. Done well, they save time and keep your UI consistent.",
    ],
    sections: [
      {
        heading: "Design for composition",
        paragraphs: [
          "Favour small, composable components over large, monolithic ones. Composition makes your UI easier to test and extend.",
        ],
      },
      {
        heading: "Separate structure from style",
        paragraphs: [
          "Keeping logic, structure and styling cleanly separated makes components easier to reuse across different contexts.",
        ],
      },
    ],
  },
  {
    slug: "improving-performance-gatsby",
    icon: BoltIcon,
    category: "Gatsby",
    title: "Improving performance with Gatsby",
    excerpt:
      "Practical ways to optimise your Gatsby site for speed, better UX and stronger search visibility.",
    author: "Sagar Bharvadiya",
    authorInitials: "SB",
    date: "15 Sep 2026",
    readTime: "6 min read",
    intro: [
      "Gatsby is fast by default, but there’s always more you can do to squeeze out extra performance as your site grows.",
    ],
    sections: [
      {
        heading: "Optimise images first",
        paragraphs: [
          "Images are usually the biggest contributor to page weight. Gatsby’s image processing tools can handle most of this automatically if configured well.",
        ],
      },
      {
        heading: "Audit your plugins",
        paragraphs: [
          "Every plugin adds build time and potential overhead. Regularly review what’s actually needed.",
        ],
      },
    ],
  },
  {
    slug: "civicrm-nonprofit-engagement",
    icon: Users,
    category: "CiviCRM",
    title: "Using CiviCRM to strengthen nonprofit engagement",
    excerpt:
      "See how CiviCRM can help organisations manage supporters and build lasting relationships.",
    author: "Vinod Keshariya",
    authorInitials: "VK",
    date: "08 Sep 2026",
    readTime: "5 min read",
    intro: [
      "For nonprofits, relationships are everything. CiviCRM gives organisations a single place to understand and nurture their supporters.",
    ],
    sections: [
      {
        heading: "Know your supporters",
        paragraphs: [
          "A unified contact record means your team always has the full picture, from donations to event attendance.",
        ],
      },
      {
        heading: "Automate the busywork",
        paragraphs: [
          "Automated workflows for renewals, thank-yous and follow-ups free your team to focus on real relationships.",
        ],
      },
    ],
  },
  {
    slug: "website-maintenance-tips",
    icon: Sun,
    category: "Support",
    title: "Website maintenance that keeps you moving",
    excerpt:
      "A practical guide to keeping your website secure, up to date and performing at its best.",
    author: "Alka Singh",
    authorInitials: "AS",
    date: "29 Aug 2026",
    readTime: "4 min read",
    intro: [
      "Good maintenance is mostly invisible — until it’s missing. Here’s what a healthy maintenance routine actually looks like.",
    ],
    sections: [
      {
        heading: "Stay on top of updates",
        paragraphs: [
          "Regular core and module updates keep your site secure and compatible with the wider ecosystem.",
        ],
      },
      {
        heading: "Monitor, don’t just react",
        paragraphs: [
          "Proactive monitoring catches small issues before they become costly outages.",
        ],
      },
    ],
  },
  {
    slug: "building-accessible-web-experiences",
    icon: AccessibilityIcon,
    category: "Accessibility",
    title: "Building more accessible web experiences",
    excerpt:
      "Key principles and practical tips for creating inclusive websites that work for everyone.",
    author: "Nikita Ghorpade",
    authorInitials: "NG",
    date: "20 Aug 2026",
    readTime: "5 min read",
    intro: [
      "Accessibility isn’t a checklist you tick at the end of a project — it’s a mindset that shapes decisions throughout.",
    ],
    sections: [
      {
        heading: "Design with keyboard users in mind",
        paragraphs: [
          "If your site works well with a keyboard alone, you’ve already solved many common accessibility issues.",
        ],
      },
      {
        heading: "Write meaningful alt text",
        paragraphs: [
          "Alt text should describe purpose, not just appearance, so it’s genuinely useful to screen reader users.",
        ],
      },
    ],
  },
  {
    slug: "drupal-best-practices",
    icon: DropletIcon,
    category: "Web Development",
    title: "Drupal best practices for modern websites",
    excerpt:
      "Proven patterns for building secure, maintainable Drupal sites.",
    author: "Vinod Keshariya",
    authorInitials: "VK",
    date: "10 Aug 2026",
    readTime: "6 min read",
    intro: [
      "Good Drupal sites share a few common traits: clear structure, sensible defaults and a focus on long-term maintainability.",
    ],
    sections: [
      {
        heading: "Keep customisation deliberate",
        paragraphs: [
          "Lean on core and well-supported contrib modules before reaching for custom code.",
        ],
      },
    ],
  },
  {
    slug: "cms-integration-planning",
    icon: Layers,
    category: "Integration",
    title: "How to plan CMS integrations for long-term success",
    excerpt: "Map your tools and data before you build.",
    author: "Sagar Bharvadiya",
    authorInitials: "SB",
    date: "02 Aug 2026",
    readTime: "5 min read",
    intro: [
      "Integrations are easiest to get right when they’re planned before development starts, not bolted on afterwards.",
    ],
    sections: [
      {
        heading: "Map your systems first",
        paragraphs: [
          "Understand what data needs to move where, and how often, before choosing an integration approach.",
        ],
      },
    ],
  },
  {
    slug: "future-proofing-website",
    icon: ChartNoAxesColumn,
    category: "Strategy",
    title: "Future-proofing your website for growth",
    excerpt: "Make choices today that keep your options open tomorrow.",
    author: "Alka Singh",
    authorInitials: "AS",
    date: "25 Jul 2026",
    readTime: "5 min read",
    intro: [
      "The best websites are built to evolve. A few deliberate choices early on can save significant cost and disruption later.",
    ],
    sections: [
      {
        heading: "Favour flexible architecture",
        paragraphs: [
          "Structured content and clean APIs make it far easier to adapt as your organisation’s needs change.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getFeaturedPost() {
  return BLOG_POSTS.find((post) => post.isFeatured) ?? BLOG_POSTS[0];
}

export function getRelatedPosts(slug: string, count = 3) {
  const picked = (getBlogPostBySlug(slug)?.related ?? [])
    .map(getBlogPostBySlug)
    .filter((post): post is BlogPost => Boolean(post));
  const others = BLOG_POSTS.filter((post) => post.slug !== slug && !picked.includes(post));
  return [...picked, ...others].slice(0, count);
}
