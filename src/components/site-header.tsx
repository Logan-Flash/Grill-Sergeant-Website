import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
  { href: "/dashboard", label: "Dashboard" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-2xl font-black uppercase tracking-wide text-ember-700">
          Grill Sergeant
        </Link>

        <nav className="hidden gap-6 text-sm font-semibold md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-ember-700">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-sm">
          <Link href="/login" className="btn-secondary px-4 py-2">
            Login
          </Link>
          <Link href="/contact" className="btn-primary px-4 py-2">
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}
