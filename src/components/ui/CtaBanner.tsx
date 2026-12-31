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
        className="pointer-events-none absolute -top-16 left-[46%] size-[220px] rounded-full bg-white/10"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -bottom-20 size-[300px] rounded-full border-[40px] border-white/10"
      />
      <div className="relative flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div className="flex max-w-[560px] flex-col gap-2.5">
          <p className="text-xs font-bold tracking-[1.6px] text-primary-200 uppercase">
            {eyebrow}
          </p>
          <h2 className="text-[28px] leading-[34px] font-extrabold tracking-[-0.5px] text-white sm:text-[38px] sm:leading-[45px] sm:tracking-[-0.8px]">
            {title}
          </h2>
          <p className="mt-1 text-base leading-[26px] text-primary-50/90">
            {description}
          </p>
        </div>
        <Button href={buttonHref} variant="ghost-dark" size="lg" className="shrink-0">
          {buttonLabel}
        </Button>
      </div>
    </motion.section>
  );
}
