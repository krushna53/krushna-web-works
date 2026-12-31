import type { LucideIcon } from "lucide-react";
import { Users } from "lucide-react";

export default function CircleGraphic({
  icon: Icon = Users,
  label,
}: {
  icon?: LucideIcon;
  label?: string;
}) {
  return (
    <div className="relative flex h-72 w-full max-w-sm items-center justify-center sm:h-80">
      <div
        aria-hidden
        className="absolute inset-4 rounded-full border border-primary-200"
      />
      <div className="relative flex size-56 flex-col items-center justify-center gap-3 rounded-full bg-gradient-to-br from-primary-700 to-primary-500 text-white shadow-xl shadow-primary-900/20 sm:size-64">
        <Icon className="size-10" strokeWidth={1.25} />
        {label && (
          <span className="max-w-[9rem] text-center text-xs font-medium text-primary-50/90">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
