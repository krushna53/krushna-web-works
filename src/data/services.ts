import { Database, Layers, Monitor, Users } from "lucide-react";
import {
  AccessibilityIcon,
  AtomIcon,
  ChatIcon,
  CodeIcon,
  DropletIcon,
  GearIcon,
  ShieldIcon,
  type IconComponent,
} from "@/components/ui/icons";

export type Service = {
  slug: string;
  icon: IconComponent;
  title: string;
  shortDescription: string;
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  heroHighlights: string[];
  deliverEyebrow: string;
  deliverTitle: string;
  deliverDescription: string;
  deliverables: { icon: IconComponent; title: string; description: string }[];
  approachTitle: string;
  approachDescription: string;
  approachPoints: string[];
  codeSnippet: string[];
  faqs: { question: string; answer: string }[];
  relatedProjectSlugs: string[];
  previews?: { badge: string; title: string; description: string; href: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "drupal-development",
    icon: DropletIcon,
    title: "Drupal Development",
    shortDescription:
      "Custom Drupal websites, themes and modules built for flexibility, security and long-term growth.",
    eyebrow: "Drupal Development",
    heroTitle: "Drupal expertise. Built around your goals.",
    heroDescription:
      "We design, build and support Drupal solutions that help organisations create better digital experiences, work more efficiently and grow with confidence.",
    heroHighlights: [
      "Strategic advice",
      "Experienced Drupal team",
      "Long-term support",
    ],
    deliverEyebrow: "What we deliver",
    deliverTitle: "End-to-end Drupal development services",
    deliverDescription:
      "From strategy and build to ongoing support, we help you get the most from Drupal.",
    deliverables: [
      {
        icon: CodeIcon,
        title: "Custom Drupal development",
        description:
          "Tailored functionality, custom modules and themes to meet your unique requirements.",
      },
      {
        icon: Layers,
        title: "CMS architecture",
        description:
          "Scalable, secure and future-ready Drupal architecture designed for your content and users.",
      },
      {
        icon: Database,
        title: "Migration & upgrades",
        description:
          "Seamless migration from older Drupal versions or other platforms, with minimal disruption.",
      },
      {
        icon: GearIcon,
        title: "Integrations",
        description:
          "Connect Drupal with your existing tools, CRMs and third-party services.",
      },
      {
        icon: AccessibilityIcon,
        title: "Accessibility",
        description: "Inclusive, WCAG-aligned websites that work for everyone.",
      },
      {
        icon: ShieldIcon,
        title: "Maintenance & support",
        description:
          "Ongoing support, security updates and proactive improvements.",
      },
    ],
    approachTitle: "Solid foundations. Flexible for what’s next.",
    approachDescription:
      "We follow proven Drupal development practices, combining technical excellence with a pragmatic approach to delivery.",
    approachPoints: [
      "Best practice, secure and scalable builds",
      "Modular, reusable components",
      "Performance and SEO focused",
      "Designed for easy content management",
      "Future-ready and adaptable to your evolving needs",
    ],
    codeSnippet: [
      "/**",
      " * Build something better with Drupal.",
      " */",
      "$node = Node::create([",
      "  'type'  => 'page',",
      "  'title' => 'Your goals, our expertise',",
      "]);",
      "$node->save();",
    ],
    faqs: [
      {
        question: "What types of Drupal projects do you work on?",
        answer:
          "Everything from brochure sites and NGO platforms to complex, multi-site Drupal builds with custom modules and integrations.",
      },
      {
        question: "Do you offer ongoing support?",
        answer:
          "Yes, we offer flexible ongoing support and maintenance plans to keep your Drupal site secure, up to date and performing well.",
      },
      {
        question: "Can you help with Drupal migration and upgrades?",
        answer:
          "We regularly migrate sites from older Drupal versions or other CMS platforms with minimal disruption to your content and SEO.",
      },
      {
        question: "How do you ensure accessibility and performance?",
        answer:
          "We build with WCAG guidelines and performance budgets in mind from the start, and test throughout the project.",
      },
      {
        question: "What is your typical project timeline?",
        answer:
          "Timelines vary by scope, but most projects run between 6 and 16 weeks from discovery through to launch.",
      },
    ],
    relatedProjectSlugs: [
      "city-council-website",
      "environmental-ngo-website",
      "membership-management-portal",
    ],
    previews: [
      {
        badge: "Drupal 10 · Government",
        title: "City Council Website",
        description:
          "A modern, accessible website for a local authority with improved content management.",
        href: "/work/city-council-website",
      },
      {
        badge: "Drupal 10 · Non-profit",
        title: "Conservation Organisation",
        description:
          "A flexible Drupal platform to support campaigns, content and community engagement.",
        href: "/work/environmental-ngo-website",
      },
      {
        badge: "Drupal 9 · Education",
        title: "University Website",
        description:
          "A multi-site Drupal solution with streamlined content workflows and improved accessibility.",
        href: "/work",
      },
    ],
  },
  {
    slug: "front-end-development",
    icon: AtomIcon,
    title: "Front-end Development",
    shortDescription:
      "Modern, fast and accessible front-end experiences using React and Gatsby.",
    eyebrow: "Front-end Development",
    heroTitle: "Interfaces built for speed and clarity.",
    heroDescription:
      "We craft modern, fast and accessible front-end experiences using React and Gatsby, tailored to how your users actually work.",
    heroHighlights: [
      "Component-driven builds",
      "Performance-first delivery",
      "Accessible by default",
    ],
    deliverEyebrow: "What we deliver",
    deliverTitle: "Front-end engineering that scales",
    deliverDescription:
      "From design systems to production-ready interfaces, we help you ship fast, reliable front-ends.",
    deliverables: [
      {
        icon: AtomIcon,
        title: "React applications",
        description:
          "Robust, component-based front-ends built with modern React patterns.",
      },
      {
        icon: GearIcon,
        title: "Gatsby websites",
        description:
          "Fast, SEO-friendly static and content-driven sites powered by Gatsby.",
      },
      {
        icon: Monitor,
        title: "Design system builds",
        description:
          "Reusable component libraries that keep your product consistent as it grows.",
      },
      {
        icon: DropletIcon,
        title: "Headless CMS integration",
        description:
          "Connecting your front-end to Drupal, Contentful or other headless content sources.",
      },
      {
        icon: Users,
        title: "Accessibility",
        description: "Inclusive interfaces that meet WCAG standards.",
      },
      {
        icon: ChatIcon,
        title: "Ongoing iteration",
        description: "Continued support as your product and users evolve.",
      },
    ],
    approachTitle: "Thoughtful interfaces. Built to last.",
    approachDescription:
      "We combine strong engineering fundamentals with an eye for detail, so your front-end feels as good as it performs.",
    approachPoints: [
      "Component-driven architecture",
      "Strict performance budgets",
      "Semantic, accessible markup",
      "Design system thinking",
      "Continuous testing and review",
    ],
    codeSnippet: [
      "// Build something better with React.",
      "export function Hero() {",
      "  return (",
      "    <section className=\"hero\">",
      "      <h1>Your vision. Our code.</h1>",
      "    </section>",
      "  );",
      "}",
    ],
    faqs: [
      {
        question: "Do you work with existing design systems?",
        answer:
          "Yes, we can build within your existing design system or help you create one from scratch.",
      },
      {
        question: "Can you integrate with our existing CMS or API?",
        answer:
          "We regularly connect React and Gatsby front-ends to Drupal, Contentful and custom APIs.",
      },
      {
        question: "Do you provide ongoing front-end support?",
        answer:
          "Yes, we offer ongoing iteration and support plans once your product is live.",
      },
      {
        question: "How do you approach performance?",
        answer:
          "We set performance budgets early and monitor Core Web Vitals throughout development.",
      },
    ],
    relatedProjectSlugs: [
      "startup-product-platform",
      "wordpress-to-react-migration",
    ],
  },
  {
    slug: "web-app-development",
    icon: Monitor,
    title: "Web App Development",
    shortDescription:
      "Robust web applications tailored to your unique business needs.",
    eyebrow: "Web App Development",
    heroTitle: "Applications built around how you work.",
    heroDescription:
      "We design and build robust web applications tailored to your unique business needs, from internal tools to customer-facing platforms.",
    heroHighlights: [
      "Tailored to your workflows",
      "Secure by design",
      "Built to scale",
    ],
    deliverEyebrow: "What we deliver",
    deliverTitle: "Web applications that fit your business",
    deliverDescription:
      "We help you turn complex requirements into reliable, maintainable web applications.",
    deliverables: [
      {
        icon: Monitor,
        title: "Custom web applications",
        description:
          "Bespoke applications designed around your specific business processes.",
      },
      {
        icon: AtomIcon,
        title: "API development",
        description:
          "Reliable, well-documented APIs that connect your systems together.",
      },
      {
        icon: DropletIcon,
        title: "Database design",
        description:
          "Scalable data models that keep your application fast as it grows.",
      },
      {
        icon: GearIcon,
        title: "Third-party integrations",
        description: "Connecting your app with the tools your team already uses.",
      },
      {
        icon: Users,
        title: "User access & permissions",
        description: "Secure, role-based access tailored to your organisation.",
      },
      {
        icon: ChatIcon,
        title: "Support & iteration",
        description: "Ongoing improvements as your business needs change.",
      },
    ],
    approachTitle: "Built for reliability and growth.",
    approachDescription:
      "We take a pragmatic approach to architecture, so your application stays maintainable as your business scales.",
    approachPoints: [
      "Clear, documented architecture",
      "Secure authentication and access control",
      "Automated testing where it matters most",
      "Scalable data models",
      "Transparent, collaborative delivery",
    ],
    codeSnippet: [
      "// Build something better, together.",
      "const app = createApp({",
      "  name: 'Your Platform',",
      "  modules: ['auth', 'billing', 'reporting'],",
      "});",
      "app.start();",
    ],
    faqs: [
      {
        question: "What kind of web applications do you build?",
        answer:
          "From internal operational tools to customer-facing platforms and booking systems.",
      },
      {
        question: "Can you work with our existing stack?",
        answer:
          "Yes, we adapt to your existing stack and infrastructure wherever possible.",
      },
      {
        question: "Do you handle hosting and deployment?",
        answer:
          "We can advise on and set up hosting, or work within your existing infrastructure.",
      },
      {
        question: "How do you manage scope on larger builds?",
        answer:
          "We break larger builds into clear phases with defined deliverables at each stage.",
      },
    ],
    relatedProjectSlugs: ["travel-booking-platform", "startup-product-platform"],
  },
  {
    slug: "consulting",
    icon: ChatIcon,
    title: "Consulting",
    shortDescription:
      "Strategic guidance on technology, architecture and open source adoption.",
    eyebrow: "Consulting",
    heroTitle: "Clear guidance for complex decisions.",
    heroDescription:
      "We provide strategic guidance on technology, architecture and open source adoption, so you can make confident, informed decisions.",
    heroHighlights: [
      "Independent, practical advice",
      "Open source expertise",
      "Clear, actionable roadmaps",
    ],
    deliverEyebrow: "What we deliver",
    deliverTitle: "Guidance across the technology lifecycle",
    deliverDescription:
      "From early strategy to platform reviews, we help you make the right calls at the right time.",
    deliverables: [
      {
        icon: ChatIcon,
        title: "Technology strategy",
        description:
          "Clear recommendations on platforms, tools and approach for your goals.",
      },
      {
        icon: DropletIcon,
        title: "Open source adoption",
        description:
          "Guidance on adopting Drupal, React and other open source technologies.",
      },
      {
        icon: AtomIcon,
        title: "Architecture review",
        description:
          "Independent review of your existing systems and architecture.",
      },
      {
        icon: GearIcon,
        title: "Roadmap planning",
        description: "Practical, prioritised roadmaps aligned to your resources.",
      },
      {
        icon: Users,
        title: "Team & process advice",
        description: "Guidance on structuring teams and delivery processes.",
      },
      {
        icon: Monitor,
        title: "Vendor evaluation",
        description: "Independent support evaluating platforms and vendors.",
      },
    ],
    approachTitle: "Advice that’s honest and practical.",
    approachDescription:
      "We give you the same advice we’d want to hear — grounded in experience, not sales targets.",
    approachPoints: [
      "Independent, vendor-neutral advice",
      "Grounded in real delivery experience",
      "Clear, jargon-free recommendations",
      "Focused on your long-term goals",
      "Practical next steps, not just theory",
    ],
    codeSnippet: [
      "// Plan before you build.",
      "const roadmap = plan({",
      "  goals: yourGoals,",
      "  constraints: yourConstraints,",
      "});",
    ],
    faqs: [
      {
        question: "Who is consulting for?",
        answer:
          "Organisations planning a new platform, evaluating technology choices, or reviewing an existing system.",
      },
      {
        question: "Do you recommend specific vendors?",
        answer:
          "Our advice is independent — we recommend what’s right for you, not a particular vendor.",
      },
      {
        question: "How long does a consulting engagement take?",
        answer:
          "Engagements range from a single workshop to multi-week architecture reviews, depending on scope.",
      },
      {
        question: "Can consulting lead into a build?",
        answer:
          "Yes, many clients move from consulting into a development engagement with our team.",
      },
    ],
    relatedProjectSlugs: ["wordpress-to-react-migration"],
  },
  {
    slug: "support-maintenance",
    icon: GearIcon,
    title: "Support & Maintenance",
    shortDescription:
      "Proactive support, updates and maintenance to keep your products running smoothly.",
    eyebrow: "Support & Maintenance",
    heroTitle: "Reliable support. Long-term peace of mind.",
    heroDescription:
      "We provide proactive support, updates and maintenance to keep your products secure, up to date and running smoothly.",
    heroHighlights: [
      "Proactive monitoring",
      "Fast response times",
      "Long-term partnership",
    ],
    deliverEyebrow: "What we deliver",
    deliverTitle: "Support that keeps you moving",
    deliverDescription:
      "From routine updates to urgent fixes, we help you stay secure and online.",
    deliverables: [
      {
        icon: GearIcon,
        title: "Proactive maintenance",
        description:
          "Regular updates, patches and security monitoring across your platform.",
      },
      {
        icon: ChatIcon,
        title: "Responsive support",
        description: "Fast, friendly support when something needs attention.",
      },
      {
        icon: DropletIcon,
        title: "Performance monitoring",
        description: "Ongoing monitoring to catch issues before they grow.",
      },
      {
        icon: AtomIcon,
        title: "Feature improvements",
        description: "Incremental improvements based on real usage and feedback.",
      },
      {
        icon: Users,
        title: "Dedicated point of contact",
        description: "A consistent team who understands your platform.",
      },
      {
        icon: Monitor,
        title: "Reporting",
        description: "Clear, regular reporting on site health and activity.",
      },
    ],
    approachTitle: "Support built around your needs.",
    approachDescription:
      "We offer flexible support plans, from occasional check-ins to fully managed ongoing care.",
    approachPoints: [
      "Flexible, scalable support plans",
      "Clear SLAs and response times",
      "Proactive, not just reactive",
      "Transparent reporting",
      "A team that already knows your platform",
    ],
    codeSnippet: [
      "// Keep things running smoothly.",
      "schedule.run('security-updates', {",
      "  frequency: 'monthly',",
      "  notify: true,",
      "});",
    ],
    faqs: [
      {
        question: "What’s included in a support plan?",
        answer:
          "Typically security updates, monitoring, bug fixes and a set amount of ongoing improvement time.",
      },
      {
        question: "Can you support a site you didn’t build?",
        answer:
          "Yes, we regularly take over support for existing Drupal and React websites.",
      },
      {
        question: "How quickly do you respond to issues?",
        answer:
          "Response times depend on your plan, with faster SLAs available for urgent, business-critical issues.",
      },
      {
        question: "Do you offer one-off support as well as plans?",
        answer:
          "Yes, we can support on an ad-hoc basis or through an ongoing retainer.",
      },
    ],
    relatedProjectSlugs: ["city-council-website", "environmental-ngo-website"],
  },
  {
    slug: "civicrm-services",
    icon: Users,
    title: "CiviCRM Services",
    shortDescription:
      "Implementation, customisation and support for CiviCRM to help you manage relationships.",
    eyebrow: "CiviCRM Services",
    heroTitle: "Build stronger relationships with CiviCRM.",
    heroDescription:
      "We implement, customise and support CiviCRM so NGOs and membership organisations can manage relationships more effectively.",
    heroHighlights: [
      "NGO and nonprofit focus",
      "Drupal + CiviCRM integration",
      "Ongoing CRM support",
    ],
    deliverEyebrow: "What we deliver",
    deliverTitle: "CiviCRM built around your organisation",
    deliverDescription:
      "From setup to ongoing support, we help you get the most from CiviCRM.",
    deliverables: [
      {
        icon: Users,
        title: "CiviCRM implementation",
        description: "End-to-end setup tailored to your organisation’s structure.",
      },
      {
        icon: DropletIcon,
        title: "Drupal + CiviCRM integration",
        description: "Seamless integration between your website and CRM.",
      },
      {
        icon: AtomIcon,
        title: "Custom workflows",
        description: "Membership, fundraising and engagement workflows built to fit.",
      },
      {
        icon: GearIcon,
        title: "Data migration",
        description: "Safe migration of existing contact and membership data.",
      },
      {
        icon: ChatIcon,
        title: "Training",
        description: "Hands-on training so your team can manage CiviCRM with confidence.",
      },
      {
        icon: Monitor,
        title: "Ongoing support",
        description: "Continued support as your CRM needs evolve.",
      },
    ],
    approachTitle: "CRM that works the way you do.",
    approachDescription:
      "We configure CiviCRM around your real processes, not the other way around.",
    approachPoints: [
      "Built around your existing processes",
      "Clean, reliable data migration",
      "Practical staff training",
      "Integrated with your Drupal website",
      "Ongoing, responsive support",
    ],
    codeSnippet: [
      "// Manage relationships that matter.",
      "civicrm_api3('Contact', 'create', [",
      "  'contact_type' => 'Individual',",
      "  'first_name'   => 'New',",
      "  'last_name'    => 'Supporter',",
      "]);",
    ],
    faqs: [
      {
        question: "Do you work with organisations new to CiviCRM?",
        answer:
          "Yes, we support organisations implementing CiviCRM for the first time as well as those improving an existing setup.",
      },
      {
        question: "Can you migrate our existing CRM data?",
        answer:
          "We handle data migration carefully, with validation at every step to protect your contact history.",
      },
      {
        question: "Do you provide training for our team?",
        answer:
          "Yes, hands-on training is part of every CiviCRM implementation we deliver.",
      },
      {
        question: "Can CiviCRM integrate with our Drupal website?",
        answer:
          "Yes, we specialise in integrating CiviCRM closely with Drupal-based websites.",
      },
    ],
    relatedProjectSlugs: ["membership-management-portal", "environmental-ngo-website"],
  },
];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}
