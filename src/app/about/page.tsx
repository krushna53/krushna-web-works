import type { Metadata } from "next";
import { Target, Eye, Users } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CircleGraphic from "@/components/ui/CircleGraphic";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import SectionIntro from "@/components/ui/SectionIntro";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";
import TeamCard from "@/components/cards/TeamCard";
import CtaBanner from "@/components/ui/CtaBanner";
import { ABOUT_VALUES, PROCESS_STEPS, TECHNOLOGIES } from "@/data/site";
import { TEAM_MEMBERS } from "@/data/team";

export const metadata: Metadata = {
  title: "About",
  description:
    "Krushna Web Works is a software consultancy that designs, develops and supports digital solutions for SMEs, NGOs and startups.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Krushna Web Works"
        title={
          <>
            Small team. Shared ambition.
            <br />
            Thoughtful digital work.
          </>
        }
        description="We are Krushna Web Works, a software consultancy helping organisations build reliable, effective and purposeful digital solutions with Drupal, React and more."
        actions={<Button href="/contact">Get in touch</Button>}
        graphic={<CircleGraphic icon={Users} label="Hero image — team climbing" />}
      />

      <section className="py-20">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <PlaceholderGraphic icon={Users} label="Illustrative image — team at work" className="h-80 w-full" />
          <div className="flex flex-col gap-4">
            <Eyebrow>— About Krushna Web Works</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Your committed digital partner.
            </h2>
            <p className="text-base leading-relaxed text-ink-500">
              Krushna Web Works is a software consultancy that designs,
              develops and supports digital solutions for SMEs, NGOs and
              startups in the UK, USA and India. We work end-to-end across
              Drupal CMS, React and Gatsby.
            </p>
            <p className="text-base leading-relaxed text-ink-500">
              We combine technical expertise with a practical, collaborative
              approach, helping you turn ideas into solutions that support
              your goals and create long-term value.
            </p>
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-2xl bg-primary-50/70 p-7">
            <div className="flex size-11 items-center justify-center rounded-xl bg-white text-primary-600">
              <Target className="size-5" strokeWidth={1.75} />
            </div>
            <Eyebrow>Our Mission</Eyebrow>
            <h3 className="text-xl font-bold text-ink-900">
              Digital for a positive tomorrow.
            </h3>
            <p className="text-sm leading-relaxed text-ink-500">
              To help purpose-driven organisations use technology
              effectively, creating digital solutions that are practical,
              inclusive and built to make a positive difference.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl bg-primary-50/70 p-7">
            <div className="flex size-11 items-center justify-center rounded-xl bg-white text-primary-600">
              <Eye className="size-5" strokeWidth={1.75} />
            </div>
            <Eyebrow>Our Vision</Eyebrow>
            <h3 className="text-xl font-bold text-ink-900">
              A more open and connected world.
            </h3>
            <p className="text-sm leading-relaxed text-ink-500">
              To be a trusted digital partner for organisations that care,
              enabling them to work smarter, reach further and create
              greater social and economic impact.
            </p>
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container className="flex flex-col gap-10">
          <SectionIntro
            eyebrow="Our Values"
            title="The principles that guide our work."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_VALUES.map(({ icon: Icon, title, description }) => (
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

      <section className="bg-primary-50/50 py-20">
        <Container className="flex flex-col gap-10">
          <SectionIntro
            eyebrow="Our Process"
            title="A simple, collaborative approach."
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex flex-col gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-white text-primary-600 shadow-sm">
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
        <Container className="flex flex-col gap-12">
          <SectionIntro
            eyebrow="Our Technology Expertise"
            title="Trusted technologies for lasting solutions."
            align="center"
          />
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-5">
            {TECHNOLOGIES.map(({ icon: Icon, name, description }) => (
              <div key={name} className="flex flex-col items-center gap-3 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                  <Icon className="size-6" strokeWidth={1.75} />
                </div>
                <h3 className="font-bold text-ink-900">{name}</h3>
                <p className="text-xs leading-relaxed text-ink-500">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-primary-50/50 py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex flex-col gap-3">
              <Eyebrow>Our Team</Eyebrow>
              <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
                A small, passionate team.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-500">
              We are a close-knit team of designers, developers and
              consultants who care about doing meaningful work.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-20">
        <CtaBanner
          eyebrow="Let's talk"
          title="Let's build something meaningful."
          description="Share your ideas and let's explore how we can work together."
          buttonLabel="Contact Us"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
