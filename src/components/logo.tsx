export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="10" className="fill-primary" />
      <path d="M11 29V11h9.2c3.6 0 5.8 1.9 5.8 4.9 0 2.5-1.5 4.2-3.9 4.7L27.5 29h-4.3l-4.4-7.9h-3.5V29zm4.3-11.4h4.6c1.4 0 2.2-.7 2.2-1.8s-.8-1.8-2.2-1.8h-4.6z" className="fill-on-primary" />
      <path d="M26 31h5" stroke="var(--brass-fill)" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark />
      <span className="leading-none">
        <span className="block font-display text-xl tracking-tight">Reva Gratias</span>
        <span className="mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-muted">Estate &amp; Advisory</span>
      </span>
    </span>
  );
}
