"use client";

import { useState } from "react";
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

export default function ProjectGallery() {
  const [active, setActive] = useState("all");

  const projects =
    active === "all" ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === active);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-2.5">
        {FILTERS.map((filter) => {
          const isActive = active === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActive(filter.value)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? "bg-primary-600 text-white"
                  : "border border-primary-100 text-ink-500 hover:border-primary-300 hover:text-primary-600"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
