import type { LucideIcon } from "lucide-react";
import { ImageIcon } from "lucide-react";

export default function PlaceholderGraphic({
  icon: Icon = ImageIcon,
  label = "Image placeholder",
  className = "",
  variant = "light",
}: {
  icon?: LucideIcon;
  label?: string;
  className?: string;
  variant?: "light" | "dark";
}) {
  const isDark = variant === "dark";
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 rounded-2xl ${
        isDark
          ? "bg-gradient-to-br from-primary-700 to-primary-500 text-white"
          : "bg-gradient-to-br from-primary-50 to-primary-100 text-primary-500"
      } ${className}`}
    >
      <Icon className="size-8" strokeWidth={1.5} />
      <span
        className={`text-xs font-medium ${isDark ? "text-primary-100" : "text-primary-400"}`}
      >
        {label}
      </span>
    </div>
  );
}
