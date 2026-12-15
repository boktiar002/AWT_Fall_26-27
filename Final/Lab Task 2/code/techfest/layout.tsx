import Link from "next/link";

export default function TechFestLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="flex flex-col items-center justify-between gap-3 bg-slate-900 px-6 py-4 text-white sm:flex-row">
        <Link href="/techfest" className="text-xl font-extrabold tracking-tight">
          AIUB <span className="text-sky-400">Tech Fest</span> 2026
        </Link>
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/techfest" className="transition-colors hover:text-sky-400">
            Home
          </Link>
          <Link href="/techfest/events" className="transition-colors hover:text-sky-400">
            Events
          </Link>
          <Link href="/techfest/register" className="transition-colors hover:text-sky-400">
            Register
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-8 md:px-6">{children}</main>

      <footer className="py-6 text-center text-sm text-slate-500">
        © 2026 AIUB Tech Fest · American International University-Bangladesh
      </footer>
    </div>
  );
}
