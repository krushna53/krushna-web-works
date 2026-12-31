import { ImageIcon, type IconComponent } from "@/components/ui/icons";

export default function PlaceholderGraphic({
  icon: Icon = ImageIcon,
  label = "Image placeholder",
  className = "",
  variant = "light",
}: {
  icon?: IconComponent;
  label?: string;
  className?: string;
  variant?: "light" | "dark";
}) {
  const isDark = variant === "dark";
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2.5 ${
        isDark
          ? "bg-gradient-to-br from-[#0a7fcc] to-[#004e94] text-white"
          : "bg-gradient-to-br from-primary-50 to-[#d3e9f7] dark:to-primary-200 text-primary-400"
      } ${className}`}
    >
      <Icon className="size-10" strokeWidth={1.5} />
      <span
        className={`text-[13px] leading-4 font-semibold ${isDark ? "text-white" : "text-primary-400"}`}
      >
        {label}
      </span>
    </div>
  );
}
