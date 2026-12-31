import type { Metadata } from "next";
import { Mail, MapPin, Clock, Calendar, Globe, Send } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import HeroMockup from "@/components/ui/HeroMockup";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Badge from "@/components/ui/Badge";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";
import IconCircle from "@/components/ui/IconCircle";
import SplitIntro from "@/components/ui/SplitIntro";
import { ChatIcon } from "@/components/ui/icons";
import FaqAccordion from "@/components/ui/FaqAccordion";
import ContactForm from "@/components/contact/ContactForm";
import { CONTACT_FAQS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Krushna Web Works. Tell us about your project and we’ll get back to you within one working day.",
};

const INFO_CARDS = [
  {
    icon: Mail,
    label: "Email Us",
    value: SITE.email,
    note: "For project enquiries and support",
  },
  {
    icon: MapPin,
    label: "Where We Work",
    value: "UK · USA · India",
    note: "Remote-first, working across time zones",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 1 working day",
    note: "Monday to Friday",
  },
  {
    icon: Calendar,
    label: "Book a Call",
    value: "Free discovery call",
    note: "30 minutes, at a time that suits you",
  },
];

const NEXT_STEPS = [
  {
    title: "We review your message",
    description: "Our team reads every enquiry and gets back within one working day.",
  },
  {
    title: "Discovery call",
    description: "A short call to understand your goals, users and requirements.",
  },
  {
    title: "Proposal & plan",
    description: "A clear scope, timeline and estimate tailored to your project.",
  },
  {
    title: "Let’s build",
    description: "We start work and keep you updated at every step.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let’s talk about
            <br />
            <span className="text-primary-500">your next project.</span>
          </>
        }
        description="Whether you have a clear brief or just an idea, we’d love to hear from you. Tell us a little about what you need and we’ll get back to you within one working day."
        actions={
          <>
            <Button href="#form">Send a Message</Button>
            <Button href="#form" variant="secondary">
              Book a Call
            </Button>
          </>
        }
        graphic={
          <HeroMockup icon={Mail} topIcon={ChatIcon} rightIcon={Calendar} leftIcon={Send} />
        }
      />

      <Container className="relative -mt-12">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr]">
          {INFO_CARDS.map(({ icon, label, value, note }) => (
            <li
              key={label}
              className="flex items-center gap-4 rounded-[18px] border border-line bg-white p-6 shadow-[0_24px_50px_rgba(16,42,67,0.08)] dark:bg-ink-800"
            >
              <IconCircle icon={icon} className="bg-primary-200 text-primary-600" />
              <div className="min-w-0">
                <p className="text-[13px] leading-[19.5px] text-ink-500 uppercase">{label}</p>
                <p className="pt-1 text-[13.5px] sm:text-[15px] leading-[18px] font-bold break-words text-ink-900">
                  {value}
                </p>
                <p className="pt-0.5 text-[13px] leading-[19.5px] text-ink-500">{note}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>

      <section id="form" className="scroll-mt-20 py-14 lg:py-[88px]">
        <Container className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
          <ContactForm />

          <div className="flex flex-col gap-6">
            <div className="rounded-[18px] border border-line bg-white p-6 sm:p-8 sm:pb-9 dark:bg-ink-800">
              <Eyebrow>What happens next</Eyebrow>
              <h3 className="pt-3 text-[21px] leading-[25px] font-bold text-ink-900">
                From hello to launch
              </h3>
              <ol className="flex flex-col gap-5 pt-[22px]">
                {NEXT_STEPS.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-primary-600 text-sm leading-[17px] font-bold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-[15px] leading-[18px] font-bold text-ink-900">{step.title}</p>
                      <p className="pt-1 text-[13px] leading-[19.5px] text-ink-500">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="theme-locked rounded-[18px] bg-[linear-gradient(135deg,#004e94_0%,#0062b8_55%,#009bd8_100%)] p-6 sm:p-8">
              <Eyebrow tone="light">Prefer to talk?</Eyebrow>
              <h3 className="pt-3 text-[21px] leading-[25px] font-bold text-white">
                Book a free 30-minute discovery call
              </h3>
              <p className="pt-2.5 pb-[22px] text-[15px] leading-6 text-primary-200">
                Pick a time that works for you and we’ll walk through your ideas together.
              </p>
              <Button href="#form" variant="ghost-dark">
                Book a Call
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-primary-50 py-14 lg:py-[88px]">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[72px]">
          <div>
            <Eyebrow>Where we work</Eyebrow>
            <h2 className="pt-3 text-[28px] leading-[34px] font-extrabold tracking-[-0.5px] text-ink-900 sm:text-[38px] sm:leading-[44.8px] sm:tracking-[-0.8px]">
              Working with clients across the UK, USA and India.
            </h2>
            <p className="pt-[18px] text-base leading-relaxed text-ink-500 sm:text-[17px] sm:leading-[27.2px]">
              We’re a remote-first team, so wherever you are, we’ll find a time that works. Most
              of our collaboration happens over video calls, shared boards and regular check-ins.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-[26px]">
              <Badge>United Kingdom</Badge>
              <Badge>United States</Badge>
              <Badge>India</Badge>
            </div>
          </div>
          <PlaceholderGraphic
            icon={Globe}
            label="Map / location illustration"
            className="h-[240px] w-full rounded-[24px] sm:h-[360px]"
          />
        </Container>
      </section>

      <section className="py-14 lg:pt-[88px] lg:pb-[100px]">
        <Container>
          <SplitIntro
            eyebrow="Frequently asked questions"
            title="Before you get in touch"
            description="Can’t find what you’re looking for? Send us a message and we’ll help."
            asideClassName="lg:w-[380px]"
          />
          <div className="pt-11">
            <FaqAccordion items={CONTACT_FAQS} />
          </div>
        </Container>
      </section>
    </>
  );
}
