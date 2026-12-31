import { ArrowRight, ImageIcon } from "lucide-react";
import type { Project } from "@/data/projects";
import Badge from "@/components/ui/Badge";
import SmartLink from "@/components/ui/SmartLink";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <SmartLink href={`/work/${project.slug}`} className="group block h-full">
      <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-white transition-all duration-200 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_18px_36px_-18px_rgba(16,42,67,0.22)] dark:bg-ink-800">
        <div className="flex h-[200px] flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-50 to-primary-100">
          <ImageIcon className="size-10 text-primary-400" strokeWidth={1.5} />
          <span className="text-[13px] font-semibold text-primary-400">
            Image placeholder
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-[22px]">
          <Badge tone="primary" className="w-fit">
            {project.category}
          </Badge>
          <h3 className="text-[17px] font-bold text-ink-900">{project.title}</h3>
          <p className="flex-1 text-[15px] leading-[24px] text-ink-500">
            {project.shortDescription}
          </p>
          <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-primary-600">
            View Project
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </SmartLink>
  );
}
