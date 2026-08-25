import { Suspense } from "react";
import PaymentSuccessClient from "./PaymentSuccessClient";

export const dynamic = "force-static";
export const metadata = {
  title: "Payment Success | AIITZone",
  description: "Your AIITZone purchase is confirmed. Order verification and secure delivery.",
  robots: { index: false, follow: false },
};

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<PaymentSuccessFallback />}>
      <PaymentSuccessClient />
    </Suspense>
  );
}

function PaymentSuccessFallback() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 rounded-full border-2 border-cyan-500/30 border-t-cyan-400 animate-spin" />
        <p className="mt-4 text-sm font-semibold tracking-widest text-cyan-300/80">VERIFYING YOUR PURCHASE...</p>
      </div>
    </div>
  );
}
