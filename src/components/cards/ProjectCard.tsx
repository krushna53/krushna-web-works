import type { Project } from "@/data/projects";
import Badge from "@/components/ui/Badge";
import ProjectVisual from "@/components/ui/ProjectVisual";
import { ArrowRightIcon } from "@/components/ui/icons";
import Link from "next/link";

export default function ProjectCard({
  project,
  href = `/work/${project.slug}`,
  badge = project.category,
  graphicLabel,
}: {
  project: Pick<Project, "title" | "shortDescription"> & Partial<Pick<Project, "slug" | "category" | "images">>;
  href?: string;
  badge?: string;
  graphicLabel?: string;
}) {
  return (
    <Link href={href} className="group block h-full">
      <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-white transition-all duration-200 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_18px_36px_-18px_rgba(16,42,67,0.22)] dark:bg-ink-800">
        <ProjectVisual
          image={project.images?.[0]}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          label={graphicLabel}
          className="h-[200px]"
        />
        <div className="flex flex-1 flex-col p-[22px]">
          <Badge tone="primary" className="w-fit">
            {badge}
          </Badge>
          <h3 className="pt-3 text-[17px] leading-[21px] font-bold text-ink-900">{project.title}</h3>
          <p className="pt-1.5 text-[15px] leading-[24px] text-ink-500">
            {project.shortDescription}
          </p>
          <span className="inline-flex items-center gap-1.5 pt-3.5 text-sm leading-[17px] font-bold text-primary-600">
            View Project
            <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
