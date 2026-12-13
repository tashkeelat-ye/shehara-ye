import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [
    { title: "سلة التسوق | شهارة" },
    { name: "description", content: "راجع منتجات سلة شهارة والكميات ثم انتقل للدفع الآمن." },
    { property: "og:title", content: "سلة التسوق | شهارة" },
    { property: "og:description", content: "راجع اختياراتك وأكمل طلبك من متجر شهارة." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CartPage,
});
function CartPage() {
  const { setDrawerOpen } = useCart();
  useEffect(() => { setDrawerOpen(true); }, [setDrawerOpen]);
  return <main dir="rtl" className="flex min-h-[100dvh] flex-col items-center justify-center gap-5 bg-background px-4 text-foreground"><ShoppingCart className="h-10 w-10 text-primary" /><h1 className="text-xl font-bold">سلة التسوق</h1><Button onClick={() => setDrawerOpen(true)}>عرض السلة</Button><Button asChild variant="ghost"><Link to="/products">متابعة التسوق</Link></Button></main>;
}
