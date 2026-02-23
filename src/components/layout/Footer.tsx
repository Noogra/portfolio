export default function Footer() {
  return (
    <footer className="mt-32 border-t border-(--border-subtle)">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8">
        <span className="font-mono text-xs text-(--text-dim)">
          &lt;Nir /&gt;
        </span>
        <span className="font-mono text-xs text-(--text-dim)">
          Built with Next.js &amp; Tailwind CSS
        </span>
      </div>
    </footer>
  );
}
