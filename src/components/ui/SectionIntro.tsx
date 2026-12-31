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
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  const alignClasses = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  const headingColor = tone === "dark" ? "text-white" : "text-ink-900";
  const descColor = tone === "dark" ? "text-primary-100" : "text-ink-500";

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignClasses} ${className}`}>
      <Eyebrow tone={tone === "dark" ? "light" : "primary"}>{eyebrow}</Eyebrow>
      <h2 className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${headingColor}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-base leading-relaxed ${descColor}`}>{description}</p>
      )}
    </div>
  );
}
