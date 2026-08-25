import { Suspense } from "react";
import CustomerAccessClient from "./CustomerAccessClient";

export const dynamic = "force-static";
export const metadata = {
  title: "Customer Access | NGSPL",
  description: "Securely access your purchased products with a magic link.",
  robots: { index: false, follow: false },
};

export default function CustomerAccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center"><div className="h-8 w-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" /></div>}>
      <CustomerAccessClient />
    </Suspense>
  );
}
