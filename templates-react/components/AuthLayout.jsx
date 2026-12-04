export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl font-black text-white ring-1 ring-white/30 backdrop-blur">
            B
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-indigo-100">{subtitle}</p>}
        </div>
        <div className="rounded-3xl bg-white p-8 shadow-2xl ring-1 ring-black/5">
          {children}
        </div>
        <p className="mt-6 text-center text-xs text-indigo-100/80">
          Powered by express-breeze
        </p>
      </div>
    </div>
  );
}
