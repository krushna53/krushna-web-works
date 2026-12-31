import Link from "next/link";
import type { ReactNode } from "react";
import { isRouteEnabled } from "@/lib/links";

export default function SmartLink({
  href,
  className,
  children,
  "aria-label": ariaLabel,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}) {
  if (isRouteEnabled(href)) {
    return (
      <Link href={href} className={className} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <span className={className} aria-label={ariaLabel} aria-disabled="true">
      {children}
    </span>
  );
}
