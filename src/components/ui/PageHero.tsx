import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";

export default function PageHero({
  eyebrow,
  title,
  description,
  actions,
  graphic,
  extra,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  actions?: ReactNode;
  graphic: ReactNode;
  extra?: ReactNode;
}) {
  return (
    <section className="bg-gradient-to-b from-primary-50 to-white">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-14 pb-16 lg:grid-cols-2 lg:px-8 lg:pt-20">
        <div className="flex flex-col gap-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            {title}
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-ink-500">
            {description}
          </p>
          {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
        </div>
        <div className="flex justify-center lg:justify-end">{graphic}</div>
      </div>
      {extra}
    </section>
  );
}
