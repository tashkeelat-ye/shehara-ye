import { buildHead } from "@/lib/seo";
import { PayoutSettings } from "@/components/merchant/payout-settings";
import { createFileRoute } from "@tanstack/react-router";

import { VendorLogoEditor } from "@/components/merchant/vendor-logo-editor";
import { MerchantDashboard } from "@/components/merchant/merchant-dashboard";

export const Route = createFileRoute(
  "/_authenticated/merchant_/dashboard",
)({
  head: () => buildHead({path: "/merchant/dashboard", title: "لوحة التاجر | شهارة", description: "تابع منتجات متجرك وطلبات العملاء وحساب استلام المستحقات."}),

  component: MerchantDashboardPage,
});

function MerchantDashboardPage() {
  return (
    <div
      dir="rtl"
      className="mx-auto w-full max-w-7xl space-y-4 p-4 pb-10 sm:p-5"
    >
      <VendorLogoEditor />

      <MerchantDashboard />

      <PayoutSettings />
    </div>
  );
}
