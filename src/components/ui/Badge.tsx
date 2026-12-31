export default function Badge({
  children,
  tone = "primary",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "primary" | "dark" | "neutral";
  className?: string;
}) {
  const toneClasses = {
    primary: "bg-primary-200 text-primary-600 dark:text-primary-300",
    dark: "bg-white/15 text-white",
    neutral: "bg-primary-50 text-ink-700 border border-primary-100",
  }[tone];

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs leading-[15px] font-bold ${toneClasses} ${className}`}
    >
      {children}
    </span>
  );
}
