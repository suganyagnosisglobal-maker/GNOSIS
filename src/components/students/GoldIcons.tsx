import type { ReactNode } from "react";

// Gold line icons, 64px grid, stroke inherits currentColor.
export type GoldIconName =
  | "idea"
  | "cohort"
  | "funding"
  | "career"
  | "register"
  | "chat"
  | "grad"
  | "book"
  | "mentor"
  | "team"
  | "ipr"
  | "spark"
  | "build"
  | "launch"
  | "discovery"
  | "proposal"
  | "campus"
  | "delivery"
  | "follow";

const PATHS: Record<GoldIconName, ReactNode> = {
  idea: (
    <>
      <path d="M32 8c-7.6 0-13.4 5.8-13.4 13.2 0 4.9 2.4 8.1 5.1 10.7 1 .9 1.6 2 1.6 3.3h13.4c0-1.3.6-2.4 1.6-3.3 2.7-2.6 5.1-5.8 5.1-10.7C45.4 13.8 39.6 8 32 8Z" />
      <circle cx="32" cy="24" r="4.6" />
      <path d="M32 15.6v3.2M32 29.2v3.2M23.6 24h3.2M37.2 24h3.2M26 18l2.3 2.3M35.7 27.7 38 30M38 18l-2.3 2.3M28.3 27.7 26 30" />
      <path d="M26.6 41.4h10.8M27.6 45.8h8.8M29.2 50.2h5.6" />
      <path d="M32 2.4v2.8M16.6 7.6l2 2.4M47.4 7.6l-2 2.4M9 21.6h3M52 21.6h3" className="stu-pulse" />
      <path d="M43.6 47c4.6-2.4 9.4-1.8 12.4 3.6" />
      <path d="M45.4 43.4c-.4-4 1.8-6.8 5.6-8 1 4-1 7.4-5.6 8Z" />
      <path d="M43 51.6c-3.4-.2-5.4-2-6-5 3.6-.6 5.8 1.2 6 5Z" />
    </>
  ),
  cohort: (
    <>
      <path d="M41 8c6.4 4 9.6 10.8 8.6 18-3 3.2-8 4.2-12.2 2.2l-8.2-8.2C30 14 34.4 8.8 41 8Z" />
      <circle cx="38" cy="19.4" r="3.4" />
      <path d="M29 20c-4.6 1.8-7.6 4.6-9.6 8.6l7.2 1M41 31l1 7.2c4-2 6.8-5 8.6-9.6" />
      <path d="M24 36.6c2.2 4 1.4 7.8-2.6 10.6-3-1-5-3.6-5.4-6.6 1.2-3 4-4.6 8-4Z" />
      <path d="M10 22l5 1.8M8 32l6 .8M13 42l4.6-1" className="stu-dash" />
    </>
  ),
  funding: (
    <>
      <rect x="11" y="10" width="27" height="42" rx="4" />
      <path d="M17 20h15M17 27h15M17 34h9" />
      <circle cx="45" cy="43" r="10.4" />
      <path d="M41 38.6h8M41 42.6h8M45 38.6v9.4" />
      <path d="M40 26l6-6 6 6M46 20v8" className="stu-arrow" />
    </>
  ),
  career: (
    <>
      <circle cx="32" cy="32" r="23" />
      <circle cx="32" cy="32" r="17.6" />
      <path d="M32 14.4v3.2M32 46.4v3.2M14.4 32h3.2M46.4 32h3.2" />
      <path d="M32 19.6l6 14.2-6-3.2-6 3.2Z" />
      <path d="M32 44.4l-6-14.2 6 3.2 6-3.2Z" />
      <circle cx="32" cy="32" r="2.2" />
    </>
  ),
  register: (
    <>
      <rect x="14" y="11" width="29" height="43" rx="4" />
      <rect x="24" y="7" width="10" height="7" rx="2" />
      <path d="M21 24h15M21 31h15M21 38h8" />
      <path d="M22 44.6l3 3 5-6" />
      <path d="M45 42l12-15 4.4 3.4-12 15-5.6 1.8Z" className="stu-lift" />
    </>
  ),
  chat: (
    <>
      <path d="M8 15a6 6 0 0 1 6-6h18a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H22l-8 7v-7a6 6 0 0 1-6-6Z" />
      <path d="M17 19h.01M23 19h.01M29 19h.01" strokeWidth="3.2" />
      <path d="M36 35a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v6a6 6 0 0 1-6 6h-2v6l-6-6a6 6 0 0 1-6-6Z" />
      <path d="M42 38h8" />
    </>
  ),
  grad: (
    <>
      <path d="M6 25 32 13l26 12-26 12Z" />
      <path d="M18 32v11c0 4 6 7 14 7s14-3 14-7V32" />
      <path d="M48 30v13" />
      <circle cx="48" cy="45" r="3" />
    </>
  ),
  book: (
    <>
      <path d="M32 18C26 14 18 13 10 14v34c8-1 16 0 22 4 6-4 14-5 22-4V14c-8-1-16 0-22 4Z" />
      <path d="M32 18v34" />
      <path d="M15 24c5-.6 9 0 13 1.6M15 32c5-.6 9 0 13 1.6M15 40c5-.6 9 0 10 1.2" />
      <path d="M49 24c-5-.6-9 0-13 1.6M49 32c-5-.6-9 0-13 1.6" />
      <path d="M49 14v15l-4-3.2-4 3.2V15" className="stu-lift" />
    </>
  ),
  mentor: (
    <>
      <circle cx="24" cy="21" r="8.4" />
      <path d="M7 52c0-11 7.4-17.6 17-17.6S41 41 41 52" />
      <path d="M46 8l3.2 6.8 7.2.9-5.4 5 1.4 7.3L46 24.4 39.6 28l1.4-7.3-5.4-5 7.2-.9Z" className="stu-pulse" />
      <path d="M46 40c5 1.8 8.6 5.4 9.6 11" className="stu-dash" />
    </>
  ),
  team: (
    <>
      <circle cx="32" cy="18" r="8.4" />
      <path d="M18 52c0-9.4 6-15.6 14-15.6S46 42.6 46 52" />
      <circle cx="12.6" cy="25" r="5.4" />
      <path d="M3.6 52c0-6.4 3.6-10.4 9.4-10.4" />
      <circle cx="51.4" cy="25" r="5.4" />
      <path d="M60.4 52c0-6.4-3.6-10.4-9.4-10.4" />
    </>
  ),
  ipr: (
    <>
      <path d="M32 6l20 7v16c0 12-8 21-20 27C20 50 12 41 12 29V13Z" />
      <path d="M32 17.6c-4.6 0-8.2 3.4-8.2 7.8 0 2.8 1.4 4.6 3 6 .7.7 1.2 1.5 1.2 2.4h8c0-.9.5-1.7 1.2-2.4 1.6-1.4 3-3.2 3-6 0-4.4-3.6-7.8-8.2-7.8Z" />
      <path d="M29.2 38h5.6M30.4 41.4h3.2" />
    </>
  ),
  spark: (
    <>
      <path d="M34 5 13 36h13l-3 23 22-33H33Z" className="stu-float" />
      <path d="M49 8v6M46 11h6" className="stu-pulse" />
      <circle cx="11" cy="16" r="1.6" />
    </>
  ),
  build: (
    <>
      <rect x="8" y="32" width="20" height="20" rx="3" />
      <rect x="36" y="32" width="20" height="20" rx="3" />
      <rect x="22" y="8" width="20" height="20" rx="3" />
      <path d="M27 18l3.4 3.4 5.6-6" />
      <path d="M14 40h8M14 45h5M42 40h8M42 45h5" />
    </>
  ),
  launch: (
    <>
      <path d="M56 8 8 30l16 6 6 16Z" />
      <path d="M56 8 24 36" />
      <path d="M6 44c6-2 10 0 12 6M4 54c5-1 8 1 9 5" className="stu-dash" />
    </>
  ),
  discovery: (
    <>
      <circle cx="26" cy="26" r="16.4" />
      <path d="M38.4 38.4 52 52" strokeWidth="4" />
      <path d="M19 29l4-5 4 4 6-8" />
    </>
  ),
  proposal: (
    <>
      <rect x="12" y="8" width="30" height="44" rx="4" />
      <path d="M19 20h16M19 27h16M19 34h10" />
      <path d="M42 44l12-15 4.4 3.4-12 15-5.6 1.8Z" className="stu-lift" />
    </>
  ),
  campus: (
    <>
      <rect x="10" y="28" width="44" height="26" rx="3" />
      <path d="M32 8 8 26l3 4 21-15 21 15 3-4Z" />
      <path d="M27 45h10v9H27z" />
      <path d="M16 34h7v7h-7zM41 34h7v7h-7z" />
      <path d="M32 8V3M32 3l8 2.5-8 2.5" className="stu-lift" />
    </>
  ),
  delivery: (
    <>
      <path d="M32 8l20 10v22L32 56 12 40V18Z" />
      <path d="M12 18l20 10 20-10M32 28v28" />
      <circle cx="44" cy="40" r="10.4" />
      <path d="M39.6 40l3 3 5.4-6" />
    </>
  ),
  follow: (
    <>
      <path d="M50 32a18 18 0 1 1-6-13.4" />
      <path d="M46 8v12h12" />
      <circle cx="32" cy="32" r="9" />
      <path d="M27 32.4l3.6 3.6 6.4-7" />
    </>
  ),
};

export default function GoldIcon({
  name,
  className = "w-10 h-10",
}: {
  name: GoldIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}