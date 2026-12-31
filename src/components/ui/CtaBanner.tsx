"use client";

import { motion } from "framer-motion";
import Button from "./Button";

export default function CtaBanner({
  eyebrow,
  title,
  description,
  buttonLabel,
  buttonHref,
}: {
  eyebrow: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="theme-locked relative overflow-hidden rounded-[24px] px-8 py-12 sm:px-16 sm:py-14"
      style={{
        backgroundImage:
          "linear-gradient(115deg, #004e94 0%, #0062b8 55%, #009bd8 100%)",
      }}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-[120px] left-[58.3%] size-[220px] rounded-full bg-white/[0.06]"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[140px] left-[80%] size-[300px] rounded-full border-[40px] border-white/[0.16]"
      />
      <div className="relative flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div className="flex max-w-[820px] flex-col">
          <p className="text-xs leading-[15px] font-bold tracking-[1.6px] text-primary-300 uppercase">
            {eyebrow}
          </p>
          <h2 className="pt-3 text-[28px] leading-[34px] font-extrabold tracking-[-0.5px] text-white sm:text-[38px] sm:leading-[44.8px] sm:tracking-[-0.8px]">
            {title}
          </h2>
          <p className="max-w-[560px] pt-2.5 text-base leading-[25.6px] text-[#d8ecfa]">
            {description}
          </p>
        </div>
        <Button href={buttonHref} variant="ghost-dark" className="shrink-0">
          {buttonLabel}
        </Button>
      </div>
    </motion.section>
  );
}
