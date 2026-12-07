import { CubeIcon } from "./CubeIcon";

interface ServiceIconProps {
  title: string;
  className?: string;
}

export function ServiceIcon({ title, className }: ServiceIconProps) {
  switch (title) {
    case "Same-day delivery":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
          />
          <path
            d="M24 13v12l8 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="square"
          />
        </svg>
      );
    case "Next-day delivery":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect
            x="6"
            y="10"
            width="36"
            height="30"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
          />
          <path d="M6 19h36" stroke="currentColor" strokeWidth="3.5" />
          <path
            d="M16 6v8M32 6v8"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="square"
          />
          <path
            d="m18 29 5 5 8-9"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="square"
          />
        </svg>
      );
    case "Express direct":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M27 4 10 27h13l-3 17 18-24H25l2-16z"
            fill="currentColor"
          />
        </svg>
      );
    case "Pallet and freight":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="8" y="8" width="14" height="14" fill="currentColor" />
          <rect x="26" y="8" width="14" height="14" fill="currentColor" opacity=".75" />
          <rect x="8" y="24" width="32" height="10" fill="currentColor" />
          <path
            d="M6 38h36M12 38v5M24 38v5M36 38v5"
            stroke="currentColor"
            strokeWidth="3.5"
          />
        </svg>
      );
    case "Business accounts":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M10 42V10h18v32M28 20h10v22M6 42h36"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="square"
          />
          <path
            d="M16 17h6M16 24h6M16 31h6M32 27h2M32 34h2"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
      );
    case "Multi-drop routes":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="11" cy="12" r="5" fill="currentColor" />
          <circle cx="37" cy="24" r="5" fill="currentColor" />
          <circle cx="13" cy="36" r="5" fill="currentColor" />
          <path
            d="M16 12h15c5 0 5 12 0 12H17c-5 0-5 12 0 12h18"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="square"
          />
        </svg>
      );
    default:
      return <CubeIcon className={className} />;
  }
}
