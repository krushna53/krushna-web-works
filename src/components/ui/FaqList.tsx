import { Plus } from "lucide-react";
import type { FaqItem } from "./FaqAccordion";

/** Questions in a single card; each row opens on click. */
export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="rounded-[18px] border border-line bg-white px-7 pt-2 pb-[13px] dark:bg-ink-800">
      {items.map(({ question, answer }) => (
        <details key={question} className="group border-b border-line last:border-b-0">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[15px] leading-[18px] font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
            {question}
            <Plus
              className="size-[18px] shrink-0 text-primary-600 transition-transform duration-200 group-open:rotate-45"
              strokeWidth={1.8}
            />
          </summary>
          <p className="pb-5 text-[15px] leading-6 text-ink-500">{answer}</p>
        </details>
      ))}
    </div>
  );
}
