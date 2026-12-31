import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";

export default function ServiceCard({
  service,
  highlighted = false,
}: {
  service: Service;
  highlighted?: boolean;
}) {
  const Icon = service.icon;

  return (
    <Link
      href={`/services/${service.slug}`}
      className={`group flex flex-col gap-4 rounded-2xl border p-6 transition-shadow hover:shadow-lg hover:shadow-primary-900/5 ${
        highlighted
          ? "border-transparent bg-gradient-to-br from-primary-700 to-primary-600 text-white"
          : "border-primary-50 bg-white"
      }`}
    >
      <div
        className={`flex size-11 items-center justify-center rounded-xl ${
          highlighted ? "bg-white/15 text-white" : "bg-primary-50 text-primary-600"
        }`}
      >
        <Icon className="size-5" strokeWidth={1.75} />
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <h3 className={`text-lg font-bold ${highlighted ? "text-white" : "text-ink-900"}`}>
          {service.title}
        </h3>
        <p
          className={`text-sm leading-relaxed ${
            highlighted ? "text-primary-50/90" : "text-ink-500"
          }`}
        >
          {service.shortDescription}
        </p>
      </div>
      <span
        className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
          highlighted ? "text-white" : "text-primary-600"
        }`}
      >
        Explore Service
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
