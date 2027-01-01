import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChartNoAxesColumn, Database, FileText, Globe, Monitor, Users } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Container from "@/components/ui/Container";
import CtaBanner from "@/components/ui/CtaBanner";
import Eyebrow from "@/components/ui/Eyebrow";
import IconCircle from "@/components/ui/IconCircle";
import ProjectVisual from "@/components/ui/ProjectVisual";
import SectionIntro from "@/components/ui/SectionIntro";
import Link from "next/link";
import { ArrowRightIcon, BoltIcon, CodeIcon } from "@/components/ui/icons";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

const OUTCOME_ICONS = [FileText, BoltIcon, ChartNoAxesColumn];
const CARD_HEADING = "pt-3 text-[24px] leading-[30px] font-extrabold tracking-[-0.5px] text-ink-900 sm:text-[28px] sm:leading-[34px]";
const CARD_TEXT = "pt-3 text-base leading-relaxed text-ink-500 sm:text-[17px] sm:leading-[27.2px]";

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

  const facts = [
    { icon: Database, title: "Scope", value: project.scope },
    { icon: CodeIcon, title: "Stack", value: project.stack },
    { icon: Users, title: "Client", value: project.client },
    ...(project.timeline
      ? [{ icon: ChartNoAxesColumn, title: "Timeline", value: project.timeline }]
      : []),
  ];

  return (
    <>
      <section className="bg-[linear-gradient(148deg,#102a43,#0062b8)]">
        <Container className="flex flex-col items-center gap-12 pt-14 pb-[72px] lg:flex-row lg:justify-between">
          <div className="w-full lg:max-w-[560px]">
            <Breadcrumbs
              tone="dark"
              items={[
                { label: "Home", href: "/" },
                { label: "Work", href: "/work" },
                { label: project.breadcrumb ?? project.title },
              ]}
            />
            <p className="pt-7 text-xs leading-[15px] font-bold tracking-[1.6px] text-[#009bd8] uppercase">
              {project.heroEyebrow}
            </p>
            <h1 className="pt-3 text-[38px] leading-[1.08] font-extrabold tracking-[-1px] text-white sm:text-[60px] sm:leading-[64.8px] sm:tracking-[-1.5px]">
              {project.headline ?? project.title}
            </h1>
            <div className="flex flex-wrap gap-2.5 pt-[26px]">
              {project.tags.map((tag) => (
                <Badge key={tag} tone="dark">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          <div className="flex w-full max-w-[592px] shrink-0 justify-center lg:w-[49.4%] lg:shrink">
            <div className="w-full max-w-[520px] rounded-[18px] border border-white/10 bg-[#183553] p-4">
              <ProjectVisual
                image={project.images?.[0]}
                sizes="(min-width: 640px) 486px, 90vw"
                preload
                icon={Monitor}
                label="Website screenshot"
                className="aspect-[486/302] w-full rounded-[10px]"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 lg:py-[88px]">
        <Container>
          <div className="grid grid-cols-1 gap-8 rounded-[18px] bg-primary-50 p-7 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
            <div>
              <Eyebrow>{project.heroEyebrow}</Eyebrow>
              <h2 className={CARD_HEADING}>Project overview</h2>
              <p className={CARD_TEXT}>{project.heroDescription}</p>
            </div>
            <dl className="grid grid-cols-1 content-start gap-6 sm:grid-cols-2">
              {facts.map(({ icon, title, value }) => (
                <div key={title} className="flex items-center gap-3.5">
                  <IconCircle icon={icon} size="xs" className="bg-primary-200 text-primary-600" />
                  <div>
                    <dt className="text-[15px] leading-[18px] font-bold text-ink-900">{title}</dt>
                    <dd className="text-[13px] leading-[19.5px] text-ink-500">{value}</dd>
                  </div>
                </div>
              ))}
              {project.liveUrl && (
                <div className="flex items-center gap-3.5">
                  <IconCircle icon={Globe} size="xs" className="bg-primary-200 text-primary-600" />
                  <div>
                    <dt className="text-[15px] leading-[18px] font-bold text-ink-900">Website</dt>
                    <dd className="text-[13px] leading-[19.5px]">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-primary-600 hover:underline"
                      >
                        {new URL(project.liveUrl).hostname}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </dd>
                  </div>
                </div>
              )}
            </dl>
          </div>
          <div className="grid grid-cols-1 gap-6 pt-6 md:grid-cols-2">
            {[
              { title: "The challenge", text: project.challenge },
              { title: "Our approach", text: project.approach },
            ].map(({ title, text }) => (
              <div
                key={title}
                className="rounded-[18px] border border-line bg-white p-7 sm:p-9 dark:bg-ink-800"
              >
                <Eyebrow>{title}</Eyebrow>
                <h3 className={CARD_HEADING}>{title}</h3>
                <p className={CARD_TEXT}>{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-14 lg:pb-[88px]">
        <Container>
          <SectionIntro eyebrow={project.heroEyebrow} title="Website design" />
          <div className="grid grid-cols-1 gap-6 pt-11 md:grid-cols-2">
            {["Homepage design", "Stories page design"].map((label, index) => (
              <ProjectVisual
                key={label}
                image={project.images?.[index]}
                sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
                icon={Monitor}
                label={label}
                className={`w-full rounded-[18px] ${project.images ? "aspect-[3/2] border border-line" : "h-72 lg:h-[440px]"}`}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-14 lg:pb-[88px]">
        <Container>
          <div className="grid grid-cols-1 gap-8 rounded-[18px] bg-primary-50 p-7 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
            <div>
              <Eyebrow>The Outcome</Eyebrow>
              <h2 className={CARD_HEADING}>The outcome</h2>
              <p className={CARD_TEXT}>{project.outcome}</p>
            </div>
            <ul className="flex flex-col gap-5">
              {project.outcomePoints.map(({ title, description }, index) => (
                <li key={title} className="flex items-center gap-3.5">
                  <IconCircle
                    icon={OUTCOME_ICONS[index % OUTCOME_ICONS.length]}
                    size="2xs"
                    className="bg-primary-200 text-primary-600"
                  />
                  <div>
                    <p className="text-[15px] leading-[18px] font-bold text-ink-900">{title}</p>
                    <p className="text-[13px] leading-[19.5px] text-ink-500">{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="pb-6">
        <Container>
          <Link href={`/work/${nextProject.slug}`} className="group block">
            <div className="flex items-center gap-5 rounded-[18px] bg-primary-50 p-5 sm:gap-7">
              <ProjectVisual
                image={nextProject.images?.[0]}
                sizes="220px"
                label="Next project"
                className="h-24 w-28 shrink-0 rounded-[12px] sm:h-[120px] sm:w-[220px]"
              />
              <div className="flex-1">
                <p className="text-[13px] leading-[19.5px] text-ink-500">Next project</p>
                <h3 className="text-[17px] leading-[21px] font-bold text-ink-900 sm:text-[21px] sm:leading-[25px]">
                  {nextProject.headline ?? nextProject.title}
                </h3>
              </div>
              <ArrowRightIcon className="size-6 text-primary-600 transition-transform group-hover:translate-x-1 sm:size-7" />
            </div>
          </Link>
        </Container>
      </section>

      <Container className="pt-10 pb-20">
        <CtaBanner
          eyebrow={project.heroEyebrow}
          title="Have a similar project in mind?"
          description="Let’s discuss how we can help you build a flexible, future-ready digital experience."
          buttonLabel="Get in touch"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
