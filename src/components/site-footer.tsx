import Link from "next/link";

const LINKS = [
  { href: "/about", label: "عن المنصة" },
  { href: "/contact", label: "تواصل معنا" },
  { href: "/privacy", label: "الخصوصية" },
  { href: "/blog-request", label: "انضم ككاتب" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-8 text-center text-sm text-muted md:flex-row md:justify-between md:py-6 md:text-start">
        <div>
          <p className="text-base font-bold text-ink">
            مدونات <span className="text-brand">آفاق</span>
          </p>
          <p className="mt-1">منصة للتدوين الثقافي والفكري</p>
        </div>
        <nav aria-label="روابط الموقع">
          {/* Narrow on phones so the five links wrap as three and two, not four and one */}
          <ul className="mx-auto flex max-w-64 flex-wrap items-center justify-center gap-x-5 gap-y-3 md:max-w-none">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              {/* A feed, not a page */}
              <a href="/rss.xml" className="hover:text-brand">
                RSS
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
