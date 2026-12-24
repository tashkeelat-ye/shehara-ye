import { describe, test, expect } from "bun:test";
import { paymentProblem, canPrepareOrder, cashToCollect, nextMerchantStatus } from "./checkout-rules";
describe("checkout and delivery rules", () => {
  const cash = {requiresReceipt:false,reference:"",hasReceipt:false,wallet:false,balance:0,total:15000};
  test("cash checkout needs no fabricated receipt", () => expect(paymentProblem(cash)).toBeNull());
  test("bank transfer needs reference and uploaded receipt", () => {
    expect(paymentProblem({...cash,requiresReceipt:true})).toBe("أدخل رقم عملية التحويل.");
    expect(paymentProblem({...cash,requiresReceipt:true,reference:"real-ref"})).toBe("أرفق صورة إيصال التحويل قبل المتابعة.");
    expect(paymentProblem({...cash,requiresReceipt:true,reference:"real-ref",hasReceipt:true})).toBeNull();
  });
  test("wallet payment cannot exceed balance", () => {
    expect(paymentProblem({...cash,wallet:true,balance:14999})).not.toBeNull();
    expect(paymentProblem({...cash,wallet:true,balance:15000})).toBeNull();
  });
  test("unverified transfers cannot be prepared", () => {
    expect(canPrepareOrder("jaib","pending")).toBe(false);
    expect(canPrepareOrder("jaib","paid")).toBe(true);
    expect(canPrepareOrder("cod","unpaid")).toBe(true);
  });
  test("couriers never collect an already paid order twice", () => {
    expect(cashToCollect("cod","unpaid",15000)).toBe(15000);
    expect(cashToCollect("cod","paid",15000)).toBe(0);
    expect(cashToCollect("bank","pending",15000)).toBe(0);
  });
  test("merchant prepares sequentially; delivery belongs to courier", () => {
    expect(nextMerchantStatus("new")).toBe("accepted");
    expect(nextMerchantStatus("accepted")).toBe("processing");
    expect(nextMerchantStatus("processing")).toBe("ready");
    expect(nextMerchantStatus("ready")).toBe("shipped");
    expect(nextMerchantStatus("shipped")).toBeNull();
    expect(nextMerchantStatus("cancelled")).toBeNull();
  });
});
