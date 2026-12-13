import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { supabase } from "@/integrations/supabase/client";
import { fetchProductsByIds, type Product } from "@/lib/db";
import { useAuth } from "@/lib/auth-context";

import { GUEST_CART_KEY, cartStorageKey, clampCartQuantity } from "@/lib/cart-storage";

// Cart writes go straight to cart_items (owner RLS policy).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function cartRpc(name: string, args: Record<string, any> = {}): Promise<{ error: unknown }> {
  const db = supabase as any; // eslint-disable-line @typescript-eslint/no-explicit-any
  const { data: auth } = await supabase.auth.getUser();
  const uid = auth.user?.id;
  if (!uid) return { error: new Error("not signed in") };
  if (name === "cart_add_item_atomic") {
    let q = db.from("cart_items").select("id,quantity").eq("user_id", uid).eq("product_id", args.p_product_id);
    q = args.p_size == null ? q.is("size", null) : q.eq("size", args.p_size);
    q = args.p_color == null ? q.is("color", null) : q.eq("color", args.p_color);
    const { data: rows, error } = await q.limit(1);
    if (error) return { error };
    const row = rows?.[0];
    if (row) {
      return db.from("cart_items").update({ quantity: Math.min(999, row.quantity + args.p_quantity) }).eq("id", row.id);
    }
    return db.from("cart_items").insert({ user_id: uid, product_id: args.p_product_id, quantity: args.p_quantity, size: args.p_size, color: args.p_color });
  }
  if (name === "cart_set_quantity") return db.from("cart_items").update({ quantity: args.p_quantity }).eq("id", args.p_line_id).eq("user_id", uid);
  if (name === "cart_remove_item") return db.from("cart_items").delete().eq("id", args.p_line_id).eq("user_id", uid);
  if (name === "cart_clear") return db.from("cart_items").delete().eq("user_id", uid);
  return { error: new Error("unknown cart op") };
}

const MAX_QUANTITY = 999;

export type CartLine = {
  id: string;
  product_id: string;
  quantity: number;
  size: string | null;
  color: string | null;
};

export type CartItem = CartLine & { product: Product };

type AddArgs = {
  productId: string;
  quantity?: number;
  size?: string | null;
  color?: string | null;
  openDrawer?: boolean;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  loading: boolean;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (args: AddArgs) => Promise<void>;
  updateQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  refresh: () => Promise<void>;
  getItemQuantity: (productId: string, size?: string | null, color?: string | null) => number;
};

const CartContext = createContext<CartContextValue | null>(null);

function lineKey(productId: string, size: string | null, color: string | null) {
  return `${productId}|${size ?? ""}|${color ?? ""}`;
}

function readLocal(storageKey = GUEST_CART_KEY): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(storageKey);
    const parsed = raw ? (JSON.parse(raw) as CartLine[]) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((line) =>
      line && typeof line.product_id === "string" &&
      Number.isFinite(Number(line.quantity)) && Number(line.quantity) >= 1,
    ).map((line) => ({
      id: typeof line.id === "string" ? line.id : lineKey(line.product_id, line.size ?? null, line.color ?? null),
      product_id: line.product_id,
      quantity: clampQuantity(Number(line.quantity)),
      size: line.size ?? null,
      color: line.color ?? null,
    }));
  } catch {
    return [];
  }
}

function writeLocal(lines: CartLine[], storageKey = GUEST_CART_KEY) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(lines));
  } catch (error) {
    console.error("[Cart] localStorage write failed:", error);
  }
}

function clampQuantity(quantity: number) {
  return clampCartQuantity(quantity);
}

function throwIfCartWriteFailed(result: { error: unknown }) {
  if (result.error) throw result.error;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [products, setProducts] = useState<Record<string, Product>>({});
  const [loading, setLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const mergedFor = useRef<string | null>(null);
  const storageKey = cartStorageKey(user?.id ?? null);

  const hydrateProducts = useCallback(async (current: CartLine[]) => {
    const ids = Array.from(new Set(current.map((line) => line.product_id)));
    if (ids.length === 0) {
      setProducts({});
      return;
    }
    try {
      const rows = await fetchProductsByIds(ids);
      setProducts((previous) => ({
        ...previous,
        ...Object.fromEntries(rows.map((product) => [product.id, product])),
      }));
    } catch (error) {
      console.warn("[Cart] product hydration failed:", error);
    }
  }, []);

  const loadDbCart = useCallback(async (userId: string) => {
    const { data, error } = await supabase
      .from("cart_items")
      .select("id,product_id,quantity,size,color")
      .eq("user_id", userId)
      .order("created_at")
      .returns<CartLine[]>();
    if (error) throw error;
    return data ?? [];
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      if (user && navigator.onLine) {
        const next = await loadDbCart(user.id);
        setLines(next);
        writeLocal(next, storageKey);
        await hydrateProducts(next);
      } else {
        const local = readLocal(storageKey);
        setLines(local);
        await hydrateProducts(local);
      }
    } catch (error) {
      console.warn("[Cart] cloud refresh failed; using local cart:", error);
      const local = readLocal(storageKey);
      setLines(local);
      await hydrateProducts(local);
    } finally {
      setLoading(false);
    }
  }, [user, storageKey, loadDbCart, hydrateProducts]);

  useEffect(() => {
    let cancelled = false;

    async function mergeGuestCart() {
      if (!user || !navigator.onLine) {
        mergedFor.current = null;
        await refresh();
        return;
      }
      if (mergedFor.current === user.id) {
        await refresh();
        return;
      }

      mergedFor.current = user.id;
      const local = readLocal();
      if (local.length > 0) {
        try {
          for (const line of local) {
            if (cancelled) return;
            const result = await cartRpc("cart_add_item_atomic", {
              p_product_id: line.product_id,
              p_quantity: clampQuantity(line.quantity),
              p_size: line.size,
              p_color: line.color,
            });
            throwIfCartWriteFailed(result);
            // Checkpoint each successful line so a later retry cannot add it twice.
            writeLocal(readLocal().filter((pendingLine) => pendingLine.id !== line.id));
          }
          // Clear the guest cart only after every cloud write reports success.
          writeLocal([]);
        } catch (error) {
          // Keep the guest copy if a cloud write fails so no items are silently lost.
          mergedFor.current = null;
          console.warn("[Cart] guest cart merge failed; local copy retained:", error);
        }
      }
      if (!cancelled) await refresh();
    }

    void mergeGuestCart();
    return () => { cancelled = true; };
  }, [user, refresh]);

  const addItem = useCallback<CartContextValue["addItem"]>(
    async ({ productId, quantity = 1, size = null, color = null, openDrawer = false }) => {
      if (user && !navigator.onLine) throw new Error("اتصل بالإنترنت لحفظ تغييرات السلة.");
      if (openDrawer) setDrawerOpen(true);
      const safeQuantity = clampQuantity(quantity);
      const key = lineKey(productId, size, color);

      setLines((previous) => {
        const index = previous.findIndex((line) => lineKey(line.product_id, line.size, line.color) === key);
        if (index >= 0) {
          const next = [...previous];
          const current = next[index];
          if (current) next[index] = { ...current, quantity: clampQuantity(current.quantity + safeQuantity) };
          return next;
        }
        return [...previous, { id: key, product_id: productId, quantity: safeQuantity, size, color }];
      });

      if (user && navigator.onLine) {
        try {
          const result = await cartRpc("cart_add_item_atomic", {
            p_product_id: productId,
            p_quantity: safeQuantity,
            p_size: size,
            p_color: color,
          });
          throwIfCartWriteFailed(result);
        } catch (error) {
          console.error("[Cart] atomic add failed:", error);
          await refresh();
          throw error;
        }
        await refresh();
        return;
      }

      const local = readLocal();
      const found = local.find((line) => lineKey(line.product_id, line.size, line.color) === key);
      if (found) {
        found.quantity = clampQuantity(found.quantity + safeQuantity);
      } else {
        local.push({ id: key, product_id: productId, quantity: safeQuantity, size, color });
      }
      writeLocal(local);
      setLines(local);
      await hydrateProducts(local);
    },
    [user, refresh, hydrateProducts],
  );

  const updateQuantity = useCallback<CartContextValue["updateQuantity"]>(
    async (lineId, quantity) => {
      if (user && !navigator.onLine) throw new Error("اتصل بالإنترنت لحفظ تغييرات السلة.");
      if (quantity < 1) {
        await removeItem(lineId);
        return;
      }
      const safeQuantity = clampQuantity(quantity);
      setLines((previous) => previous.map((line) => line.id === lineId ? { ...line, quantity: safeQuantity } : line));

      if (user && navigator.onLine) {
        try {
          const result = await cartRpc("cart_set_quantity", { p_line_id: lineId, p_quantity: safeQuantity });
          throwIfCartWriteFailed(result);
          await refresh();
        } catch (error) {
          console.error("[Cart] atomic quantity update failed:", error);
          await refresh();
          throw error;
        }
        return;
      }
      const local = readLocal().map((line) => line.id === lineId ? { ...line, quantity: safeQuantity } : line);
      writeLocal(local);
      setLines(local);
    },
    [user, refresh],
  );

  const removeItem = useCallback<CartContextValue["removeItem"]>(
    async (lineId) => {
      if (user && !navigator.onLine) throw new Error("اتصل بالإنترنت لحفظ تغييرات السلة.");
      setLines((previous) => previous.filter((line) => line.id !== lineId));
      if (user && navigator.onLine) {
        try {
          const result = await cartRpc("cart_remove_item", { p_line_id: lineId });
          throwIfCartWriteFailed(result);
          await refresh();
        } catch (error) {
          console.error("[Cart] remove failed:", error);
          await refresh();
          throw error;
        }
        return;
      }
      const local = readLocal().filter((line) => line.id !== lineId);
      writeLocal(local);
      setLines(local);
    },
    [user, refresh],
  );

  const clearCart = useCallback(async () => {
    if (user && !navigator.onLine) throw new Error("اتصل بالإنترنت لحفظ تغييرات السلة.");
    setLines([]);
    writeLocal([], storageKey);
    if (user && navigator.onLine) {
      try {
        const result = await cartRpc("cart_clear");
        throwIfCartWriteFailed(result);
        await refresh();
      } catch (error) {
        console.error("[Cart] clear failed:", error);
        await refresh();
        throw error;
      }
      return;
    }
    setProducts({});
  }, [user, storageKey, refresh]);

  const getItemQuantity = useCallback((productId: string, size: string | null = null, color: string | null = null) => {
    const key = lineKey(productId, size, color);
    const found = lines.find((line) => lineKey(line.product_id, line.size, line.color) === key);
    return found?.quantity ?? 0;
  }, [lines]);

  const items = useMemo<CartItem[]>(
    () => lines.map((line) => {
      const product = products[line.product_id];
      return product ? { ...line, product } : null;
    }).filter((value): value is CartItem => value !== null),
    [lines, products],
  );

  const value = useMemo<CartContextValue>(() => ({
    items,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    total: items.reduce((sum, item) => sum + (item.product?.price ?? 0) * item.quantity, 0),
    loading,
    drawerOpen,
    setDrawerOpen,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    refresh,
    getItemQuantity,
  }), [items, lines, loading, drawerOpen, addItem, updateQuantity, removeItem, clearCart, refresh, getItemQuantity]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
