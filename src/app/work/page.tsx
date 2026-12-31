import type { Metadata } from "next";
import { Monitor } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Badge from "@/components/ui/Badge";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";
import SectionIntro from "@/components/ui/SectionIntro";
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
            <span className="text-primary-600">care and purpose.</span>
          </>
        }
        description="A selection of websites, platforms and CRM solutions we’ve designed, built and supported for SMEs, NGOs and startups."
        actions={
          <>
            <Button href="/contact">Start a Project</Button>
            <Button href="#gallery" variant="secondary">
              View Case Studies
            </Button>
          </>
        }
        graphic={
          <div className="flex w-full items-center justify-center lg:h-[420px]">
            <PlaceholderGraphic
              icon={Monitor}
              label="Project mockups collage"
              variant="dark"
              className="aspect-[520/380] w-full max-w-[520px] rounded-[24px]"
            />
          </div>
        }
      />

      <Container className="relative z-10 -mt-12">
        <dl className="grid grid-cols-2 overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_24px_50px_rgba(16,42,67,0.08)] lg:grid-cols-4 dark:bg-ink-800">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse items-center border-line p-[30px] text-center not-last:border-r max-lg:even:border-r-0 max-lg:nth-[-n+2]:border-b"
            >
              <dt className="text-sm leading-[17px] text-ink-500">{stat.label}</dt>
              <dd className="text-[40px] leading-[48px] font-extrabold text-primary-600">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>

      <section id="gallery" className="py-14 lg:py-[88px]">
        <Container>
          <SectionIntro eyebrow="Portfolio" title="Illustrative project gallery" />
          <ProjectGallery />
        </Container>
      </section>

      <section className="bg-primary-50 py-14 lg:py-[88px]">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[72px]">
          <PlaceholderGraphic
            icon={Monitor}
            label="Featured case study visual"
            variant="dark"
            className="aspect-[564/380] w-full rounded-[24px]"
          />
          <div>
            <Eyebrow>Featured Case Study</Eyebrow>
            <h2 className="pt-3 text-[28px] leading-[34px] font-extrabold tracking-[-0.5px] text-ink-900 sm:text-[38px] sm:leading-[44.8px] sm:tracking-[-0.8px]">
              From WordPress to a flexible React experience.
            </h2>
            <p className="pt-[18px] text-[17px] leading-[27.2px] text-ink-500">
              We migrated content to Contentful and built a custom React
              front-end — giving the team a flexible, future-ready platform
              with richer content and better performance.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-[22px]">
              {featured.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
            <Button href={`/work/${featured.slug}`} className="mt-7 w-fit">
              Read Case Study
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-14 lg:py-[88px]">
        <Container>
          <SectionIntro eyebrow="Our Clients" title="Trusted by organisations that care" />
          <div className="pt-11">
            <ClientsStrip />
          </div>
        </Container>
      </section>

      <Container className="pt-10 pb-20">
        <CtaBanner
          eyebrow="Have a project in mind?"
          title="Let’s create your next success story."
          description="Tell us about your goals and we’ll show you how we can help bring them to life."
          buttonLabel="Start a Project"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
