import Link from "next/link";

export const metadata = { title: "404 — Page Not Found" };

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="font-mono text-xs tracking-widest text-(--text-dim) uppercase">
        — 404 —
      </p>
      <h1 className="text-4xl font-bold text-(--text-base)">Page not found.</h1>
      <p className="font-mono text-sm text-(--text-muted)">
        This route doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="mt-4 font-mono text-sm text-(--cyan) transition-opacity hover:opacity-70"
      >
        ← back home
      </Link>
    </div>
  );
}
