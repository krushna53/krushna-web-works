import type { CSSProperties, ReactNode } from "react";

export type IconProps = { className?: string; strokeWidth?: number };
export type IconComponent = React.ComponentType<IconProps>;

/** Icon exported from the design file, tinted with the current text colour. */
function designIcon(name: string): IconComponent {
  const mask = `url(/icons/${name}.svg) center / contain no-repeat`;
  const style: CSSProperties = { mask, WebkitMask: mask };
  function DesignIcon({ className = "size-6" }: IconProps) {
    return (
      <span
        aria-hidden
        className={`inline-block shrink-0 bg-current ${className}`}
        style={style}
      />
    );
  }
  DesignIcon.displayName = `DesignIcon(${name})`;
  return DesignIcon;
}

export const ArrowRightIcon = designIcon("arrow-right");
export const AtomIcon = designIcon("atom");
export const ChatIcon = designIcon("chat");
export const CodeIcon = designIcon("code");
export const DropletIcon = designIcon("droplet");
export const EyeIcon = designIcon("eye");
export const GearIcon = designIcon("gear");
export const ImageIcon = designIcon("image");
export const PencilIcon = designIcon("pencil");
export const SearchIcon = designIcon("search");
export const TargetIcon = designIcon("target");
export const TriangleDownIcon = designIcon("triangle-down");

/** Outline icon on the 24px grid, drawn as in the design file. */
function lineIcon(name: string, shape: ReactNode): IconComponent {
  function LineIcon({ className = "size-6", strokeWidth = 2 }: IconProps) {
    return (
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`shrink-0 ${className}`}
      >
        {shape}
      </svg>
    );
  }
  LineIcon.displayName = `LineIcon(${name})`;
  return LineIcon;
}

export const BulbIcon = lineIcon(
  "bulb",
  <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z" />
);
export const BoltIcon = lineIcon("bolt", <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />);
export const ShieldIcon = lineIcon(
  "shield",
  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
);
export const RocketIcon = lineIcon(
  "rocket",
  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
);
export const AccessibilityIcon = lineIcon(
  "accessibility",
  <>
    <circle cx="12" cy="4.2" r="2.2" />
    <path d="m4 8 8 2 8-2M12 10v5M12 15l-3 6.5M12 15l3 6.5" />
  </>
);
