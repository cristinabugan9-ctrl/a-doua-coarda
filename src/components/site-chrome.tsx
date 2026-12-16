import { Link } from "@tanstack/react-router";
import { SHOP_NAME } from "@/lib/instruments";

export function SiteHeader() {
  return (
    <header className="border-b-2 border-ink bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link to="/" className="font-display text-2xl font-black italic tracking-tight text-foreground">
          {SHOP_NAME}
        </Link>
        <nav aria-label="Principal">
          <Link
            to="/"
            hash="instrumente"
            className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground underline-offset-8 hover:underline"
          >
            Instrumente
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-10 sm:flex-row sm:items-baseline sm:justify-between sm:px-8">
        <p className="font-display text-2xl font-black italic">{SHOP_NAME}</p>
        <p className="text-sm opacity-80">Instrumente folosite, fotografiate așa cum sunt.</p>
      </div>
    </footer>
  );
}
