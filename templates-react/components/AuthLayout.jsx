export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050510] px-4 py-12">
      {/* neon glow blobs */}
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-cyan-500/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-fuchsia-500/25 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-fuchsia-500 text-2xl font-black text-white shadow-[0_0_30px_rgba(217,70,239,0.45)]">
            B
          </div>
          <h1 className="bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-2xl font-extrabold uppercase tracking-wider text-transparent">
            {title}
          </h1>
          {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
        </div>
        <div className="rounded-3xl border border-cyan-400/30 bg-[#0d0d1f]/90 p-8 shadow-[0_0_45px_rgba(34,211,238,0.15)] backdrop-blur">
          {children}
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">
          Powered by express-breeze
        </p>
      </div>
    </div>
  );
}
