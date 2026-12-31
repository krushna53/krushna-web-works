import Link from "next/link";
import Image from "next/image";

export default function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const isDark = variant === "dark";
  return (
    <Link href="/" className="flex items-center" aria-label="Krushna Web Works — Home">
      {isDark ? (
        <Image
          src="/brand/logo-dark.png"
          alt="Krushna Web Works"
          width={2172}
          height={724}
          className="h-11 w-auto"
        />
      ) : (
        <Image
          src="/brand/logo.png"
          alt="Krushna Web Works"
          width={1600}
          height={881}
          priority
          className="h-12 w-auto"
        />
      )}
    </Link>
  );
}
