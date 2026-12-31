import type { IconComponent } from "@/components/ui/icons";

const SIZES = {
  "2xs": { box: "size-11", icon: "size-[19px]" },
  xs: { box: "size-12", icon: "size-5" },
  sm: { box: "size-[52px]", icon: "size-[22px]" },
  card: { box: "size-14", icon: "size-6" },
  md: { box: "size-[60px]", icon: "size-[26px]" },
  lg: { box: "size-16", icon: "size-[27px]" },
  xl: { box: "size-[84px]", icon: "size-9" },
};

export default function IconCircle({
  icon: Icon,
  size = "sm",
  className = "bg-primary-100 text-primary-600",
}: {
  icon: IconComponent;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full ${SIZES[size].box} ${className}`}
    >
      <Icon className={SIZES[size].icon} strokeWidth={1.8} />
    </span>
  );
}
