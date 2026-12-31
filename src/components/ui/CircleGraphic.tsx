import type { ReactNode } from "react";
import type { IconComponent } from "@/components/ui/icons";

/** Rounded hero artwork with a tilted outline and an optional caption. */
export default function CircleGraphic({
  icon: Icon,
  label,
  caption,
}: {
  icon: IconComponent;
  label: string;
  caption?: ReactNode;
}) {
  return (
    <div className="relative aspect-[540/420] w-full max-w-[540px]">
      <div className="absolute top-[4.76%] left-[11.11%] flex h-[90.48%] w-[77.78%] flex-col items-center justify-center gap-2.5 rounded-[190px] bg-gradient-to-br from-[#0a7fcc] to-[#004e94] text-white">
        <Icon className="size-10" strokeWidth={1.6} />
        <span className="text-[13px] leading-4 font-semibold">{label}</span>
      </div>
      <div
        aria-hidden
        className="absolute top-[16.67%] left-[1.85%] h-[66.67%] w-[96.3%] -rotate-[18deg] rounded-[190px] border-2 border-primary-500"
      />
      {caption && (
        <p className="absolute right-0 bottom-[7.14%] text-base leading-[27px] font-semibold text-primary-600 italic sm:-right-2.5 sm:text-lg sm:leading-[27px]">
          {caption}
        </p>
      )}
    </div>
  );
}
