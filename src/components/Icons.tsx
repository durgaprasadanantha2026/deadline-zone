export function ArrowIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[13px] w-[13px]" aria-hidden="true">
      <path d="M3 11 11 3M5 3h6v6" />
    </svg>
  );
}

export function PlayIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="currentColor" className="h-[13px] w-[13px]" aria-hidden="true">
      <path d="M4.5 2.8v8.4L11.2 7z" />
    </svg>
  );
}

/** Round icon holder used inside buttons. It turns 45° when its link is hovered. */
export function Dot({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-soft group-hover:rotate-45 ${
        light ? "bg-ink text-deep" : "bg-deep text-ink"
      }`}
    >
      {children}
    </span>
  );
}

export function Logo() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-[30px] w-[30px]" aria-hidden="true">
      <circle cx="16" cy="16" r="15" stroke="currentColor" strokeOpacity=".5" />
      <path d="M6 18c3.3 0 3.3-3 6.6-3s3.3 3 6.6 3 3.3-3 6.8-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M9 22.5c2.4 0 2.4-2 4.8-2s2.4 2 4.8 2 2.4-2 4.9-2" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}