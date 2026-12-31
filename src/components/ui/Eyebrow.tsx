export default function Eyebrow({
  children,
  tone = "primary",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "primary" | "light";
  className?: string;
}) {
  const toneClasses = tone === "light" ? "text-primary-200" : "text-primary-600";
  return (
    <p
      className={`text-xs font-bold tracking-[0.12em] uppercase ${toneClasses} ${className}`}
    >
      {children}
    </p>
  );
}
