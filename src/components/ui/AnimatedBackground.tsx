/** Butun sayt uchun qotirilgan orqa fon: gradient blob'lar + grid + noise. */
export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 grid-overlay" />

      <div
        className="absolute -top-32 -left-32 h-[32rem] w-[32rem] rounded-full opacity-40 blur-[110px]"
        style={{
          background: 'radial-gradient(circle, var(--accent-1), transparent 70%)',
          animation: 'blob-move-1 22s ease-in-out infinite',
        }}
      />
      <div
        className="absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full opacity-30 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, var(--accent-2), transparent 70%)',
          animation: 'blob-move-2 26s ease-in-out infinite',
        }}
      />
      <div
        className="absolute bottom-[-10rem] left-1/3 h-[30rem] w-[30rem] rounded-full opacity-25 blur-[110px]"
        style={{
          background: 'radial-gradient(circle, var(--accent-3), transparent 70%)',
          animation: 'blob-move-1 30s ease-in-out infinite reverse',
        }}
      />

      <div className="absolute inset-0 noise-layer" />
      <div className="absolute inset-0 bg-paper/0" style={{ background: 'linear-gradient(180deg, transparent, var(--paper) 94%)', opacity: 0.6 }} />
    </div>
  )
}
