import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import HeroMockup from "@/components/ui/HeroMockup";
import FaqAccordion from "@/components/ui/FaqAccordion";
import CtaBanner from "@/components/ui/CtaBanner";
import ProjectCard from "@/components/cards/ProjectCard";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = PROJECTS.filter((project) =>
    service.relatedProjectSlugs.includes(project.slug)
  );

  return (
    <>
      <section className="bg-gradient-to-b from-primary-50 to-white">
        <Container className="pt-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />
        </Container>
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-8 pb-16 lg:grid-cols-2 lg:px-8 lg:pt-10">
          <div className="flex flex-col gap-5">
            <Eyebrow>{service.eyebrow}</Eyebrow>
            <h1 className="text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
              {service.heroTitle}
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-ink-500">
              {service.heroDescription}
            </p>
            <Button href="/contact" size="lg" className="w-fit">
              Discuss your project
            </Button>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
              {service.heroHighlights.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm font-medium text-ink-500"
                >
                  <CheckCircle2 className="size-4 text-primary-500" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex justify-center lg:justify-end">
            <HeroMockup
              icon={<service.icon className="size-full" strokeWidth={1.6} />}
            />
          </div>
        </div>
      </section>

      <section className="bg-primary-50/50 py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <Eyebrow>{service.deliverEyebrow}</Eyebrow>
            <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              {service.deliverTitle}
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-ink-500">
              {service.deliverDescription}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex flex-col gap-3 rounded-2xl border border-primary-50 bg-white p-6"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <Icon className="size-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-bold text-ink-900">{title}</h3>
                <p className="text-sm leading-relaxed text-ink-500">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <Eyebrow>Our Technical Approach</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              {service.approachTitle}
            </h2>
            <p className="text-base leading-relaxed text-ink-500">
              {service.approachDescription}
            </p>
            <ul className="mt-2 flex flex-col gap-2.5">
              {service.approachPoints.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-sm text-ink-700">
                  <CheckCircle2 className="size-4 shrink-0 text-primary-600" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-primary-700 p-6 sm:p-8">
            <div className="rounded-xl bg-ink-900 p-5 font-mono text-[13px] leading-relaxed">
              <div className="mb-3 flex gap-1.5">
                <span className="size-2.5 rounded-full bg-accent-red" />
                <span className="size-2.5 rounded-full bg-accent-yellow" />
                <span className="size-2.5 rounded-full bg-accent-green" />
              </div>
              {service.codeSnippet.map((line, index) => (
                <p key={index} className="text-primary-100/90">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-8">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <Eyebrow>Our Delivery Process</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              A clear and collaborative approach.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-ink-500">
              We keep things simple, transparent and focused on your goals.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {["Discover", "Plan", "Build", "Launch & support"].map((title, index) => (
              <div key={title} className="flex flex-col gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="font-bold text-ink-900">{title}</h3>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {relatedProjects.length > 0 && (
        <section className="py-20">
          <Container className="flex flex-col gap-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-3">
                <Eyebrow>Concept Previews</Eyebrow>
                <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
                  Illustrative preview
                </h2>
                <p className="text-sm text-ink-500">
                  Examples of {service.title.toLowerCase()} projects we&apos;ve delivered. This is an illustrative preview.
                </p>
              </div>
              <Button href="/work" variant="secondary">
                View all work
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="bg-primary-50/50 py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <Eyebrow>Frequently Asked Questions</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Your {service.title.toLowerCase()} questions, answered.
            </h2>
          </div>
          <FaqAccordion items={service.faqs} />
        </Container>
      </section>

      <Container className="py-20">
        <CtaBanner
          eyebrow="Let's build something great"
          title={`Discuss your ${service.title.toLowerCase()} project`}
          description="Whether you've got a clear brief or just an idea, we'd love to hear from you."
          buttonLabel="Discuss your project"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
