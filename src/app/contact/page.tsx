import type { Metadata } from "next";
import { Mail, MapPin, Clock, Calendar, Globe } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import HeroMockup from "@/components/ui/HeroMockup";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Badge from "@/components/ui/Badge";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";
import FaqAccordion from "@/components/ui/FaqAccordion";
import ContactForm from "@/components/contact/ContactForm";
import { CONTACT_FAQS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Krushna Web Works. Tell us about your project and we'll get back to you within one working day.",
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
    title: "Let's build",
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
            Let&apos;s talk about
            <br />
            <span className="text-primary-500">your next project.</span>
          </>
        }
        description="Whether you have a clear brief or just an idea, we'd love to hear from you. Tell us a little about what you need and we'll get back to you within one working day."
        actions={
          <>
            <Button href="#form">Send a Message</Button>
            <Button href="#form" variant="secondary">
              Book a Call
            </Button>
          </>
        }
        graphic={<HeroMockup icon={<Mail className="size-full" strokeWidth={1.6} />} />}
        extra={
          <div className="border-y border-primary-100/60 bg-white/60">
            <Container className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
              {INFO_CARDS.map(({ icon: Icon, label, value, note }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 rounded-2xl bg-white p-5 shadow-sm shadow-primary-900/5"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.1em] text-ink-300 uppercase">
                      {label}
                    </p>
                    <p className="text-sm font-bold text-ink-900">{value}</p>
                    <p className="text-xs text-ink-400">{note}</p>
                  </div>
                </div>
              ))}
            </Container>
          </div>
        }
      />

      <section id="form" className="py-20">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
          <ContactForm />

          <div className="flex flex-col gap-6">
            <div className="rounded-2xl bg-primary-50/70 p-7">
              <Eyebrow>What Happens Next</Eyebrow>
              <h3 className="mt-2 text-xl font-bold text-ink-900">From hello to launch</h3>
              <ol className="mt-5 flex flex-col gap-5">
                {NEXT_STEPS.map((step, index) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-600 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink-900">{step.title}</p>
                      <p className="text-xs leading-relaxed text-ink-500">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-primary-700 to-primary-500 p-7 text-white">
              <p className="text-xs font-bold tracking-[0.1em] text-primary-100 uppercase">
                Prefer to talk?
              </p>
              <h3 className="mt-2 text-lg font-bold">
                Book a free 30-minute discovery call
              </h3>
              <p className="mt-2 text-sm text-primary-50/90">
                Pick a time that works for you and we&apos;ll walk through
                your ideas together.
              </p>
              <Button href="#form" variant="ghost-dark" className="mt-4 w-fit">
                Book a Call
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-primary-50/50 py-20">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <Eyebrow>Where We Work</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Working with clients across the UK, USA and India.
            </h2>
            <p className="text-base leading-relaxed text-ink-500">
              We&apos;re a remote-first team, so wherever you are, we&apos;ll
              find a time that works. Most of our collaboration happens over
              video calls, shared boards and regular check-ins.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Badge tone="primary">United Kingdom</Badge>
              <Badge tone="primary">United States</Badge>
              <Badge tone="primary">India</Badge>
            </div>
          </div>
          <PlaceholderGraphic icon={Globe} label="Map / location illustration" className="h-72 w-full" />
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex flex-col gap-3">
              <Eyebrow>Frequently Asked Questions</Eyebrow>
              <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
                Before you get in touch
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-500">
              Can&apos;t find what you&apos;re looking for? Send us a message
              and we&apos;ll help.
            </p>
          </div>
          <FaqAccordion items={CONTACT_FAQS} />
        </Container>
      </section>
    </>
  );
}
