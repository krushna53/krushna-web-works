import Container from "@/components/ui/Container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import HomeTeamCard from "@/components/home/HomeTeamCard";
import ArrowLink from "@/components/ui/ArrowLink";
import { TEAM_MEMBERS } from "@/data/team";

export default function TeamPreview() {
  return (
    <section className="py-[88px]">
      <Container className="flex flex-col">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[720px]">
            <p className="text-xs leading-[15px] font-bold tracking-[1.6px] text-primary-600 uppercase">
              Our Team
            </p>
            <h2 className="mt-3 text-[32px] leading-[38px] font-extrabold tracking-[-0.6px] text-ink-900 sm:text-[38px] sm:leading-[44.8px] sm:tracking-[-0.8px]">
              A passionate and experienced team
            </h2>
            <p className="mt-3 max-w-[620px] text-[17px] leading-[27.2px] text-ink-500">
              Our diverse team brings together technical expertise, creative
              problem-solving and a shared commitment to meaningful impact.
            </p>
          </div>
          <ArrowLink href="/team">Meet Our Team</ArrowLink>
        </Reveal>

        <StaggerGroup className="mt-11 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <StaggerItem key={member.name}>
              <HomeTeamCard member={member} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
