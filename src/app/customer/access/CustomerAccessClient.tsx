"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Loader2, ShieldCheck } from "lucide-react";
import { getApiUrl, API_CONFIG } from "@/config/api";

export default function CustomerAccessClient() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) { setMsg("Please enter a valid email."); return; }
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.AUTH_REQUEST_MAGIC_LINK), {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      setMsg(json.data?.message || json.message || "If an account exists, an access link has been sent.");
    } catch {
      setMsg("Service temporarily unavailable. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="section-shell py-16 flex flex-col items-center">
        <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-slate-900 p-8">
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500/10 border border-cyan-500/20">
              <ShieldCheck className="h-6 w-6 text-cyan-400" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-bold text-white">ACCESS YOUR NGSPL ACCOUNT</h1>
            <p className="mt-2 text-sm leading-6 text-slate-400">Enter the email address used for your purchase and we&apos;ll send you a secure access link.</p>
          </div>
          <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
            <label className="grid gap-1.5">
              <span className="text-xs font-bold tracking-widest text-slate-400">EMAIL</span>
              <input type="email" required value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@company.com" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none" />
            </label>
            <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-bold text-white hover:bg-cyan-500 disabled:opacity-60 min-h-[44px]">
              {loading ? <Loader2 className="h-4 w-4 animate-spin"/> : <Mail className="h-4 w-4"/>}
              {loading ? "Sending..." : "SEND SECURE ACCESS LINK"}
            </button>
          </form>
          {msg && <div className="mt-4 rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3 text-sm text-cyan-200">{msg}</div>}
          <div className="mt-6 flex justify-center gap-3 text-xs">
            <Link href="/my-products" className="text-cyan-400 hover:text-cyan-300">Go to My Products</Link>
            <span className="text-slate-600">|</span>
            <Link href="/" className="text-slate-400 hover:text-white">Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
