export function paymentProblem(input: { requiresReceipt: boolean; reference: string; hasReceipt: boolean; wallet: boolean; balance: number; total: number }): string | null {
  if (input.wallet && input.balance < input.total) return "رصيد محفظتك غير كافٍ لإتمام هذا الطلب.";
  if (input.requiresReceipt && !input.reference.trim()) return "أدخل رقم عملية التحويل.";
  if (input.requiresReceipt && !input.hasReceipt) return "أرفق صورة إيصال التحويل قبل المتابعة.";
  return null;
}
export function canPrepareOrder(methodCode: string, paymentStatus: string): boolean {
  return methodCode === "cod" || paymentStatus === "paid";
}
export function cashToCollect(methodCode: string, paymentStatus: string, total: number): number {
  return methodCode === "cod" && paymentStatus !== "paid" ? total : 0;
}
export function nextMerchantStatus(status: string): string | null {
  const next: Record<string, string> = { new: "accepted", accepted: "processing", processing: "ready", ready: "shipped" };
  return next[status] ?? null;
}
