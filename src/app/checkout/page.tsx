import { Suspense } from "react";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata = {
  title: "Secure Checkout | AIITZone",
  description: "Complete your purchase of AIITZone software — HRMS, Digital Gate Pass and custom business solutions. Secure payment via Razorpay.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutPage() {
  return (
    <main className="min-w-0 bg-slate-50 pt-24 pb-20 dark:bg-slate-950">
      <div className="section-shell">
        <Suspense fallback={<div className="h-96 flex items-center justify-center">Loading checkout...</div>}>
          <CheckoutForm />
        </Suspense>
      </div>
    </main>
  );
}
