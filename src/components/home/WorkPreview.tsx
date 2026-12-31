import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import ProjectCard from "@/components/cards/ProjectCard";
import SmartLink from "@/components/ui/SmartLink";
import { PROJECTS } from "@/data/projects";

export default function WorkPreview() {
  const projects = PROJECTS.slice(0, 3);

  return (
    <section className="py-[88px]">
      <Container className="flex flex-col">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[501px]">
            <p className="text-xs font-bold tracking-[1.6px] text-primary-600 uppercase">
              Selected Work
            </p>
            <h2 className="mt-3 text-[32px] leading-[38px] font-extrabold tracking-[-0.6px] text-ink-900 sm:text-[38px] sm:leading-[45px] sm:tracking-[-0.8px]">
              Illustrative project previews
            </h2>
          </div>
          <SmartLink
            href="/work"
            className="group inline-flex items-center gap-1.5 text-sm font-bold text-primary-600"
          >
            View All Work
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </SmartLink>
        </Reveal>

        <StaggerGroup className="mt-11 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
