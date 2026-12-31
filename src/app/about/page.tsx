import type { Metadata } from "next";
import { Users } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CircleGraphic from "@/components/ui/CircleGraphic";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import IconCircle from "@/components/ui/IconCircle";
import { EyeIcon, TargetIcon } from "@/components/ui/icons";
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

const PURPOSE = [
  {
    icon: TargetIcon,
    eyebrow: "Our Mission",
    title: "Digital for a positive tomorrow.",
    description:
      "To help purpose-driven organisations use technology effectively, creating digital solutions that are practical, inclusive and built to make a positive difference.",
  },
  {
    icon: EyeIcon,
    eyebrow: "Our Vision",
    title: "A more open and connected world.",
    description:
      "To be a trusted digital partner for organisations that care, enabling them to work smarter, reach further and create greater social and economic impact.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Krushna Web Works"
        title="Small team. Shared ambition. Thoughtful digital work."
        description="We are Krushna Web Works, a software consultancy helping organisations build reliable, effective and purposeful digital solutions with Drupal, React and more."
        actions={<Button href="/contact">Get in touch</Button>}
        graphic={
          <CircleGraphic
            icon={Users}
            label="Hero image — team climbing"
            caption={
              <>
                People · Technology
                <br />
                Greater Possibilities
              </>
            }
          />
        }
      />

      <section className="py-14 lg:py-[88px]">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[72px]">
          <PlaceholderGraphic
            icon={Users}
            label="Illustrative image — team at work"
            className="aspect-[564/380] w-full rounded-[24px]"
          />
          <div>
            <div className="flex items-center gap-2.5">
              <span aria-hidden className="h-[3px] w-7 bg-primary-500" />
              <Eyebrow>About Krushna Web Works</Eyebrow>
            </div>
            <h2 className="pt-3 text-[28px] leading-[34px] font-extrabold tracking-[-0.5px] text-ink-900 sm:text-[38px] sm:leading-[44.8px] sm:tracking-[-0.8px]">
              Your committed
              <br />
              digital partner.
            </h2>
            <p className="pt-[18px] text-[17px] leading-[27.2px] text-ink-500">
              Krushna Web Works is a software consultancy that designs,
              develops and supports digital solutions for SMEs, NGOs and
              startups in the UK, USA and India. We work end-to-end across
              Drupal CMS, React and Gatsby.
            </p>
            <p className="pt-3.5 text-[17px] leading-[27.2px] text-ink-500">
              We combine technical expertise with a practical, collaborative
              approach, helping you turn ideas into solutions that support
              your goals and create long-term value.
            </p>
          </div>
        </Container>
      </section>

      <section className="pb-14 lg:pb-[88px]">
        <Container className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PURPOSE.map(({ icon, eyebrow, title, description }) => (
            <div
              key={title}
              className="flex flex-col gap-6 rounded-[18px] bg-primary-50 p-7 sm:flex-row sm:p-9"
            >
              <IconCircle icon={icon} size="md" />
              <div>
                <Eyebrow>{eyebrow}</Eyebrow>
                <h3 className="pt-3 text-[21px] leading-[25px] font-bold text-ink-900">
                  {title}
                </h3>
                <p className="pt-3 text-[15px] leading-6 text-ink-500">{description}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-14 lg:py-[88px]">
        <Container>
          <SectionIntro
            eyebrow="Our Values"
            title="The principles that guide our work."
          />
          <div className="grid grid-cols-1 gap-6 pt-11 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_VALUES.map(({ icon, title, description }) => (
              <div
                key={title}
                className="rounded-[18px] border border-line bg-white p-[30px] dark:bg-ink-800"
              >
                <IconCircle icon={icon} />
                <h3 className="pt-[18px] text-[17px] leading-[21px] font-bold text-ink-900">
                  {title}
                </h3>
                <p className="pt-2 text-[15px] leading-6 text-ink-500">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-primary-50 py-14 lg:py-[88px]">
        <Container>
          <SectionIntro
            eyebrow="Our Process"
            title="A simple, collaborative approach."
          />
          <div className="grid grid-cols-1 gap-x-[66px] gap-y-10 pt-11 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map(({ icon, title, description }) => (
              <div key={title}>
                <IconCircle
                  icon={icon}
                  size="lg"
                  className="bg-primary-200 text-primary-600"
                />
                <h3 className="pt-[18px] text-[17px] leading-[21px] font-bold text-ink-900">
                  {title}
                </h3>
                <p className="pt-1.5 text-[15px] leading-6 text-ink-500">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 lg:py-[88px]">
        <Container>
          <SectionIntro
            eyebrow="Our Technology Expertise"
            title="Trusted technologies for lasting solutions."
            className="lg:max-w-none"
          />
          <div className="relative grid grid-cols-1 gap-x-5 gap-y-10 pt-11 sm:grid-cols-2 lg:grid-cols-5">
            <span
              aria-hidden
              className="absolute top-[86px] right-[10%] left-[10%] hidden h-0.5 bg-primary-200 lg:block"
            />
            {TECHNOLOGIES.map(({ icon, name, description }) => (
              <div key={name} className="relative flex flex-col items-center text-center">
                <IconCircle
                  icon={icon}
                  size="xl"
                  className="bg-primary-200 text-primary-600"
                />
                <h3 className="pt-3.5 pb-1 text-[17px] leading-[21px] font-bold text-ink-900">
                  {name === "Drupal" ? "Drupal CMS" : name}
                </h3>
                <p className="text-[13px] leading-[19.5px] text-ink-500">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-primary-50 py-14 lg:py-[88px]">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionIntro eyebrow="Our Team" title="A small, passionate team." />
            <p className="max-w-[440px] text-[15px] leading-6 text-ink-500">
              We are a close-knit team of designers, developers and
              consultants who care about doing meaningful work.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 pt-11 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </div>
        </Container>
      </section>

      <Container className="pt-10 pb-20">
        <CtaBanner
          eyebrow="Let’s talk"
          title="Let’s build something meaningful."
          description="Share your ideas and let’s explore how we can work together."
          buttonLabel="Contact Us"
          buttonHref="/contact"
        />
      </Container>
    </>
  );
}
