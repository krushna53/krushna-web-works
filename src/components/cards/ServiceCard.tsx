import type { Service } from "@/data/services";
import IconCircle from "@/components/ui/IconCircle";
import SmartLink from "@/components/ui/SmartLink";
import { ArrowRightIcon } from "@/components/ui/icons";

export default function ServiceCard({
  service,
  highlighted = false,
}: {
  service: Service;
  highlighted?: boolean;
}) {
  return (
    <SmartLink
      href={`/services/${service.slug}`}
      className={`group flex min-h-[300px] flex-col items-start rounded-[18px] p-8 transition-shadow hover:shadow-lg hover:shadow-primary-900/5 ${
        highlighted
          ? "bg-gradient-to-br from-[#0a7fcc] to-[#004e94] text-white"
          : "border border-line bg-white dark:bg-ink-800"
      }`}
    >
      <IconCircle
        icon={service.icon}
        size="card"
        className={`${
          highlighted ? "bg-white/[0.18] text-white" : "bg-primary-200 text-primary-600"
        }`}
      />
      <h3
        className={`pt-[22px] text-[21px] leading-[25px] font-bold ${highlighted ? "text-white" : "text-ink-900"}`}
      >
        {service.title}
      </h3>
      <p
        className={`pt-2 text-[15px] leading-6 ${highlighted ? "text-primary-100" : "text-ink-500"}`}
      >
        {service.shortDescription}
      </p>
      <span
        className={`mt-auto inline-flex items-center gap-1.5 pt-5 text-sm leading-[17px] font-bold ${
          highlighted ? "text-white" : "text-primary-600"
        }`}
      >
        Explore Service
        <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </SmartLink>
  );
}
