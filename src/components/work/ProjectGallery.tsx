"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import ProjectCard from "@/components/cards/ProjectCard";
import { PROJECTS } from "@/data/projects";

const FILTERS: { label: string; value: string }[] = [
  { label: "All", value: "all" },
  { label: "Drupal", value: "drupal" },
  { label: "React / Gatsby", value: "react-gatsby" },
  { label: "CiviCRM", value: "civicrm" },
  { label: "Web Apps", value: "web-apps" },
  { label: "Support", value: "support" },
];

const PAGE_SIZE = 6;

export default function ProjectGallery() {
  const [active, setActive] = useState("all");

  const [limit, setLimit] = useState(PAGE_SIZE);

  const projects =
    active === "all" ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5 pt-7">
        {FILTERS.map((filter) => {
          const isActive = active === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => {
                setActive(filter.value);
                setLimit(PAGE_SIZE);
              }}
              className={`rounded-full border px-[18px] py-2.5 text-sm leading-[17px] font-semibold transition-colors ${
                isActive
                  ? "border-primary-600 bg-primary-600 text-white"
                  : "border-line text-ink-500 hover:border-primary-300 hover:text-primary-600"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <div className="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, limit).map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <div className="flex justify-center pt-10">
        {limit <= PAGE_SIZE || limit < projects.length ? (
          <Button variant="secondary" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
            Load more projects
          </Button>
        ) : (
          <p role="status" className="py-[15px] text-[15px] leading-[18px] text-ink-500">
            You’ve seen all our projects.
          </p>
        )}
      </div>
    </div>
  );
}
