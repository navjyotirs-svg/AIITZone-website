import { Suspense } from "react";
import MyProductsClient from "./MyProductsClient";

export const dynamic = "force-static";

export const metadata = {
  title: "My Products | AIITZone",
  description: "Access your purchased AIITZone solutions, delivery progress and secure downloads.",
  robots: { index: false, follow: false },
};

export default function MyProductsPage() {
  return (
    <Suspense fallback={<MyProductsFallback />}>
      <MyProductsClient />
    </Suspense>
  );
}

function MyProductsFallback() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 rounded-full border-2 border-cyan-500/30 border-t-cyan-400 animate-spin" />
        <p className="mt-4 text-sm font-semibold tracking-widest text-cyan-300/80">LOADING YOUR PORTAL...</p>
      </div>
    </div>
  );
}
