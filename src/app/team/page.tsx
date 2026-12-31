import type { Metadata } from "next";
import { Users, Lightbulb } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CircleGraphic from "@/components/ui/CircleGraphic";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import SectionIntro from "@/components/ui/SectionIntro";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";
import TeamCard from "@/components/cards/TeamCard";
import CtaBanner from "@/components/ui/CtaBanner";
import { TEAM_MEMBERS } from "@/data/team";
import { TEAM_VALUES, TEAM_PROCESS } from "@/data/site";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the people behind the code — the team at Krushna Web Works.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title={
          <>
            Meet the people
            <br />
            <span className="text-primary-500">behind the code.</span>
          </>
        }
        description="A small, dedicated team working with purpose — building open, accessible and impactful digital solutions for SMEs, NGOs and startups across the UK, USA and India."
        actions={<Button href="/contact">Let&apos;s Work Together</Button>}
        graphic={<CircleGraphic icon={Users} label="Team illustration" />}
      />

      <section className="py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <Eyebrow>Our People</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              The team at Krushna Web Works
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-ink-500">
              A diverse mix of skills, perspectives and experiences, united by
              a belief in technology for positive change.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-primary-50/50 py-20">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <Eyebrow>— How We Work</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Different strengths.
              <br />
              <span className="text-primary-500">One shared standard.</span>
            </h2>
            <p className="text-base leading-relaxed text-ink-500">
              We bring together varied skills and backgrounds, but we are
              aligned by a shared commitment to quality, openness and
              meaningful work. Our team collaborates closely, supports each
              other and always keeps the bigger picture in mind.
            </p>
          </div>
          <PlaceholderGraphic icon={Lightbulb} label="Collaboration illustration" className="h-72 w-full" />
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col gap-10">
          <SectionIntro eyebrow="Our Values" title="What we stand for" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {TEAM_VALUES.map(({ icon: Icon, title, description }) => (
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

      <section className="pb-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <Eyebrow>Our Process</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Collaboration at every step.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-ink-500">
              From ideas to impact, we work closely with our clients and with
              each other.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {TEAM_PROCESS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex flex-col gap-3">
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

      <Container className="pb-20">
        <CtaBanner
          eyebrow="Get in Touch"
          title="Work with a team that cares."
          description="Whether you're a SME, NGO or startup, we'd love to hear about your ideas and explore how we can help."
          buttonLabel="Contact Us"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
