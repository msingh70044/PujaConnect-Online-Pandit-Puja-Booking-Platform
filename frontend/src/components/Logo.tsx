export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dim = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const text = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  return (
    <div className="flex items-center gap-2.5">
      <div className={`relative ${dim} flex items-center justify-center rounded-xl bg-gradient-to-br from-saffron-500 via-saffron-600 to-vermillion-600 shadow-lg shadow-saffron-500/30`}>
        <svg viewBox="0 0 32 32" className="h-3/5 w-3/5 text-white" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 4c0 0 -8 5 -8 12 0 4.4 3.6 8 8 8s8 -3.6 8 -8c0 -7 -8 -12 -8 -12Z" />
          <path d="M16 11v9" />
          <path d="M12 16c0 0 2 2 4 2s4 -2 4 -2" />
        </svg>
        <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20" />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-serif font-semibold ${text} tracking-tight text-ink-900`}>
          Puja<span className="text-saffron-600">Connect</span>
        </span>
        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-ink-500">Sacred · Verified · Trusted</span>
      </div>
    </div>
  );
}
