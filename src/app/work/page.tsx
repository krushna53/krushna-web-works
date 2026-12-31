import type { Metadata } from "next";
import { MonitorSmartphone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import HeroMockup from "@/components/ui/HeroMockup";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Badge from "@/components/ui/Badge";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";
import ClientsStrip from "@/components/sections/ClientsStrip";
import CtaBanner from "@/components/ui/CtaBanner";
import ProjectGallery from "@/components/work/ProjectGallery";
import { getFeaturedProject } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A selection of websites, platforms and CRM solutions we've designed, built and supported for SMEs, NGOs and startups.",
};

const STATS = [
  { value: "120+", label: "Projects delivered" },
  { value: "10+", label: "Years of experience" },
  { value: "3", label: "Countries served" },
  { value: "95%", label: "Long-term clients" },
];

export default function WorkPage() {
  const featured = getFeaturedProject();

  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title={
          <>
            Projects built with
            <br />
            <span className="text-primary-500">care and purpose.</span>
          </>
        }
        description="A selection of websites, platforms and CRM solutions we've designed, built and supported for SMEs, NGOs and startups."
        actions={
          <>
            <Button href="/contact">Start a Project</Button>
            <Button href="#gallery" variant="secondary">
              View Case Studies
            </Button>
          </>
        }
        graphic={<HeroMockup icon={<MonitorSmartphone className="size-full" strokeWidth={1.6} />} />}
        extra={
          <div className="border-y border-primary-100/60 bg-white/60">
            <Container className="grid grid-cols-2 gap-6 py-8 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-extrabold text-primary-600">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium text-ink-400">{stat.label}</p>
                </div>
              ))}
            </Container>
          </div>
        }
      />

      <section id="gallery" className="py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <Eyebrow>Portfolio</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Illustrative project gallery
            </h2>
          </div>
          <ProjectGallery />
        </Container>
      </section>

      <section className="bg-primary-50/50 py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <PlaceholderGraphic
            icon={MonitorSmartphone}
            label="Featured case study visual"
            variant="dark"
            className="h-72 w-full"
          />
          <div className="flex flex-col gap-4">
            <Eyebrow>Featured Case Study</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              {featured.title === "WordPress to React Migration"
                ? "From WordPress to a flexible React experience."
                : featured.title}
            </h2>
            <p className="text-base leading-relaxed text-ink-500">
              {featured.approach}
            </p>
            <div className="flex flex-wrap gap-2">
              {featured.tags.map((tag) => (
                <Badge key={tag} tone="primary">
                  {tag}
                </Badge>
              ))}
            </div>
            <Button href={`/work/${featured.slug}`} className="mt-2 w-fit">
              Read Case Study
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <Eyebrow>Our Clients</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Trusted by organisations that care
            </h2>
          </div>
          <ClientsStrip />
        </Container>
      </section>

      <Container className="pb-20">
        <CtaBanner
          eyebrow="Have a project in mind?"
          title="Let's create your next success story."
          description="Tell us about your goals and we'll show you how we can help bring them to life."
          buttonLabel="Start a Project"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
