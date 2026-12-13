import { describe, test, expect } from "bun:test";
import { cartStorageKey, clampCartQuantity } from "./cart-storage";
describe("cart persistence", () => {
  test("cloud carts never share the guest merge key", () => {
    expect(cartStorageKey(null)).toBe("shehara_cart_v1");
    expect(cartStorageKey("customer-a")).not.toBe(cartStorageKey(null));
    expect(cartStorageKey("customer-a")).not.toBe(cartStorageKey("customer-b"));
  });
  test("quantities remain finite positive integers", () => {
    expect(clampCartQuantity(NaN)).toBe(1);
    expect(clampCartQuantity(0)).toBe(1);
    expect(clampCartQuantity(3.7)).toBe(3);
    expect(clampCartQuantity(1000)).toBe(999);
  });
});
