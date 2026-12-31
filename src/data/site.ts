import { BookOpen, Gem, Globe, Users } from "lucide-react";
import {
  AtomIcon,
  BulbIcon,
  RocketIcon,
  ShieldIcon,
  ChatIcon,
  CodeIcon,
  DropletIcon,
  GearIcon,
  PencilIcon,
  SearchIcon,
  TriangleDownIcon,
  type IconComponent,
} from "@/components/ui/icons";

export const CLIENTS = [
  "Acafra UK",
  "SAATA",
  "ITA Group",
  "OnePlus Marketing",
  "Spacebase",
  "Five Pints",
  "Caribyte",
  "Yugma Ventures",
];

export const TECHNOLOGIES: { icon: IconComponent; name: string; description: string }[] = [
  { icon: DropletIcon, name: "Drupal", description: "Flexible, secure and scalable websites and applications." },
  { icon: AtomIcon, name: "React", description: "Modern, performant web applications with great user experiences." },
  { icon: Globe, name: "Gatsby", description: "Fast, accessible sites for content-driven experiences." },
  { icon: TriangleDownIcon, name: "CiviCRM", description: "Powerful tools for membership, fundraising and engagement." },
  { icon: GearIcon, name: "Consulting & Support", description: "Expert guidance and ongoing support for long-term success." },
];

export const HOME_PROCESS = [
  { icon: DropletIcon, title: "Drupal Development", description: "Flexible, secure and scalable websites" },
  { icon: AtomIcon, title: "React & Gatsby", description: "Modern, high-performance front ends" },
  { icon: TriangleDownIcon, title: "CiviCRM", description: "Build stronger communities" },
  { icon: ChatIcon, title: "Ongoing Support", description: "Reliable partnership for long-term success" },
];

export const PROCESS_STEPS = [
  { icon: SearchIcon, title: "Discover", description: "We understand your goals, users and challenges." },
  { icon: PencilIcon, title: "Design", description: "We shape the right solution with a focus on usability and impact." },
  { icon: CodeIcon, title: "Develop", description: "We build with modern, proven technologies and best practices." },
  { icon: GearIcon, title: "Support", description: "We provide ongoing support to keep your solutions secure and effective." },
];

export const ABOUT_VALUES = [
  { icon: Gem, title: "Craft", description: "We care about quality, paying attention to detail and building solutions that last." },
  { icon: Users, title: "Collaboration", description: "We work closely with our clients and each other — the best results come from shared ideas." },
  { icon: BulbIcon, title: "Clarity", description: "We value transparent communication, clear processes and honest advice." },
  { icon: ShieldIcon, title: "Commitment", description: "We are committed to your success, providing reliable support and long-term partnership." },
];

export const TEAM_VALUES = [
  { icon: Users, title: "Collaboration", description: "We listen, share ideas and work together to achieve better outcomes." },
  { icon: ShieldIcon, title: "Ownership", description: "We take responsibility, follow through and care about the impact of our work." },
  { icon: BookOpen, title: "Continuous learning", description: "We stay curious, embrace new technologies and keep growing as individuals and as a team." },
];

export const TEAM_PROCESS = [
  { icon: ChatIcon, title: "Understand", description: "We start with open conversations to understand your goals and challenges." },
  { icon: Users, title: "Plan together", description: "We define a clear approach and collaborate on the best way forward." },
  { icon: CodeIcon, title: "Build and iterate", description: "We develop, test and refine in close partnership, with regular updates." },
  { icon: RocketIcon, title: "Deliver and support", description: "We launch, provide ongoing support and continue to work with you as your needs evolve." },
];

export const SERVICE_ENGAGEMENT_MODELS = [
  {
    title: "Project delivery",
    description: "End-to-end delivery of websites, applications or specific features, from planning to launch.",
  },
  {
    title: "Ongoing support",
    description: "Continuous support and maintenance to keep your systems secure, up to date and performing well.",
  },
  {
    title: "Technical consulting",
    description: "Expert advice and technical guidance to help you solve challenges and plan for the future.",
  },
];

export const SERVICES_PROCESS = [
  { title: "Discover", description: "We take time to understand your goals, users and challenges." },
  { title: "Plan", description: "We define the scope, approach and roadmap together." },
  { title: "Build", description: "We design, develop and test your solution with regular feedback." },
  { title: "Launch & Grow", description: "We deploy and continue to support your success." },
];

export const SERVICES_FAQS = [
  {
    question: "How do you approach discovery and scope?",
    answer:
      "We start with a collaborative discovery phase to understand your goals, users, technical requirements and constraints. Together we define a clear scope, prioritise features and agree on a practical roadmap before any development begins.",
  },
  {
    question: "Which technologies do you work with?",
    answer:
      "We specialise in Drupal, React, Gatsby and CiviCRM, alongside modern tooling for integrations, hosting and performance.",
  },
  {
    question: "Do you work with organisations outside the UK?",
    answer:
      "Yes, we work with clients across the UK, USA and India, and are set up for remote-first collaboration across time zones.",
  },
  {
    question: "How do you provide ongoing support?",
    answer:
      "We offer flexible support and maintenance plans, with proactive monitoring, regular updates and a responsive team on hand.",
  },
];

export const CONTACT_FAQS = [
  {
    question: "How quickly will you respond to my enquiry?",
    answer:
      "We reply to every enquiry within one working day. For urgent support requests for existing clients, we respond faster.",
  },
  {
    question: "Do you work with small businesses and NGOs?",
    answer:
      "Yes, SMEs, NGOs and startups are at the core of who we work with, across the UK, USA and India.",
  },
  {
    question: "Can you take over an existing website?",
    answer:
      "Yes, we regularly take over support and development for existing Drupal and React websites.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes, every project can be followed by a flexible ongoing support and maintenance plan.",
  },
];

export const CONTACT_PROJECT_TYPES = [
  "Drupal",
  "React / Gatsby",
  "CiviCRM",
  "Web App",
  "Support",
  "Consulting",
];

export const CONTACT_BUDGET_RANGES = [
  "Under £5,000",
  "£5,000 – £15,000",
  "£15,000 – £40,000",
  "£40,000+",
  "Not sure yet",
];

export const CONTACT_TIMELINES = [
  "As soon as possible",
  "Within 1-3 months",
  "3-6 months",
  "Just exploring",
];

export const SITE = {
  name: "Krushna Web Works",
  tagline: "Web Development Agency",
  email: "krushnawebworks@gmail.com",
  locations: "UK · USA · India",
  description:
    "Drupal, React and open source solutions for SMEs, NGOs and startups across the UK, USA and India.",
  footerNote: "Building a more open and inclusive digital world.",
};
