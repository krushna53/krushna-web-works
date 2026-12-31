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
  const base = tone === "dark" ? "text-primary-100" : "text-ink-300";
  const current = tone === "dark" ? "text-white" : "text-ink-700";
  const hover = tone === "dark" ? "hover:text-white" : "hover:text-primary-600";

  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${base}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link href={item.href} className={`transition-colors ${hover}`}>
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? `font-semibold ${current}` : undefined}>
                  {item.label}
                </span>
              )}
              {!isLast && <span>/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
