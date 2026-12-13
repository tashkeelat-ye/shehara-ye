import { Link } from "@tanstack/react-router";
import { ArrowLeft, LoaderCircle, LockKeyhole, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { useFormatPrice } from "@/lib/currency-context";
import { ProductImage } from "./product-image";

export function CartDrawer() {
  const formatPrice = useFormatPrice();
  const { items, total, count, loading, drawerOpen, setDrawerOpen, updateQuantity, removeItem, clearCart } = useCart();
  const [pending, setPending] = useState("");
  const [error, setError] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!drawerOpen) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
      if (event.key !== "Tab") return;
      const nodes = panelRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],input:not([disabled])');
      const first = nodes?.[0];
      const last = nodes?.[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first && last) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last && first) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [drawerOpen, setDrawerOpen]);

  async function run(id: string, action: () => Promise<void>) {
    if (pending) return;
    setError(""); setPending(id);
    try { await action(); }
    catch (failure) { setError(failure instanceof Error ? failure.message : "تعذّر حفظ التغيير. حاول مجددًا."); }
    finally { setPending(""); }
  }
  if (!drawerOpen) return null;
  const unavailable = items.some(({ product, quantity }) => product.is_active === false || quantity > product.stock_left);
  const canCheckout = items.length > 0 && !unavailable && !loading && !pending;
  return (
    <div dir="rtl" className="fixed inset-0 z-[1200]" role="dialog" aria-modal="true" aria-label="سلة التسوق">
      <Button variant="ghost" aria-label="إغلاق السلة" tabIndex={-1} onClick={() => setDrawerOpen(false)} className="absolute inset-0 h-full w-full rounded-none bg-foreground/50 hover:bg-foreground/50" />
      <aside ref={panelRef} className="absolute inset-y-0 end-0 flex h-[100dvh] w-full max-w-lg flex-col bg-card text-card-foreground shadow-card">
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 pb-3 pt-[max(12px,env(safe-area-inset-top))]">
          <div><h2 className="text-lg font-bold">سلة التسوق</h2><p className="text-xs text-muted-foreground">{count.toLocaleString("ar-EG")} قطعة</p></div>
          <div className="flex items-center gap-1">
            {items.length > 1 ? <Button variant="ghost" size="icon" title="إفراغ السلة" aria-label="إفراغ السلة" disabled={Boolean(pending)} onClick={() => { if (window.confirm("إفراغ سلة التسوق؟")) void run("clear", clearCart); }}><Trash2 /></Button> : null}
            <Button ref={closeRef} variant="ghost" size="icon" aria-label="إغلاق السلة" onClick={() => setDrawerOpen(false)}><X /></Button>
          </div>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3">
          {error ? <p role="alert" className="mb-3 rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p> : null}
          {loading && items.length === 0 ? <div role="status" className="grid h-48 place-items-center"><LoaderCircle className="animate-spin text-primary" /><span>نجهّز سلتك...</span></div> : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center"><ShoppingBag className="h-12 w-12 text-muted-foreground" /><h3 className="text-lg font-bold">سلتك فارغة</h3><Button asChild><Link to="/products" onClick={() => setDrawerOpen(false)}>تصفح المنتجات <ArrowLeft /></Link></Button></div>
          ) : items.map((item) => {
            const busy = pending === item.id;
            const stock = Math.max(0, Number(item.product.stock_left));
            return <article key={item.id} className="flex min-w-0 gap-3 border-b border-border py-4">
              <Link to="/product/$id" params={{ id: item.product_id }} onClick={() => setDrawerOpen(false)} className="h-24 w-24 shrink-0 overflow-hidden rounded-md bg-muted"><ProductImage src={item.product.images[0]} alt={item.product.name} eager className="h-full w-full" /></Link>
              <div className="min-w-0 flex-1">
                <div className="flex items-start gap-2"><Link to="/product/$id" params={{ id: item.product_id }} onClick={() => setDrawerOpen(false)} className="min-w-0 flex-1"><h3 className="line-clamp-2 text-sm font-semibold leading-6">{item.product.name}</h3></Link><Button variant="ghost" size="icon" aria-label={`حذف ${item.product.name} من السلة`} disabled={Boolean(pending)} onClick={() => void run(item.id, () => removeItem(item.id))} className="h-8 w-8 shrink-0 text-muted-foreground"><Trash2 /></Button></div>
                {item.size || item.color ? <p className="mt-1 text-xs text-muted-foreground">{[item.size, item.color].filter(Boolean).join(" · ")}</p> : null}
                <p className="mt-1 break-words text-sm font-bold text-primary">{formatPrice(item.product.price * item.quantity)}</p>
                <div className="mt-2 inline-flex h-10 items-center rounded-md border border-border">
                  <Button variant="ghost" size="icon" aria-label={`تقليل كمية ${item.product.name}`} disabled={Boolean(pending)} onClick={() => void run(item.id, () => item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : removeItem(item.id))}><Minus /></Button>
                  <span aria-live="polite" className="grid w-8 place-items-center text-sm tabular-nums">{busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : item.quantity.toLocaleString("ar-EG")}</span>
                  <Button variant="ghost" size="icon" aria-label={`زيادة كمية ${item.product.name}`} disabled={Boolean(pending) || item.quantity >= stock} onClick={() => void run(item.id, () => updateQuantity(item.id, item.quantity + 1))}><Plus /></Button>
                </div>
                {item.product.is_active === false || item.quantity > stock ? <p className="mt-1 text-xs text-destructive">الكمية المطلوبة غير متاحة؛ عدّل الكمية أو احذف المنتج.</p> : null}
              </div>
            </article>;
          })}
        </div>
        {items.length > 0 ? <footer className="shrink-0 border-t border-border px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-3">
          <div className="mb-3 flex items-center justify-between gap-3 text-sm"><span>إجمالي المنتجات</span><strong className="text-lg text-primary">{formatPrice(total)}</strong></div>
          <Button asChild disabled={!canCheckout} className="h-12 w-full bg-accent-solid text-accent-solid-foreground hover:bg-accent-solid/90"><Link to="/checkout" aria-disabled={!canCheckout} tabIndex={canCheckout ? 0 : -1} onClick={(event) => { if (!canCheckout) { event.preventDefault(); return; } setDrawerOpen(false); }}><LockKeyhole />الانتقال للدفع الآمن<ArrowLeft /></Link></Button>
        </footer> : null}
      </aside>
    </div>
  );
}
