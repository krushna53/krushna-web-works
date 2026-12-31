import type { ReactNode } from "react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

export default function PageHero({
  eyebrow,
  title,
  description,
  actions,
  graphic,
  extra,
  className = "bg-primary-50",
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  description: string;
  actions?: ReactNode;
  graphic: ReactNode;
  extra?: ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <Container className="flex flex-col items-center gap-12 pt-14 pb-20 lg:flex-row lg:justify-between lg:pt-20 lg:pb-24">
        <div className="w-full lg:max-w-[560px]">
          {typeof eyebrow === "string" ? <Eyebrow>{eyebrow}</Eyebrow> : eyebrow}
          <h1 className="pt-3 text-[38px] leading-[1.08] font-extrabold tracking-[-1px] text-ink-900 sm:text-[60px] sm:leading-[64.8px] sm:tracking-[-1.5px]">
            {title}
          </h1>
          <p className="max-w-[520px] pt-[22px] text-base leading-relaxed text-ink-500 sm:text-[17px] sm:leading-[27.2px]">
            {description}
          </p>
          {actions && <div className="flex flex-wrap gap-3.5 pt-8">{actions}</div>}
        </div>
        <div className="flex w-full max-w-[592px] shrink-0 justify-center lg:w-[49.4%] lg:shrink">
          {graphic}
        </div>
      </Container>
      {extra}
    </section>
  );
}
