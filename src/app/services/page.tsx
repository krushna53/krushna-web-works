import type { Metadata } from "next";
import { FileText, Layers, RefreshCw, Users } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import HeroMockup from "@/components/ui/HeroMockup";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionIntro from "@/components/ui/SectionIntro";
import SplitIntro from "@/components/ui/SplitIntro";
import NumberedSteps from "@/components/ui/NumberedSteps";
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

const ENGAGEMENT_ICONS = [FileText, RefreshCw, Users];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Tailored services for meaningful impact"
        title="The expertise behind your next big idea."
        description="From powerful websites to complex applications, we help organisations turn ideas into secure, scalable and user-friendly digital solutions."
        actions={<Button href="#services">Explore Our Services</Button>}
        graphic={
          <div className="relative w-full max-w-[540px]">
            <HeroMockup icon={Layers} />
            <p className="absolute top-[9.5%] right-0 text-sm leading-[22px] font-semibold text-primary-600 italic sm:text-lg sm:leading-[22px]">
              Ideas · Expertise · Impact
            </p>
          </div>
        }
      />

      <section id="services" className="py-14 lg:py-[88px]">
        <Container>
          <SplitIntro
            eyebrow="What We Do"
            title="Our Services"
            description="Specialist expertise, practical solutions and ongoing support to help SMEs, NGOs and startups in the UK, USA and India make the most of open source technology."
          />
          <div className="grid grid-cols-1 gap-6 pt-11 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.slug} service={service} highlighted={index === 0} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-primary-50 py-14 lg:py-[88px]">
        <Container>
          <SplitIntro
            eyebrow="Flexible Engagement"
            title="Built around your needs."
            description="Every organisation is different. We offer flexible ways of working to match your goals, resources and timelines."
          />
          <div className="grid grid-cols-1 gap-6 pt-11 lg:grid-cols-3">
            {SERVICE_ENGAGEMENT_MODELS.map(({ title, description }, index) => {
              const Icon = ENGAGEMENT_ICONS[index];
              return (
                <div
                  key={title}
                  className="flex gap-5 rounded-[18px] border border-line bg-white p-[30px] dark:bg-ink-800"
                >
                  <Icon className="size-8 shrink-0 text-primary-600" strokeWidth={1.6} />
                  <div>
                    <h3 className="text-[17px] leading-[21px] font-bold text-ink-900">
                      {title}
                    </h3>
                    <p className="pt-1.5 text-[15px] leading-6 text-ink-500">{description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-14 lg:py-[88px]">
        <Container>
          <SectionIntro eyebrow="How We Work" title="A clear and collaborative process." />
          <NumberedSteps steps={SERVICES_PROCESS} />
        </Container>
      </section>

      <section className="pb-14 lg:pb-[100px]">
        <Container>
          <SplitIntro
            eyebrow="Frequently Asked Questions"
            title="Your questions, answered."
            description="If you have a question that isn’t covered here, feel free to get in touch and we’ll be happy to help."
            asideClassName="lg:w-[380px]"
          />
          <div className="pt-11">
            <FaqAccordion items={SERVICES_FAQS} />
          </div>
        </Container>
      </section>

      <Container className="pt-10 pb-20">
        <CtaBanner
          eyebrow="Ready to get started?"
          title="Tell us what you’re building."
          description="Whether you have a clear plan or just an idea, we’d love to hear from you and explore how we can help."
          buttonLabel="Start an Enquiry"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
