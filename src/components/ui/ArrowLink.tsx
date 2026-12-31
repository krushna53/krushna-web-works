import type { ReactNode } from "react";
import SmartLink from "@/components/ui/SmartLink";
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
    <SmartLink
      href={href}
      className={`group inline-flex items-center gap-1.5 text-sm leading-[17px] font-bold ${className}`}
    >
      {children}
      <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
    </SmartLink>
  );
}
