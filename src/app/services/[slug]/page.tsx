import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, RefreshCw, Users } from "lucide-react";
import ProjectCard from "@/components/cards/ProjectCard";
import ArrowLink from "@/components/ui/ArrowLink";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import CodeCard from "@/components/ui/CodeCard";
import Container from "@/components/ui/Container";
import CtaBanner from "@/components/ui/CtaBanner";
import Eyebrow from "@/components/ui/Eyebrow";
import FaqList from "@/components/ui/FaqList";
import HeroMockup from "@/components/ui/HeroMockup";
import IconCircle from "@/components/ui/IconCircle";
import NumberedSteps from "@/components/ui/NumberedSteps";
import SectionIntro from "@/components/ui/SectionIntro";
import { ChatIcon } from "@/components/ui/icons";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { PROJECTS } from "@/data/projects";

const HIGHLIGHT_ICONS = [ChatIcon, Users, RefreshCw];

/** Puts each sentence of a heading on its own line. */
function sentenceLines(text: string) {
  return text.split(/(?<=\.) /).map((sentence) => (
    <span key={sentence} className="block">
      {sentence}
    </span>
  ));
}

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

  const topic = service.title.replace(/ Development$/, "");
  const topicTitle = service.title.replace(/ Development$/, " development");
  const steps = [
    { title: "Discover", description: "We learn about your goals, users and technical requirements." },
    { title: "Plan", description: "We define the solution, scope and timeline together." },
    { title: "Build", description: `Our ${topic === "Drupal" ? "Drupal " : ""}experts design, develop and test your solution.` },
    { title: "Launch & support", description: "We deploy, monitor and provide ongoing support to help you grow." },
  ];
  const previews =
    service.previews ??
    PROJECTS.filter((project) => service.relatedProjectSlugs.includes(project.slug)).map(
      (project) => ({
        badge: project.category as string,
        title: project.title,
        description: project.shortDescription,
        href: `/work/${project.slug}`,
      })
    );

  return (
    <>
      <Container className="pt-7">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />
      </Container>

      <section>
        <Container className="flex flex-col items-center gap-12 pt-14 pb-20 lg:flex-row lg:justify-between lg:pt-20 lg:pb-24">
          <div className="w-full lg:max-w-[560px]">
            <Eyebrow>{service.eyebrow}</Eyebrow>
            <h1 className="pt-3 text-[38px] leading-[1.08] font-extrabold tracking-[-1px] text-ink-900 sm:text-[60px] sm:leading-[64.8px] sm:tracking-[-1.5px]">
              {sentenceLines(service.heroTitle)}
            </h1>
            <p className="max-w-[520px] pt-[22px] text-base leading-relaxed text-ink-500 sm:text-[17px] sm:leading-[27.2px]">
              {service.heroDescription}
            </p>
            <div className="pt-8">
              <Button href="/contact">Discuss your project</Button>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-[33px]">
              {service.heroHighlights.map((point, index) => {
                const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length];
                return (
                  <li
                    key={point}
                    className="flex items-center gap-1.5 text-[13px] leading-4 text-ink-700"
                  >
                    <Icon className="size-4 text-primary-600" strokeWidth={1.8} />
                    {point}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex w-full max-w-[592px] shrink-0 justify-center lg:w-[49.4%] lg:shrink">
            <HeroMockup icon={service.icon} />
          </div>
        </Container>
      </section>

      <section className="bg-primary-50 py-14 lg:py-[88px]">
        <Container>
          <SectionIntro
            eyebrow={service.deliverEyebrow}
            title={service.deliverTitle}
            description={service.deliverDescription}
            className="max-w-[760px]"
          />
          <div className="grid grid-cols-1 gap-6 pt-11 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map(({ icon, title, description }) => (
              <div
                key={title}
                className="rounded-[18px] border border-line bg-white p-[30px] dark:bg-ink-800"
              >
                <IconCircle icon={icon} size="xs" className="bg-primary-200 text-primary-600" />
                <h3 className="pt-[18px] text-[17px] leading-[21px] font-bold text-ink-900">
                  {title}
                </h3>
                <p className="pt-2 text-[15px] leading-6 text-ink-500">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative">
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-1/2 bg-[#004e94] lg:block" />
        <Container className="relative grid grid-cols-1 items-center lg:min-h-[570px] lg:grid-cols-2">
          <div className="py-14 lg:py-24 lg:pr-10">
            <Eyebrow>Our Technical Approach</Eyebrow>
            <h2 className="pt-3 text-[28px] leading-[34px] font-extrabold tracking-[-0.5px] text-ink-900 sm:text-[38px] sm:leading-[44.8px] sm:tracking-[-0.8px]">
              {sentenceLines(service.approachTitle)}
            </h2>
            <p className="pt-[18px] text-base leading-relaxed text-ink-500 sm:text-[17px] sm:leading-[27.2px]">
              {service.approachDescription}
            </p>
            <ul className="flex flex-col gap-3.5 pt-[22px]">
              {service.approachPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-[15px] leading-[18px] text-ink-900"
                >
                  <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#0062b8] text-white">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="-mx-6 bg-[#004e94] px-6 py-14 lg:mx-0 lg:bg-transparent lg:py-0 lg:pr-0 lg:pl-[100px]">
            <CodeCard lines={service.codeSnippet} />
          </div>
        </Container>
      </section>

      <section className="py-14 lg:py-[88px]">
        <Container>
          <SectionIntro
            eyebrow="Our Delivery Process"
            title="A clear and collaborative approach"
            description="We keep things simple, transparent and focused on your goals."
          />
          <NumberedSteps steps={steps} />
        </Container>
      </section>

      {previews.length > 0 && (
        <section className="pb-14 lg:pb-[88px]">
          <Container>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionIntro
                eyebrow="Concept Previews"
                title="Illustrative preview"
                description={`Examples of ${topic} projects we’ve delivered. This is an illustrative preview.`}
              />
              <ArrowLink href="/work">View all work</ArrowLink>
            </div>
            <div className="grid grid-cols-1 gap-6 pt-11 sm:grid-cols-2 lg:grid-cols-3">
              {previews.map(({ badge, title, description, href }) => (
                <ProjectCard
                  key={title}
                  project={{ title, shortDescription: description }}
                  href={href}
                  badge={badge}
                  graphicLabel="Illustrative preview"
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="bg-primary-50 py-14 lg:py-[88px]">
        <Container className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[535fr_593fr] lg:gap-[72px]">
          <SectionIntro
            eyebrow="Frequently Asked Questions"
            title={`Your ${topicTitle} questions, answered`}
          />
          <FaqList items={service.faqs} />
        </Container>
      </section>

      <Container className="pt-10 pb-20">
        <CtaBanner
          eyebrow="Let’s build something great"
          title={`Discuss your ${topic} project`}
          description="Whether you’ve got a clear brief or just an idea, we’d love to hear from you."
          buttonLabel="Discuss your project"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
