import type { Metadata } from "next";
import { Users } from "lucide-react";
import { BulbIcon } from "@/components/ui/icons";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import IconCircle from "@/components/ui/IconCircle";
import SectionIntro from "@/components/ui/SectionIntro";
import PlaceholderGraphic from "@/components/ui/PlaceholderGraphic";
import TeamProfileCard from "@/components/cards/TeamProfileCard";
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
            <span className="text-primary-600">behind the code.</span>
          </>
        }
        description="A small, dedicated team working with purpose — building open, accessible and impactful digital solutions for SMEs, NGOs and startups across the UK, USA and India."
        actions={<Button href="/contact">Let’s Work Together</Button>}
        graphic={
          <div className="flex w-full items-center justify-center lg:h-[420px]">
            <PlaceholderGraphic
              icon={Users}
              label="Team illustration"
              className="aspect-[520/380] w-full max-w-[520px] rounded-[24px]"
            />
          </div>
        }
      />

      <section className="py-14 lg:py-[88px]">
        <Container>
          <SectionIntro
            eyebrow="Our People"
            title="The team at Krushna Web Works"
            description="A diverse mix of skills, perspectives and experiences, united by a belief in technology for positive change."
          />
          <div className="grid grid-cols-1 gap-6 pt-11 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <TeamProfileCard key={member.name} member={member} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-primary-50 py-14 lg:py-[88px]">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[72px]">
          <div>
            <div className="flex items-center gap-2.5">
              <span aria-hidden className="h-[3px] w-7 bg-primary-500" />
              <Eyebrow>How We Work</Eyebrow>
            </div>
            <h2 className="pt-3 text-[28px] leading-[34px] font-extrabold tracking-[-0.5px] text-ink-900 sm:text-[38px] sm:leading-[44.8px] sm:tracking-[-0.8px]">
              Different strengths.
              <br />
              <span className="text-primary-600">One shared standard.</span>
            </h2>
            <p className="pt-[18px] text-[17px] leading-[27.2px] text-ink-500">
              We bring together varied skills and backgrounds, but we are
              aligned by a shared commitment to quality, openness and
              meaningful work. Our team collaborates closely, supports each
              other and always keeps the bigger picture in mind.
            </p>
          </div>
          <PlaceholderGraphic
            icon={BulbIcon}
            label="Collaboration illustration"
            className="aspect-[564/360] w-full rounded-[24px]"
          />
        </Container>
      </section>

      <section className="py-14 lg:py-[88px]">
        <Container>
          <SectionIntro eyebrow="Our Values" title="What we stand for" />
          <div className="grid grid-cols-1 gap-6 pt-11 md:grid-cols-3">
            {TEAM_VALUES.map(({ icon, title, description }) => (
              <div
                key={title}
                className="flex gap-5 rounded-[18px] border border-line bg-white p-[30px] dark:bg-ink-800"
              >
                <IconCircle icon={icon} size="card" className="bg-primary-200 text-primary-600" />
                <div>
                  <h3 className="text-[17px] leading-[21px] font-bold text-ink-900">{title}</h3>
                  <p className="pt-1.5 text-[15px] leading-6 text-ink-500">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-14 lg:pb-[88px]">
        <Container>
          <SectionIntro
            eyebrow="Our Process"
            title="Collaboration at every step."
            description="From ideas to impact, we work closely with our clients and with each other."
          />
          <div className="grid grid-cols-1 gap-8 pt-11 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[66.7px]">
            {TEAM_PROCESS.map(({ icon, title, description }) => (
              <div key={title}>
                <IconCircle icon={icon} size="lg" className="bg-primary-200 text-primary-600" />
                <h3 className="pt-[18px] text-[17px] leading-[21px] font-bold text-ink-900">
                  {title}
                </h3>
                <p className="pt-1.5 text-[15px] leading-6 text-ink-500">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="pt-10 pb-20">
        <CtaBanner
          eyebrow="Get in Touch"
          title="Work with a team that cares."
          description="Whether you’re a SME, NGO or startup, we’d love to hear about your ideas and explore how we can help."
          buttonLabel="Contact Us"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
