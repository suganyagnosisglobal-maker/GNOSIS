export default function WalkingStudents({
  variant,
}: {
  variant: "school" | "college";
}) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-20 overflow-hidden pointer-events-none select-none mb-3"
    >
      {/* Subtle ground line */}
      <div className="absolute bottom-1 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A227]/45 to-transparent" />

      <div className="animate-walk-across flex items-end gap-10 w-max absolute bottom-1 left-0">
        {variant === "school" ? (
          <>
            {/* School Student 1 (backpack) */}
            <svg viewBox="0 0 40 52" className="w-11 h-16 animate-walk-bob">
              <circle cx="22" cy="9" r="5" fill="#061b47" />
              <rect x="11" y="16" width="7" height="13" rx="3" fill="#C9A227" />
              <path d="M18 15h8l2 16h-10z" fill="#061b47" />
              <line x1="20" y1="31" x2="15" y2="48" stroke="#061b47" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="25" y1="31" x2="30" y2="48" stroke="#061b47" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="24" y1="19" x2="31" y2="27" stroke="#061b47" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
            {/* School Student 2 (smaller, walking together) */}
            <svg
              viewBox="0 0 40 52"
              className="w-10 h-14 animate-walk-bob"
              style={{ animationDelay: "0.25s" }}
            >
              <circle cx="21" cy="11" r="4.8" fill="#7C5B0C" />
              <rect x="11" y="18" width="6.5" height="12" rx="2.5" fill="#061b47" />
              <path d="M17 17h8l3 15h-12z" fill="#C9A227" />
              <line x1="19" y1="32" x2="15" y2="48" stroke="#7C5B0C" strokeWidth="3" strokeLinecap="round" />
              <line x1="24" y1="32" x2="29" y2="48" stroke="#7C5B0C" strokeWidth="3" strokeLinecap="round" />
            </svg>
            {/* School Student 3 (with book) */}
            <svg
              viewBox="0 0 40 52"
              className="w-11 h-16 animate-walk-bob"
              style={{ animationDelay: "0.45s" }}
            >
              <circle cx="20" cy="9" r="5" fill="#061b47" />
              <rect x="10" y="16" width="6.5" height="13" rx="2.5" fill="#C9A227" />
              <path d="M16 15h9l1 16h-10z" fill="#061b47" />
              <rect x="25" y="21" width="6" height="8" rx="1" fill="#C9A227" />
              <line x1="18" y1="31" x2="14" y2="48" stroke="#061b47" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="23" y1="31" x2="28" y2="48" stroke="#061b47" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
          </>
        ) : (
          <>
            {/* College Student 1 (graduation cap + laptop) */}
            <svg viewBox="0 0 44 54" className="w-12 h-[68px] animate-walk-bob">
              <polygon points="22,3 32,7 22,11 12,7" fill="#061b47" />
              <circle cx="22" cy="13" r="4.8" fill="#061b47" />
              <path d="M16 19h12l2 16h-16z" fill="#061b47" />
              <rect x="26" y="22" width="9" height="7" rx="1.5" fill="#C9A227" />
              <line x1="19" y1="35" x2="14" y2="51" stroke="#061b47" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="25" y1="35" x2="31" y2="51" stroke="#061b47" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
            {/* College Student 2 (messenger bag) */}
            <svg
              viewBox="0 0 44 54"
              className="w-12 h-[68px] animate-walk-bob"
              style={{ animationDelay: "0.28s" }}
            >
              <circle cx="22" cy="11" r="5" fill="#7C5B0C" />
              <path d="M17 18h10l2 17h-14z" fill="#C9A227" />
              <rect x="11" y="24" width="9" height="8" rx="2" fill="#061b47" />
              <line x1="19" y1="35" x2="15" y2="51" stroke="#7C5B0C" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="25" y1="35" x2="30" y2="51" stroke="#7C5B0C" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
            {/* College Student 3 (blazer + folder) */}
            <svg
              viewBox="0 0 44 54"
              className="w-12 h-[68px] animate-walk-bob"
              style={{ animationDelay: "0.5s" }}
            >
              <circle cx="22" cy="11" r="5" fill="#061b47" />
              <path d="M16 18h12l2 17h-16z" fill="#061b47" />
              <rect x="27" y="23" width="7" height="9" rx="1" fill="#C9A227" />
              <line x1="19" y1="35" x2="14" y2="51" stroke="#061b47" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="25" y1="35" x2="30" y2="51" stroke="#061b47" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
          </>
        )}
      </div>
    </div>
  );
}
