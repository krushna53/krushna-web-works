import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";

export default function ArrowLink({
  href,
  children,
  className = "text-primary-600",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-sm leading-[17px] font-bold ${className}`}
    >
      {children}
      <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  );
}
