"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";
import { isRouteEnabled } from "@/lib/links";

type Variant = "primary" | "secondary" | "outline-light" | "ghost-dark";
type Size = "md" | "lg";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-primary-600 text-white hover:bg-primary-700 focus-visible:outline-primary-600",
  secondary:
    "bg-white text-primary-600 border border-primary-600 hover:bg-primary-50 focus-visible:outline-primary-600 dark:bg-transparent dark:text-primary-400",
  "outline-light":
    "bg-transparent text-white border border-white/60 hover:bg-white/10 focus-visible:outline-white",
  "ghost-dark":
    "bg-white text-primary-600 hover:bg-primary-50 focus-visible:outline-white",
};

const SIZE_CLASSES: Record<Size, string> = {
  md: "px-[22px] py-[14px] text-[15px] leading-[18px]",
  lg: "px-7 py-[16px] text-[15px] leading-[18px]",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  showArrow?: boolean;
  className?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
  onClick?: never;
  type?: never;
};

type ButtonAsButton = CommonProps & {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
};

export default function Button(props: ButtonAsLink | ButtonAsButton) {
  const {
    children,
    variant = "primary",
    size = "md",
    showArrow = true,
    className = "",
  } = props;

  const classes = `group inline-flex items-center justify-center gap-2 rounded-[10px] font-bold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRightIcon
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.97 },
    transition: { duration: 0.15 },
  };

  if ("href" in props && props.href) {
    if (!isRouteEnabled(props.href)) {
      return (
        <span className={classes} aria-disabled="true">
          {content}
        </span>
      );
    }
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link href={props.href} className={classes}>
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={(props as ButtonAsButton).type ?? "button"}
      onClick={(props as ButtonAsButton).onClick}
      className={classes}
    >
      {content}
    </motion.button>
  );
}
