import Link from "next/link";
import Image from "next/image";

export default function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const isDark = variant === "dark";
  return (
    <Link
      href="/"
      className="flex items-center gap-2 sm:gap-3"
      aria-label="Krushna Web Works — Home"
    >
      <Image
        src={isDark ? "/brand/kww-mark-light.png" : "/brand/kww-mark.png"}
        alt=""
        width={104}
        height={34}
        loading="eager"
        className="h-[26px] w-auto sm:h-[34px]"
      />
      <span className="flex flex-col">
        <span
          className={`text-[15px] leading-[17px] font-extrabold tracking-[-0.4px] whitespace-nowrap sm:text-[22px] sm:leading-[22px] ${
            isDark ? "text-white" : "text-ink-900"
          }`}
        >
          Krushna Web Works
        </span>
        <span
          className={`pt-1 text-[6.5px] leading-[10px] font-bold tracking-[1.2px] whitespace-nowrap uppercase sm:text-[8.5px] sm:tracking-[1.6px] ${
            isDark ? "text-ink-200" : "text-ink-500"
          }`}
        >
          Web Development Agency
        </span>
      </span>
    </Link>
  );
}
