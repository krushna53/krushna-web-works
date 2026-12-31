import { Reveal } from "@/components/motion/Reveal";
import { CodeIcon, GearIcon, ImageIcon, type IconComponent } from "@/components/ui/icons";

const CHIP =
  "absolute flex h-[14.76%] w-[11.48%] items-center justify-center rounded-[26%] shadow-[0_14px_30px_rgba(16,42,67,0.14)]";

/** Decorative browser mockup. Laid out on the 540×420 design box, scaled by percentages. */
export default function HeroMockup({
  icon: Icon = CodeIcon,
  topIcon: TopIcon = CodeIcon,
  rightIcon: RightIcon = ImageIcon,
  leftIcon: LeftIcon = GearIcon,
}: {
  icon?: IconComponent;
  topIcon?: IconComponent;
  rightIcon?: IconComponent;
  leftIcon?: IconComponent;
}) {
  return (
    <Reveal
      delay={0.15}
      className="relative aspect-[540/420] w-full max-w-[540px]"
    >
      <div className="absolute top-[2.38%] left-[64.81%] h-[35.71%] w-[27.78%] animate-float-slower rounded-full bg-gradient-to-br from-primary-500 to-[#7fd0f0]" />

      <div className="absolute top-[20.24%] left-[18.52%] h-[59.52%] w-[62.96%] rounded-[24px] bg-gradient-to-br from-[#0a7fcc] to-[#004e94] shadow-[0_30px_60px_rgba(0,98,184,0.28)]">
        <div className="absolute top-[8.8%] left-[6.47%] flex gap-[7px]">
          <span className="size-[11px] rounded-full bg-accent-red" />
          <span className="size-[11px] rounded-full bg-accent-yellow" />
          <span className="size-[11px] rounded-full bg-accent-green" />
        </div>
        <span className="absolute top-[22%] left-[11.76%] flex aspect-square w-[30.59%] items-center justify-center rounded-[20px] bg-white/[0.14] text-white">
          <Icon className="size-[61.5%]" strokeWidth={1.7} />
        </span>
        <div className="absolute top-[28%] left-[54.12%] flex w-[38.24%] flex-col gap-3">
          <span className="h-2.5 w-full rounded-[5px] bg-white/35" />
          <span className="h-2.5 w-3/5 rounded-[5px] bg-white/35" />
          <span className="h-2.5 w-3/4 rounded-[5px] bg-white/35" />
        </div>
      </div>

      <div className={`${CHIP} animate-float-slow top-[16.67%] left-[7.41%] bg-white text-primary-600`}>
        <TopIcon className="size-[35.5%]" strokeWidth={1.8} />
      </div>
      <div
        className={`${CHIP} animate-float-slow top-[68.57%] left-[82.96%] bg-white text-primary-600`}
        style={{ animationDelay: "1.1s" }}
      >
        <RightIcon className="size-[35.5%]" strokeWidth={1.8} />
      </div>
      <div
        className={`${CHIP} animate-float-slower top-[75.71%] left-[12.96%] bg-primary-500 text-white`}
        style={{ animationDelay: "0.5s" }}
      >
        <LeftIcon className="size-[35.5%]" strokeWidth={1.8} />
      </div>
    </Reveal>
  );
}
