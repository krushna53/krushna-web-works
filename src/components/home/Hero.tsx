"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import HeroMockup from "@/components/ui/HeroMockup";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: EASE },
  }),
};

export default function Hero() {
  return (
    <section className="bg-primary-50">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 pt-16 pb-24 sm:px-8 lg:grid-cols-[560fr_592fr] lg:gap-12 lg:px-12 lg:pt-20 lg:pb-24 min-[1440px]:px-[120px]">
        <div className="flex flex-col">
          <motion.p
            initial="hidden"
            animate="show"
            custom={0}
            variants={fadeUp}
            className="text-xs font-bold tracking-[1.6px] text-primary-600 uppercase"
          >
            Software consultancy for a brighter tomorrow
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="show"
            custom={0.1}
            variants={fadeUp}
            className="mt-3 text-[42px] leading-[48px] font-extrabold tracking-[-1px] text-ink-900 sm:text-[52px] sm:leading-[56px] sm:tracking-[-1.3px] lg:text-[60px] lg:leading-[65px] lg:tracking-[-1.5px]"
          >
            Your vision.
            <br />
            Our code.
            <br />
            <span className="text-primary-500">Real impact.</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            custom={0.2}
            variants={fadeUp}
            className="mt-[22px] max-w-[520px] text-[17px] leading-[27px] text-ink-500"
          >
            We build powerful digital solutions with Drupal, React, Gatsby and
            CiviCRM for SMEs, NGOs and startups across the UK, USA and India.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            custom={0.3}
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-[14px]"
          >
            <Button href="/contact" size="lg">
              Start a Project
            </Button>
            <Button href="/work" variant="secondary" size="lg">
              Explore Our Work
            </Button>
          </motion.div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <HeroMockup />
        </div>
      </div>
    </section>
  );
}
