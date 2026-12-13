export const GUEST_CART_KEY = "shehara_cart_v1";
export function cartStorageKey(userId: string | null): string {
  return userId ? `shehara_cart_user_${userId}` : GUEST_CART_KEY;
}
export function clampCartQuantity(quantity: number): number {
  return Number.isFinite(quantity) ? Math.max(1, Math.min(999, Math.floor(quantity))) : 1;
}
