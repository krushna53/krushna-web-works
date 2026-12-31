"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export type FaqItem = {
  question: string;
  answer: string;
};

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-[14px] border border-line bg-white dark:bg-ink-800"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center gap-4 px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-200 text-[13px] leading-4 font-bold text-primary-600">
                {index + 1}
              </span>
              <span className="flex-1 text-base leading-[19px] font-semibold text-ink-900">
                {item.question}
              </span>
              <ChevronDown
                className={`size-[18px] shrink-0 text-ink-700 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <p className="px-6 pb-5 text-[15px] leading-6 text-ink-500 sm:pl-[66px]">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
