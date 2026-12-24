import { useEffect, useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { WalletCards } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { fieldCls, FormField } from "@/components/form-ui";

export function PayoutSettings() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [method, setMethod] = useState("kuraimi");
  const [account, setAccount] = useState("");
  const [busy, setBusy] = useState(false);
  const { data: vendor, isPending, isError } = useQuery({
    queryKey: ["merchant-payout", user?.id], enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await supabase.from("vendors").select("id,payout_method,payout_account_number").eq("user_id", user!.id).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  useEffect(() => { if (vendor) { setMethod(vendor.payout_method || "kuraimi"); setAccount(vendor.payout_account_number || ""); } }, [vendor]);
  async function save(event: FormEvent) {
    event.preventDefault();
    if (!vendor || !user || busy) return;
    if (!account.trim()) { toast.error("أدخل رقم الحساب أو المحفظة."); return; }
    setBusy(true);
    try {
      const { data, error } = await supabase.from("vendors").update({ payout_method: method, payout_account_number: account.trim() }).eq("id", vendor.id).eq("user_id", user.id).select("id").single();
      if (error || !data) throw error ?? new Error("لم يتم حفظ الحساب");
      await queryClient.invalidateQueries({ queryKey: ["merchant-payout", user.id] });
      toast.success("تم حفظ حساب استلام المستحقات.");
    } catch { toast.error("تعذر حفظ الحساب. حاول مجددًا."); } finally { setBusy(false); }
  }
  return <section className="rounded-3xl border border-border bg-card p-5" dir="rtl">
    <h2 className="flex items-center gap-2 text-lg font-black"><WalletCards className="h-5 w-5 text-primary" />حساب استلام المستحقات</h2>
    <p className="mt-2 text-sm leading-6 text-muted-foreground">اربط حساب جيب أو الكريمي أو ون كاش بمتجرك. حفظ الرقم ليس تحويلًا ماليًا ولا تفويضًا بالخصم.</p>
    {isPending ? <p role="status" className="mt-4 text-sm">جارٍ تحميل الحساب...</p> : isError ? <p role="alert" className="mt-4 text-sm text-destructive">تعذر تحميل حساب الاستلام.</p> : vendor ? <form onSubmit={save} className="mt-4 grid gap-4 sm:grid-cols-2">
      <FormField label="وسيلة استلام المستحقات"><select value={method} onChange={e => setMethod(e.target.value)} className={fieldCls}><option value="kuraimi">الكريمي</option><option value="jeeb">جيب</option><option value="onecash">ون كاش</option></select></FormField>
      <FormField label="رقم الحساب / المحفظة" required><input dir="ltr" required value={account} onChange={e => setAccount(e.target.value)} maxLength={120} className={fieldCls} autoComplete="off" /></FormField>
      <Button type="submit" disabled={busy} className="min-h-12 rounded-2xl sm:col-span-2">{busy ? "جارٍ الحفظ..." : "حفظ حساب الاستلام"}</Button>
      <p className="text-xs leading-6 text-muted-foreground sm:col-span-2">تحويلات العملاء الحالية تُراجع بواسطة الإدارة. تابع الدفع والتجهيز وعامل التوصيل من صفحة طلبات متجري.</p>
    </form> : <p className="mt-4 text-sm text-muted-foreground">أكمل تسجيل متجرك أولًا.</p>}
  </section>;
}
