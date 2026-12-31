import Link from "next/link";

export type Crumb = {
  label: string;
  href?: string;
};

export default function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: Crumb[];
  tone?: "light" | "dark";
}) {
  const base = tone === "dark" ? "text-ink-100" : "text-ink-500";
  const current = tone === "dark" ? "text-white" : "text-ink-900";
  const hover = tone === "dark" ? "hover:text-white" : "hover:text-primary-600";

  return (
    <nav aria-label="Breadcrumb" className={`text-[13px] leading-4 ${base}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link href={item.href} className={`transition-colors ${hover}`}>
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? `font-semibold ${current}` : undefined}>
                  {item.label}
                </span>
              )}
              {!isLast && <span aria-hidden className={tone === "dark" ? "opacity-60" : "text-ink-300"}>/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
