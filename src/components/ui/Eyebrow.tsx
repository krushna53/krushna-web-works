export default function Eyebrow({
  children,
  tone = "primary",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "primary" | "light";
  className?: string;
}) {
  const toneClasses = tone === "light" ? "text-primary-300" : "text-primary-600";
  return (
    <p
      className={`text-xs leading-[15px] font-bold tracking-[1.6px] uppercase ${toneClasses} ${className}`}
    >
      {children}
    </p>
  );
}
