import { Link, useLocation } from "@tanstack/react-router";
import { Grid2X2, Home, ShoppingCart, Tag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";

export function BottomNav() {
  const { pathname } = useLocation();
  const { count, drawerOpen, setDrawerOpen } = useCart();
  const entries = [
    { to: "/", label: "الرئيسية", Icon: Home, active: pathname === "/" },
    { to: "/products", label: "الأقسام", Icon: Grid2X2, active: pathname.startsWith("/products") || pathname.startsWith("/category") },
    { to: "/offers", label: "العروض", Icon: Tag, active: pathname === "/offers" },
    { to: "/account", label: "حسابي", Icon: User, active: pathname.startsWith("/account") },
  ];
  return (
    <nav dir="rtl" aria-label="التنقل الرئيسي" className="fixed inset-x-0 bottom-0 z-[90] border-t border-border bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-center px-1">
        {entries.slice(0, 2).map(({ to, label, Icon, active }) => (
          <Link key={to} to={to} aria-label={label} aria-current={active ? "page" : undefined} className={`relative flex h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-md text-xs ${active ? "text-accent-solid" : "text-muted-foreground"}`}>
            <Icon className="h-5 w-5" /><span>{label}</span>
          </Link>
        ))}
        <Button variant="ghost" aria-label={`سلة المشتريات${count ? `، ${count} منتجات` : ""}`} aria-pressed={drawerOpen} onClick={() => setDrawerOpen(true)} className="relative h-14 flex-col gap-1 px-0 text-xs text-primary">
          <span className="relative"><ShoppingCart className="h-5 w-5" />{count > 0 ? <span className="absolute -end-3 -top-2 grid min-h-4 min-w-4 place-items-center rounded-full bg-accent-solid px-1 text-[10px] text-accent-solid-foreground">{count > 99 ? "99+" : count}</span> : null}</span><span>السلة</span>
        </Button>
        {entries.slice(2).map(({ to, label, Icon, active }) => (
          <Link key={to} to={to} aria-label={label} aria-current={active ? "page" : undefined} className={`relative flex h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-md text-xs ${active ? "text-accent-solid" : "text-muted-foreground"}`}>
            <Icon className="h-5 w-5" /><span>{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
export default BottomNav;
