import { Suspense } from "react";
import Link from "next/link";
import { Bell, LogOut, Menu, Search } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getUnreadCount } from "@/lib/notifications";
import { logout } from "@/app/(auth)/actions";
import { button } from "@/components/ui/styles";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/mobile-menu";

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/articles", label: "التدوينات" },
  { href: "/blogs", label: "الكتّاب" },
  { href: "/about", label: "عن المنصة" },
] as const;

/** Where the account links appear: in the header row, or stacked in the phone menu. */
type Place = "bar" | "menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur">
      <div className="relative mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
        <Link href="/" className="shrink-0 text-xl font-bold">
          مدونات <span className="text-brand">آفاق</span>
        </Link>

        <nav aria-label="الرئيسية" className="hidden gap-1 text-sm lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-ink/80 transition hover:bg-brand-soft hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-2">
          <Link href="/search" className={button.ghost} aria-label="البحث" title="البحث">
            <Search className="size-5" aria-hidden />
          </Link>
          <ThemeToggle />
          <div className="hidden items-center gap-2 lg:flex">
            {/* Reads the session cookie, so it streams in after the static shell */}
            <Suspense fallback={<GuestLinks place="bar" />}>
              <AccountLinks place="bar" />
            </Suspense>
          </div>
          <div className="lg:hidden">
            {/* The menu reads the current path, unknown while prerendering dynamic routes */}
            <Suspense fallback={<MenuButtonPlaceholder />}>
              <MobileMenu
                items={NAV}
                account={
                  <Suspense fallback={<GuestLinks place="menu" />}>
                    <AccountLinks place="menu" />
                  </Suspense>
                }
              />
            </Suspense>
          </div>
        </div>
      </div>
    </header>
  );
}

/** Same size as the menu button, so the header doesn't move when it arrives. */
function MenuButtonPlaceholder() {
  return (
    <span className={button.ghost} aria-hidden>
      <Menu className="size-6" />
    </span>
  );
}

function GuestLinks({ place }: { place: Place }) {
  const size = place === "menu" ? "w-full py-3" : "py-2";
  return (
    <>
      <Link href="/login" className={`${button.outline} ${size}`}>
        تسجيل الدخول
      </Link>
      <Link href="/blog-request" className={`${button.primary} ${size}`}>
        انضم ككاتب
      </Link>
    </>
  );
}

async function AccountLinks({ place }: { place: Place }) {
  const user = await getCurrentUser();
  if (!user) return <GuestLinks place={place} />;

  const unread = await getUnreadCount(user.id);
  const unreadLabel = unread > 0 ? `الإشعارات (${unread} جديدة)` : "الإشعارات";
  const badge = unread > 0 && (
    <span className="min-w-5 rounded-full bg-brand px-1 text-center text-xs leading-5 text-white">
      {unread > 99 ? "99+" : unread}
    </span>
  );

  if (place === "menu") {
    return (
      <>
        <Link href="/dashboard" className={`${button.primary} w-full py-3`}>
          لوحة التحكم
        </Link>
        <Link href="/dashboard/notifications" className={`${button.outline} w-full py-3`} aria-label={unreadLabel}>
          <Bell className="size-4" aria-hidden />
          الإشعارات
          {badge}
        </Link>
        <form action={logout}>
          <button type="submit" className={`${button.ghost} w-full py-3`}>
            <LogOut className="size-4" aria-hidden />
            تسجيل الخروج
          </button>
        </form>
      </>
    );
  }

  return (
    <>
      <Link href="/dashboard/notifications" className={`${button.ghost} relative`} aria-label={unreadLabel}>
        <Bell className="size-5" aria-hidden />
        {badge && <span className="absolute -top-0.5 -end-0.5">{badge}</span>}
      </Link>
      <Link href="/dashboard" className={`${button.primary} py-2`}>
        لوحة التحكم
      </Link>
      <form action={logout}>
        <button type="submit" className={button.ghost} aria-label="تسجيل الخروج" title="تسجيل الخروج">
          <LogOut className="size-5" aria-hidden />
        </button>
      </form>
    </>
  );
}
