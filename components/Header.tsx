import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Livestock catalog" },
  { href: "/contact", label: "Trade inquiry" },
];

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <Image src="/logo.svg" alt="Logo" width={100} height={100} className="h-9 w-auto"/>
      <span className="leading-tight">
        <span className="block font-display text-base font-bold">MUS BESEDER</span>
        <span className="block text-xs font-medium text-forest-700">ECO TRF LTD</span>
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-forest-900/10 bg-sand-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Brand />
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm font-medium md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-forest-700">
              {l.label}
            </Link>
          ))}
          <Link href="/#quote" className="btn-primary">Request a quote</Link>
        </nav>
        <details className="group relative md:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-sand-300" aria-label="Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <nav aria-label="Mobile" className="absolute right-0 mt-2 w-56 rounded-xl border border-sand-300 bg-white p-2 shadow-lg">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-sand-100">
                {l.label}
              </Link>
            ))}
            <Link href="/#quote" className="btn-primary mt-1 w-full">Request a quote</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
