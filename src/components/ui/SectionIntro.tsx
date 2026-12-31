import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";

export default function SectionIntro({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  const alignClasses = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  const headingColor = tone === "dark" ? "text-white" : "text-ink-900";
  const descColor = tone === "dark" ? "text-primary-100" : "text-ink-500";

  return (
    <div className={`flex max-w-[720px] flex-col gap-3 ${alignClasses} ${className}`}>
      <Eyebrow tone={tone === "dark" ? "light" : "primary"}>{eyebrow}</Eyebrow>
      <h2 className={`text-[28px] leading-[34px] font-extrabold tracking-[-0.5px] sm:text-[38px] sm:leading-[44.8px] sm:tracking-[-0.8px] ${headingColor}`}>
        {title}
      </h2>
      {description && (
        <p className={`max-w-[620px] text-base leading-relaxed sm:text-[17px] sm:leading-[27.2px] ${descColor}`}>{description}</p>
      )}
    </div>
  );
}
