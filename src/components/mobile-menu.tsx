"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { button } from "@/components/ui/styles";

export type NavItem = { href: string; label: string };

/**
 * The header's menu below the large breakpoint. `account` is rendered on the
 * server (sign-in links or the signed-in user's links) and passed in.
 */
export function MobileMenu({ items, account }: { items: readonly NavItem[]; account: ReactNode }) {
  const pathname = usePathname();
  // Remembers the page it was opened on, so it closes by itself after navigating
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const close = () => setOpenedOn(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpenedOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenedOn(open ? null : pathname)}
        className={button.ghost}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
      >
        {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        // A link to the page already open doesn't change the path, so close on any link
        onClick={(event) => (event.target as Element).closest("a") && close()}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-surface shadow-lg"
      >
        <nav aria-label="القائمة" className="mx-auto max-w-6xl px-4 py-3">
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="block rounded-lg px-3 py-3 text-ink/85 transition hover:bg-brand-soft hover:text-brand aria-[current=page]:bg-brand-soft aria-[current=page]:font-bold aria-[current=page]:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-2 border-t border-line pt-4 pb-1">{account}</div>
        </nav>
      </div>
    </>
  );
}
