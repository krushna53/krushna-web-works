"use client";

import type { ReactNode } from "react";
import { Code2, ImageIcon, Sun } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroMockup({
  icon = <Code2 className="size-full" strokeWidth={1.6} />,
}: {
  icon?: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[592px]"
      style={{ aspectRatio: "592 / 420" }}
    >
      {/* Decorative gradient circle */}
      <div
        className="absolute animate-float-slower rounded-full bg-gradient-to-br from-primary-500 to-primary-300"
        style={{ left: "63.5%", top: "2.4%", width: "25.3%", height: "35.7%" }}
      />

      {/* Main browser-style card */}
      <div
        className="absolute flex flex-col gap-[8%] rounded-[8.5%] bg-gradient-to-b from-primary-600 to-primary-700 p-[6.5%] shadow-2xl shadow-primary-900/25"
        style={{ left: "21.3%", top: "20.2%", width: "57.4%", height: "59.5%" }}
      >
        <div className="flex items-center gap-[6%]">
          <span className="aspect-square w-[8%] rounded-full bg-accent-red" />
          <span className="aspect-square w-[8%] rounded-full bg-accent-yellow" />
          <span className="aspect-square w-[8%] rounded-full bg-accent-green" />
        </div>
        <div className="flex flex-1 items-center gap-[10%]">
          <span className="flex aspect-square w-[31%] shrink-0 items-center justify-center rounded-[19%] bg-white">
            <span className="size-[55%] text-primary-600">{icon}</span>
          </span>
          <div className="flex flex-1 flex-col gap-[11%]">
            <span className="block h-[8%] w-full rounded-full bg-white/90" />
            <span className="block h-[8%] w-3/5 rounded-full bg-white/70" />
            <span className="block h-[8%] w-4/5 rounded-full bg-white/70" />
          </div>
        </div>
      </div>

      {/* Floating chip: code icon */}
      <motion.div
        className="absolute flex items-center justify-center rounded-[26%] bg-white shadow-lg shadow-primary-900/10 animate-float-slow"
        style={{ left: "11.1%", top: "16.7%", width: "10.5%", height: "14.8%" }}
      >
        <Code2 className="size-[38%] text-primary-600" strokeWidth={1.75} />
      </motion.div>

      {/* Floating chip: image icon */}
      <motion.div
        className="absolute flex items-center justify-center rounded-[26%] bg-white shadow-lg shadow-primary-900/10 animate-float-slow"
        style={{ left: "80.1%", top: "68.6%", width: "10.5%", height: "14.8%", animationDelay: "1.1s" }}
      >
        <ImageIcon className="size-[38%] text-primary-600" strokeWidth={1.75} />
      </motion.div>

      {/* Floating chip: sun icon (cyan) */}
      <motion.div
        className="absolute flex items-center justify-center rounded-[26%] bg-primary-500 shadow-lg shadow-primary-900/10 animate-float-slower"
        style={{ left: "16.2%", top: "75.7%", width: "10.5%", height: "14.8%", animationDelay: "0.5s" }}
      >
        <Sun className="size-[38%] text-white" strokeWidth={1.75} />
      </motion.div>
    </motion.div>
  );
}
