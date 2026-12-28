import type { SkillItem } from "@/data/portfolio";

interface SkillIconProps {
  iconKey: SkillItem["iconKey"];
  className?: string;
}

export function SkillIcon({ iconKey, className = "h-9 w-9" }: SkillIconProps) {
  switch (iconKey) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8l.01 1.9h3.9v.6H6.5S4 6 4 9.7s2.2 3.6 2.2 3.6h1.3v-1.7s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S15.9 2 11.9 2Zm-2.1 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8l-.01-1.9h-3.9v-.6h5.5S20 18 20 14.3s-2.2-3.6-2.2-3.6h-1.3v1.7s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.3S8.1 22 12.1 22Zm2.1-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#090D16" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M8.5 16V8l8.8 11.2" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8v5.2" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178C6" />
          <path
            d="M7 11.5h5M9.5 11.5v6.5M14.2 17.4c.5.4 1.2.7 2 .7 1.1 0 1.8-.5 1.8-1.4 0-.8-.5-1.2-1.6-1.6l-.6-.2c-1-.3-1.5-.8-1.5-1.7 0-1 .8-1.8 2-1.8.8 0 1.4.2 1.8.5"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E" />
          <path
            d="M11 11.5v4.8c0 1.1-.6 1.7-1.6 1.7-.7 0-1.2-.3-1.5-.8M14 17.3c.5.4 1.1.7 1.9.7 1 0 1.7-.5 1.7-1.3 0-.8-.5-1.2-1.5-1.5l-.5-.2c-.9-.3-1.4-.7-1.4-1.6 0-1 .8-1.7 1.9-1.7.7 0 1.3.2 1.7.5"
            stroke="#111827"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z"
            fill="#5FA04E"
            fillOpacity="0.18"
            stroke="#5FA04E"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.8V9.2l5 5.6V9.2"
            stroke="#83CD29"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "tailwindcss":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6.5c-2.6 0-4.2 1.3-4.8 3.9.9-1.3 2-1.8 3.2-1.5.7.2 1.2.7 1.7 1.2.9.9 1.9 1.9 4.2 1.9 2.6 0 4.2-1.3 4.8-3.9-.9 1.3-2 1.8-3.2 1.5-.7-.2-1.2-.7-1.7-1.2C15.3 7.5 14.3 6.5 12 6.5ZM7.2 12c-2.6 0-4.2 1.3-4.8 3.9.9-1.3 2-1.8 3.2-1.5.7.2 1.2.7 1.7 1.2.9.9 1.9 1.9 4.2 1.9 2.6 0 4.2-1.3 4.8-3.9-.9 1.3-2 1.8-3.2 1.5-.7-.2-1.2-.7-1.7-1.2C10.5 13 9.5 12 7.2 12Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "axios":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" stroke="#A78BFA" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10.5 17.5 5 12l5.5-5.5" stroke="#671DDF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "json":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M8.5 4.5C6.8 4.5 6 5.4 6 7v3.2c0 1-.6 1.5-1.5 1.8.9.3 1.5.8 1.5 1.8V17c0 1.6.8 2.5 2.5 2.5"
            stroke="#F59E0B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M15.5 4.5c1.7 0 2.5.9 2.5 2.5v3.2c0 1 .6 1.5 1.5 1.8-.9.3-1.5.8-1.5 1.8V17c0 1.6-.8 2.5-2.5 2.5"
            stroke="#F59E0B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="10.2" cy="12" r="1.1" fill="#FDE68A" />
          <circle cx="13.8" cy="12" r="1.1" fill="#FDE68A" />
        </svg>
      );

    case "docker":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 10h2.5v2.3H5V10Zm3.2 0h2.5v2.3H8.2V10Zm3.2 0h2.5v2.3h-2.5V10Zm-3.2-2.9h2.5v2.3H8.2V7.1Zm3.2 0h2.5v2.3h-2.5V7.1Zm0-2.9h2.5v2.3h-2.5V4.2Z"
            fill="#2496ED"
          />
          <path
            d="M3 13.4h14.4c1.3 0 2.3-.5 3.1-1.3-.3-1-.1-2 .6-2.7.8.6 1.2 1.6 1 2.7.9.1 1.6.5 1.9 1.2-.8.7-1.9 1-3 1-1.5 3.4-4.7 5.7-9.1 5.7C6.4 20 3.4 17.3 3 13.4Z"
            fill="#2496ED"
          />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="#60A5FA" strokeWidth="1.7" fill="#4169E1" fillOpacity="0.22" />
          <path d="M5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11" stroke="#60A5FA" strokeWidth="1.7" />
          <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" stroke="#60A5FA" strokeWidth="1.5" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="12"
            y="2.5"
            width="13.4"
            height="13.4"
            rx="2.2"
            transform="rotate(45 12 2.5)"
            fill="#F05032"
          />
          <circle cx="12" cy="8.5" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15.5" r="1.4" fill="#FFFFFF" />
          <circle cx="15.5" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M12 9.8v4.4M12 9.8l2.6 1.6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "pnpm":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="5" height="5" rx="0.8" fill="#F69220" />
          <rect x="9.5" y="3" width="5" height="5" rx="0.8" fill="#F69220" />
          <rect x="16" y="3" width="5" height="5" rx="0.8" fill="#F69220" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" fill="#4E4E4E" />
          <rect x="16" y="9.5" width="5" height="5" rx="0.8" fill="#F69220" />
          <rect x="3" y="16" width="5" height="5" rx="0.8" fill="#4E4E4E" />
          <rect x="9.5" y="16" width="5" height="5" rx="0.8" fill="#4E4E4E" />
          <rect x="16" y="16" width="5" height="5" rx="0.8" fill="#4E4E4E" />
        </svg>
      );
  }
}
