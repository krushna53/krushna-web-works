import type { Metadata } from "next";
import { Layers } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import HeroMockup from "@/components/ui/HeroMockup";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import ServiceCard from "@/components/cards/ServiceCard";
import FaqAccordion from "@/components/ui/FaqAccordion";
import CtaBanner from "@/components/ui/CtaBanner";
import { SERVICES } from "@/data/services";
import { SERVICE_ENGAGEMENT_MODELS, SERVICES_PROCESS, SERVICES_FAQS } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Drupal development, front-end engineering, web applications, consulting, support and CiviCRM services for SMEs, NGOs and startups.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Tailored services for meaningful impact"
        title="The expertise behind your next big idea."
        description="From powerful websites to complex applications, we help organisations turn ideas into secure, scalable and user-friendly digital solutions."
        actions={<Button href="#services">Explore Our Services</Button>}
        graphic={<HeroMockup icon={<Layers className="size-full" strokeWidth={1.6} />} />}
      />

      <section id="services" className="py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex flex-col gap-3">
              <Eyebrow>What We Do</Eyebrow>
              <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
                Our Services
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-500">
              Specialist expertise, practical solutions and ongoing support to
              help SMEs, NGOs and startups in the UK, USA and India make the
              most of open source technology.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.slug} service={service} highlighted={index === 0} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-primary-50/50 py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex flex-col gap-3">
              <Eyebrow>Flexible Engagement</Eyebrow>
              <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
                Built around your needs.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-500">
              Every organisation is different. We offer flexible ways of
              working to match your goals, resources and timelines.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {SERVICE_ENGAGEMENT_MODELS.map(({ title, description }) => (
              <div key={title} className="rounded-2xl bg-white p-6">
                <h3 className="font-bold text-ink-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col gap-10">
          <Eyebrow>How We Work</Eyebrow>
          <h2 className="-mt-6 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            A clear and collaborative process.
          </h2>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {SERVICES_PROCESS.map(({ title, description }, index) => (
              <div key={title} className="flex flex-col gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="font-bold text-ink-900">{title}</h3>
                <p className="text-sm leading-relaxed text-ink-500">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex flex-col gap-3">
              <Eyebrow>Frequently Asked Questions</Eyebrow>
              <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
                Your questions, answered.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-500">
              If you have a question that isn&apos;t covered here, feel free
              to get in touch and we&apos;ll be happy to help.
            </p>
          </div>
          <FaqAccordion items={SERVICES_FAQS} />
        </Container>
      </section>

      <Container className="pb-20">
        <CtaBanner
          eyebrow="Ready to get started?"
          title="Tell us what you're building."
          description="Whether you have a clear plan or just an idea, we'd love to hear from you and explore how we can help."
          buttonLabel="Start an Enquiry"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
