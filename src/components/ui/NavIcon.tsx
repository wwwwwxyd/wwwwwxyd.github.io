import type { NavItem } from "@/data/nav";

export function NavIcon({
  name,
  className,
}: {
  name: NavItem["key"];
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "home" ? (
        <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5z" />
      ) : null}
      {name === "projects" ? (
        <>
          <path d="m8 8-4 4 4 4" />
          <path d="m16 8 4 4-4 4" />
          <path d="m13 6-2 12" />
        </>
      ) : null}
      {name === "writings" ? (
        <>
          <path d="M5 5h10a2 2 0 0 1 2 2v12H7a2 2 0 0 1-2-2V5z" />
          <path d="M9 9h6M9 13h6" />
        </>
      ) : null}
      {name === "friends" ? (
        <>
          <circle cx="18" cy="5" r="2.4" />
          <circle cx="6" cy="12" r="2.4" />
          <circle cx="18" cy="19" r="2.4" />
          <path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" />
        </>
      ) : null}
      {name === "privacy" ? (
        <path d="M12 3 5 6v6c0 4.2 2.8 7.4 7 8.5 4.2-1.1 7-4.3 7-8.5V6l-7-3z" />
      ) : null}
    </svg>
  );
}
