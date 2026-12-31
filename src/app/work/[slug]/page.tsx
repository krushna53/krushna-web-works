import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Layers, Code2, Users as UsersIcon, BarChart3, MonitorSmartphone, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Badge from "@/components/ui/Badge";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";
import CtaBanner from "@/components/ui/CtaBanner";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <>
      <section className="bg-gradient-to-r from-primary-800 via-primary-700 to-primary-600 pb-14">
        <Container className="pt-6">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Work", href: "/work" },
              { label: project.title },
            ]}
          />
        </Container>
        <Container className="grid grid-cols-1 items-center gap-10 pt-8 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-bold tracking-[0.12em] text-primary-200 uppercase">
              {project.heroEyebrow}
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {project.title === "WordPress to React Migration"
                ? "From WordPress to a flexible React experience."
                : project.title}
            </h1>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} tone="dark">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          <PlaceholderGraphic
            icon={MonitorSmartphone}
            label="Website screenshot"
            className="h-64 w-full"
          />
        </Container>
      </section>

      <section className="py-16">
        <Container className="flex flex-col gap-6 rounded-2xl bg-primary-50/70 p-8">
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-primary-600 uppercase">
              {project.heroEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-ink-900">Project overview</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-500">
              {project.heroDescription}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            <div className="flex items-start gap-3">
              <Layers className="size-5 shrink-0 text-primary-600" />
              <div>
                <p className="text-sm font-bold text-ink-900">Scope</p>
                <p className="text-xs text-ink-500">{project.scope}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Code2 className="size-5 shrink-0 text-primary-600" />
              <div>
                <p className="text-sm font-bold text-ink-900">Stack</p>
                <p className="text-xs text-ink-500">{project.stack}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <UsersIcon className="size-5 shrink-0 text-primary-600" />
              <div>
                <p className="text-sm font-bold text-ink-900">Client</p>
                <p className="text-xs text-ink-500">{project.client}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BarChart3 className="size-5 shrink-0 text-primary-600" />
              <div>
                <p className="text-sm font-bold text-ink-900">Timeline</p>
                <p className="text-xs text-ink-500">{project.timeline}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-primary-50 bg-white p-7">
            <Eyebrow>{project.heroEyebrow}</Eyebrow>
            <h3 className="mt-2 text-xl font-bold text-ink-900">The challenge</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">{project.challenge}</p>
          </div>
          <div className="rounded-2xl border border-primary-50 bg-white p-7">
            <Eyebrow>Our Approach</Eyebrow>
            <h3 className="mt-2 text-xl font-bold text-ink-900">Our approach</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">{project.approach}</p>
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container className="flex flex-col gap-8">
          <div>
            <Eyebrow>{project.heroEyebrow}</Eyebrow>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900">
              Website design
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <PlaceholderGraphic label="Homepage design" className="h-72 w-full" />
            <PlaceholderGraphic label="Stories page design" className="h-72 w-full" />
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="flex flex-col gap-6 rounded-2xl bg-primary-50/70 p-8">
            <div>
              <Eyebrow>The Outcome</Eyebrow>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900">
                The outcome
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-500">
                {project.outcome}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {project.outcomePoints.map(({ title, description }) => (
                <div key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700">
                    ✓
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink-900">{title}</p>
                    <p className="text-xs text-ink-500">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <a
            href={`/work/${nextProject.slug}`}
            className="group flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary-50/70 p-6 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-5">
              <PlaceholderGraphic label="Next project" className="h-20 w-28 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-ink-400">Next project</p>
                <p className="font-bold text-ink-900">
                  {nextProject.title === "WordPress to React Migration"
                    ? "Digital platform for sustainable travel"
                    : nextProject.title}
                </p>
              </div>
            </div>
            <ArrowRight className="size-5 text-ink-700 transition-transform group-hover:translate-x-1" />
          </a>
        </Container>
      </section>

      <Container className="pb-20">
        <CtaBanner
          eyebrow={project.heroEyebrow}
          title="Have a similar project in mind?"
          description="Let's discuss how we can help you build a flexible, future-ready digital experience."
          buttonLabel="Get in touch"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
