import { ArrowRightIcon } from "@/components/ui/icons";
import SmartLink from "@/components/ui/SmartLink";
import type { Service } from "@/data/services";

export default function HomeServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <SmartLink href={`/services/${service.slug}`} className="group block h-full">
      <div className="flex h-full items-center gap-[18px] rounded-[18px] border border-line bg-white p-6 transition-all duration-200 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_16px_32px_-18px_rgba(16,42,67,0.2)] dark:bg-ink-800">
        <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600">
          <Icon className="size-[22px]" strokeWidth={1.75} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h3 className="text-[17px] leading-[21px] font-bold text-ink-900">{service.title}</h3>
          <p className="text-[13px] leading-[19.5px] text-ink-500">
            {service.shortDescription}
          </p>
        </div>
        <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full border border-line text-primary-600 transition-colors duration-200 group-hover:border-primary-600 group-hover:bg-primary-600 group-hover:text-white">
          <ArrowRightIcon className="size-[14px]" />
        </span>
      </div>
    </SmartLink>
  );
}
