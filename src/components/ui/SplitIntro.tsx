import type { ReactNode } from "react";
import SectionIntro from "@/components/ui/SectionIntro";

/** Section heading on the left with supporting text aligned to the right. */
export default function SplitIntro({
  eyebrow,
  title,
  description,
  asideClassName = "lg:w-[440px]",
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  asideClassName?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <SectionIntro eyebrow={eyebrow} title={title} />
      <p className={`w-full text-[15px] leading-6 text-ink-500 ${asideClassName}`}>
        {description}
      </p>
    </div>
  );
}
