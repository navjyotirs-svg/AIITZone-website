"use client";
/* eslint-disable @typescript-eslint/no-unused-vars */

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Download,
  ShieldCheck,
  Clock,
  AlertTriangle,
  Package,
  Mail,
  Phone,
  FileText,
  Loader2,
  LogOut,
  User,
  ShoppingBag,
  Sparkles,
  Building2,
  Users,
  RefreshCw,
  CheckCircle2,
  CalendarClock,
  Rocket,
  Headset,
  ArrowRight,
  ChevronDown,
  Search,
  Megaphone,
  Palette,
} from "lucide-react";
import { DemoDropdown } from "@/components/navigation/DemoDropdown";
import { getApiUrl, API_CONFIG } from "@/config/api";

type MeResponse = {
  success: boolean;
  data?: { customer: { public_id: string; email: string; name: string | null; phone: string | null; company: string | null } };
  error?: { code: string; message: string };
};

type ProductsResponse = {
  success: boolean;
  data?: {
    products: Array<{
      key: string;
      name: string;
      description: string;
      status: string;
      has_download: boolean;
      asset_key?: string | null;
      deliverable_id?: number;
    }>;
    deliverables: Array<{ id: number; name: string; deliverable_type: string; status: string }>;
  };
};

type OrdersResponse = {
  success: boolean;
  data?: { orders: Array<{ order_number: string; amount_paise: number; status: string; created_at: string; product: { slug: string; name: string }; invoice?: { available: boolean; public_id?: string; invoice_number?: string } }> };
};

type OnboardingResponse = {
  success: boolean;
  data?: {
    onboardings: Array<{
      onboarding_public_id: string;
      order: { public_id: string; order_number: string; total_paise: number; created_at: string; product: { slug: string; name: string; canonical: string; is_complete_package: boolean; is_hrms_gatepass: boolean } };
      status: string;
      tracker: Array<{ index: number; title: string; subtitle: string; desc: string; state: string }>;
      contact: { due_at: string; due_display: string; is_overdue: boolean; contacted_at: string | null };
      timeline: { estimated_go_live_at: string | null; estimated_window: string | null; go_live_at: string | null };
      timestamps: Record<string, string | null>;
      checklist: string[];
      support_note: string;
      events: Array<{ status: string; note_public: string | null; created_at: string }>;
    }>;
  };
};

function formatAmount(paise: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(paise / 100);
}

export default function MyProductsClient() {
  const [authState, setAuthState] = useState<"checking" | "authenticated" | "unauthenticated" | "error">("checking");
  const [me, setMe] = useState<MeResponse["data"] | null>(null);
  const [products, setProducts] = useState<ProductsResponse["data"] | null>(null);
  const [orders, setOrders] = useState<OrdersResponse["data"] | null>(null);
  const [onboarding, setOnboarding] = useState<OnboardingResponse["data"] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [magicEmail, setMagicEmail] = useState("");
  const [magicLoading, setMagicLoading] = useState(false);
  const [magicMsg, setMagicMsg] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [callbackLoading, setCallbackLoading] = useState(false);
  const [callbackMsg, setCallbackMsg] = useState<string | null>(null);
  const [activeOnboardingId, setActiveOnboardingId] = useState<string | null>(null);

  const fetchMe = useCallback(async () => {
    try {
      const res = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.CUSTOMER_ME), { credentials: "include" });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const json: any = await res.json();
      if (!res.ok || !json.success || !json.data || json.data.authenticated === false || !json.data.customer) {
        setAuthState("unauthenticated");
        return;
      }
      setMe(json.data);
      setAuthState("authenticated");
    } catch {
      setAuthState("error");
      setError("Unable to reach portal service.");
    }
  }, []);

  const fetchProductsAndOrders = useCallback(async () => {
    try {
      const [pRes, oRes, onRes] = await Promise.all([
        fetch(getApiUrl(API_CONFIG.ENDPOINTS.CUSTOMER_PRODUCTS), { credentials: "include" }),
        fetch(getApiUrl(API_CONFIG.ENDPOINTS.CUSTOMER_ORDERS), { credentials: "include" }),
        fetch(getApiUrl(API_CONFIG.ENDPOINTS.CUSTOMER_ONBOARDING), { credentials: "include" }),
      ]);
      const pJson: ProductsResponse = await pRes.json();
      const oJson: OrdersResponse = await oRes.json();
      const onJson: OnboardingResponse = await onRes.json().catch(() => ({ success: false } as OnboardingResponse));
      if (pJson.success && pJson.data) setProducts(pJson.data);
      if (oJson.success && oJson.data) setOrders(oJson.data);
      if (onJson.success && onJson.data) {
        setOnboarding(onJson.data);
        if (onJson.data.onboardings && onJson.data.onboardings.length > 0) {
          setActiveOnboardingId(onJson.data.onboardings[0].onboarding_public_id);
        }
      }
    } catch {}
  }, []);

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  useEffect(() => {
    if (authState === "authenticated") fetchProductsAndOrders();
  }, [authState, fetchProductsAndOrders]);

  const handleMagicRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!magicEmail || !magicEmail.includes("@")) {
      setMagicMsg("Please enter a valid purchase email.");
      return;
    }
    setMagicLoading(true);
    setMagicMsg(null);
    try {
      const res = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.AUTH_REQUEST_MAGIC_LINK), {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: magicEmail }),
      });
      const json = await res.json();
      if (res.ok) {
        setMagicMsg(json.data?.message || json.message || "If an account exists for this email, an access link has been sent.");
      } else {
        setMagicMsg(json.error?.message || "Unable to send access link. Please try again.");
      }
    } catch {
      setMagicMsg("Service temporarily unavailable. Please try again.");
    } finally {
      setMagicLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(getApiUrl(API_CONFIG.ENDPOINTS.CUSTOMER_LOGOUT), { method: "POST", credentials: "include" });
    } finally {
      setAuthState("unauthenticated");
      setMe(null);
    }
  };

  const handleDownload = async (productKey: string, deliverableId?: number) => {
    setDownloading(productKey + (deliverableId ?? ""));
    setDownloadError(null);
    try {
      const body = deliverableId ? { deliverable_id: deliverableId } : { entitlement_key: productKey };
      const res = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.CUSTOMER_DOWNLOAD_TOKEN), {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!res.ok || !json.success || !json.data?.token) {
        setDownloadError(json.error?.message || "Download not available. Please contact support.");
        setDownloading(null);
        return;
      }
      const url = getApiUrl(`${API_CONFIG.ENDPOINTS.DOWNLOAD_FILE}?token=${encodeURIComponent(json.data.token)}`);
      const a = document.createElement("a");
      a.href = url;
      a.download = "";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => setDownloading(null), 1500);
    } catch {
      setDownloading(null);
      setDownloadError("Download could not be started. Please try again.");
    }
  };

  const handleDownloadInvoice = async (publicId: string) => {
    setDownloading(publicId);
    setDownloadError(null);
    try {
      const url = getApiUrl(`/customer/invoice.php?invoice=${encodeURIComponent(publicId)}`);
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) {
        throw new Error("Could not download invoice.");
      }
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      
      const a = document.createElement("a");
      a.href = blobUrl;
      const contentDisposition = res.headers.get("Content-Disposition");
      let filename = "invoice.pdf";
      if (contentDisposition && contentDisposition.includes("filename=")) {
        filename = contentDisposition.split("filename=")[1].replace(/"/g, "");
      }
      a.download = filename;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      
      URL.revokeObjectURL(blobUrl);
      setDownloading(null);
    } catch {
      setDownloading(null);
      setDownloadError("Invoice could not be downloaded. Please try again.");
    }
  };

  const handleRequestCallback = async () => {
    if (!onboarding?.onboardings?.[0]) { setCallbackMsg("No order found for callback."); return; }
    const o = onboarding.onboardings[0];
    setCallbackLoading(true);
    setCallbackMsg(null);
    try {
      const res = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.CONTACT_SUBMIT), {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: me?.customer.name || me?.customer.email || "Customer",
          email: me?.customer.email || "",
          phone: me?.customer.phone || "",
          subject: `Implementation Callback — ${o.order.order_number}`,
          message: `Please call me regarding setup for ${o.order.product.name} (Order ${o.order.order_number}). I need help with onboarding.`,
          intent: "implementation_support",
          product_slug: o.order.product.slug,
          order_number: o.order.order_number,
          source_page: "my-products-onboarding",
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) setCallbackMsg("Callback requested — our team will contact you within 4 hours.");
      else setCallbackMsg(json.error?.message || "Unable to request callback. Please use Contact Support.");
    } catch {
      setCallbackMsg("Service temporarily unavailable. Please try Contact Support.");
    } finally { setCallbackLoading(false); }
  };

  const scrollToOnboarding = () => {
    document.getElementById("setup-onboarding")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (authState === "checking") {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 text-cyan-400 animate-spin" />
          <p className="mt-3 text-xs font-bold tracking-[0.18em] text-cyan-400">CHECKING ACCESS...</p>
        </div>
      </div>
    );
  }

  if (authState === "unauthenticated" || authState === "error") {
    return (
      <div className="min-h-screen bg-slate-950">
        <div className="section-shell py-16 flex flex-col items-center">
          <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-slate-900 p-8">
            <div className="text-center">
              <div className="text-[80px] leading-none mb-4 animate-bounce">😊</div>
              <h1 className="font-display text-2xl font-bold text-white">Sorry, you have to login</h1>
              <p className="mt-2 text-sm leading-6 text-slate-400">To view your products and services, please enter your email to get a secure access link.</p>
            </div>
            <form onSubmit={handleMagicRequest} className="mt-8 grid gap-4">
              <label className="grid gap-1.5">
                <span className="text-xs font-bold tracking-widest text-slate-400">EMAIL ADDRESS</span>
                <input
                  type="email"
                  required
                  value={magicEmail}
                  onChange={(e) => setMagicEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                />
              </label>
              <button
                type="submit"
                disabled={magicLoading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-bold text-white hover:bg-cyan-500 disabled:opacity-60 min-h-[44px]"
              >
                {magicLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
                {magicLoading ? "Sending..." : "SEND SECURE ACCESS LINK"}
              </button>
            </form>
            {magicMsg && (
              <div className="mt-4 rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3 text-sm text-cyan-200">{magicMsg}</div>
            )}
            {error && <p className="mt-4 text-sm text-red-300">{error}</p>}
            <div className="mt-6 flex justify-center gap-3 text-xs">
              <Link href="/" className="text-slate-400 hover:text-white">← Back to Home</Link>
              <span className="text-slate-600">|</span>
              <Link href="/contact-us" className="text-slate-400 hover:text-white">Contact Support</Link>
            </div>
            <p className="mt-6 text-center text-xs leading-5 text-slate-500">No password required. Links are single-use and expire in ~30 minutes. If you don’t receive an email, check spam or contact support.</p>
          </div>
        </div>
      </div>
    );
  }

  const firstName = me?.customer?.name ? me.customer.name.split(" ")[0] : (me?.customer?.email?.split("@")[0] ?? "there");
  const hasProducts = (products?.products?.length ?? 0) > 0;

  return (
    <div className="min-h-screen bg-slate-950">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-950/20 via-transparent to-transparent" />
        <div className="section-shell relative py-10">
          <p className="text-xs font-bold tracking-[0.18em] text-cyan-400">WELCOME BACK</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white capitalize">Welcome, {firstName} — Your Products & Projects</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">Access your purchased NGSPL solutions, view delivery progress and download available product files. Only your purchased products are shown here.</p>
        </div>
      </section>

      <div className="section-shell py-8">
        <div className="mx-auto max-w-5xl grid gap-8">
          {/* My Products & Services */}
          <div>
            <div className="flex items-center gap-3">
              <h2 className="font-display text-xl font-bold text-white">My Products & Services</h2>
              <span className="rounded-full bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 text-xs font-bold text-cyan-300">{products?.products.length ?? 0} owned</span>
              <button onClick={fetchProductsAndOrders} className="ml-auto inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white">
                <RefreshCw className="h-3.5 w-3.5" /> Refresh
              </button>
            </div>
            {!hasProducts ? (
              <div className="mt-4 rounded-2xl border border-white/10 bg-slate-900 p-8 text-center">
                <Package className="mx-auto h-8 w-8 text-slate-500" />
                <p className="mt-3 text-sm font-bold text-white">No products yet</p>
                <p className="mt-1 text-sm text-slate-400">Purchases linked to {me?.customer?.email} will appear here after payment is verified.</p>
                <Link href="/solutions/hrms-digital-gatepass" className="mt-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white">Explore Solutions</Link>
              </div>
            ) : (
              <>
                {downloadError && (
                  <div className="mt-4 rounded-xl border border-red-500/20 bg-red-950/30 p-4 flex gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-400 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-red-200">Download not available</p>
                      <p className="mt-1 text-xs text-red-300/80">{downloadError}</p>
                    </div>
                  </div>
                )}
                <div className="mt-4 grid gap-5 md:grid-cols-2">
                  {products!.products.map((p) => {
                    const isService = ["SEO_STARTER","DM_STARTER","BRANDING_STARTER"].includes(p.key);
                    if (isService) {
                      const serviceMeta: Record<string, { icon: typeof Search; color: string; plan: string; nextStep: string; cta: string; secondary: string }> = {
                        "SEO_STARTER": { icon: Search, color: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400", plan: "1 Month", nextStep: "SEO Audit & Strategy Review", cta: "VIEW SERVICE STATUS", secondary: "CONTACT SEO TEAM" },
                        "DM_STARTER": { icon: Megaphone, color: "bg-violet-500/10 border-violet-500/20 text-violet-400", plan: "1 Month", nextStep: "Campaign Requirement Review", cta: "VIEW CAMPAIGN ONBOARDING", secondary: "CONTACT MARKETING TEAM" },
                        "BRANDING_STARTER": { icon: Palette, color: "bg-amber-500/10 border-amber-500/20 text-amber-400", plan: "One-Time", nextStep: "Brand Discovery & Asset Collection", cta: "VIEW PROJECT STATUS", secondary: "CONTACT BRAND TEAM" },
                      };
                      const meta = serviceMeta[p.key];
                      const Icon = meta.icon;
                      const ob = onboarding?.onboardings?.find(ob => ob.order.product.slug === (p.key === "SEO_STARTER" ? "seo-optimization-starter" : p.key === "DM_STARTER" ? "digital-marketing-starter" : "branding-digital-presence-starter")) || onboarding?.onboardings?.find(ob => ob.order.product.name.toLowerCase().includes(p.name.toLowerCase().split(" ")[0].toLowerCase()));
                      const statusLabel = ob?.status ? ob.status.replace(/_/g, " ") : (p.status === "SERVICE" ? "ONBOARDING" : p.status);
                      const purchasedAt = ob?.order.created_at ? new Date(ob.order.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : null;
                      return (
                        <div key={p.key} className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-white/[0.06] to-white/[0.03] p-6 flex flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${meta.color}`}>
                              <Icon className="h-5 w-5" />
                            </div>
                            <span className="rounded-full bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 text-xs font-bold text-cyan-300">
                              {statusLabel}
                            </span>
                          </div>
                          <h3 className="mt-4 font-display text-lg font-bold text-white">{p.name}</h3>
                          <p className="mt-1 text-sm leading-6 text-slate-400">{p.description}</p>
                          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                            <div className="rounded-lg bg-white/5 px-3 py-2 border border-white/10">
                              <p className="font-bold text-slate-400">PLAN</p>
                              <p className="font-bold text-white">{meta.plan}</p>
                            </div>
                            <div className="rounded-lg bg-white/5 px-3 py-2 border border-white/10">
                              <p className="font-bold text-slate-400">PURCHASED</p>
                              <p className="font-bold text-white">{purchasedAt || "—"}</p>
                            </div>
                          </div>
                          <p className="mt-3 text-xs font-bold tracking-widest text-cyan-300">Next Step: {meta.nextStep}</p>
                          {p.key === "DM_STARTER" && <p className="mt-1 text-xs text-amber-300">Ad spend configured separately.</p>}
                          <div className="mt-5 flex flex-col gap-2">
                            <button onClick={() => {
                              if (ob) setActiveOnboardingId(ob.onboarding_public_id);
                              document.getElementById("setup-onboarding")?.scrollIntoView({ behavior: "smooth" });
                            }} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-bold text-white hover:bg-cyan-500 min-h-[44px]">
                              {meta.cta} <ArrowRight className="h-4 w-4" />
                            </button>
                            <Link href="/contact-us" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 min-h-[44px]">
                              {meta.secondary}
                            </Link>
                          </div>
                        </div>
                      );
                    }
                    const isCustom = p.key === "CUSTOM_WEBSITE" || p.key === "CUSTOM_APP";
                    const isReady = p.status === "READY";
                    const isProject = isCustom && !isReady;
                    const statusLabel = isCustom ? (isReady ? "READY" : p.status === "IN_PROGRESS" ? "IN PROGRESS" : "REQUIREMENT REVIEW") : p.status;
                    return (
                      <div key={p.key} className={`rounded-2xl border p-6 flex flex-col ${isProject ? "border-amber-500/15 bg-amber-950/10" : "border-white/10 bg-white/[0.04]"}`}>
                        <div className="flex items-start justify-between gap-3">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${p.key === "HRMS" ? "bg-cyan-500/10 border-cyan-500/20" : p.key === "GATEPASS" ? "bg-violet-500/10 border-violet-500/20" : "bg-amber-500/10 border-amber-500/20"}`}>
                            {p.key === "HRMS" ? <Users className="h-5 w-5 text-cyan-400" /> : p.key === "GATEPASS" ? <Building2 className="h-5 w-5 text-violet-400" /> : <FileText className="h-5 w-5 text-amber-400" />}
                          </div>
                          <span className={`rounded-full px-2.5 py-1 text-xs font-bold border ${p.has_download || isReady ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" : isProject ? "bg-amber-500/10 border-amber-500/20 text-amber-300" : "bg-white/5 border-white/10 text-slate-300"}`}>
                            {isProject ? statusLabel : p.has_download ? "AVAILABLE" : statusLabel}
                          </span>
                        </div>
                        <h3 className="mt-4 font-display text-lg font-bold text-white">{p.name}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-400">{p.description}</p>
                        {(() => {
                          const ob = onboarding?.onboardings?.find(ob => ob.order.product.canonical && (p.key === "HRMS" ? ob.order.product.canonical.includes("hrms") : p.key === "GATEPASS" ? ob.order.product.canonical.includes("gatepass") || ob.order.product.canonical.includes("hrms") : true)) || onboarding?.onboardings?.find(ob => ob.order.product.name.toLowerCase().includes(p.name.toLowerCase().split(" ")[0].toLowerCase()));
                          const implMap: Record<string,string> = { PAYMENT_CONFIRMED: "SETUP PENDING", TEAM_CONTACT_PENDING: "TEAM CONTACT PENDING", TEAM_CONTACTED: "CONTACTED — REVIEWING", REQUIREMENT_REVIEW: "REQUIREMENT REVIEW", SETUP_IN_PROGRESS: "SETUP IN PROGRESS", DEPLOYMENT_IN_PROGRESS: "DEPLOYMENT IN PROGRESS", READY_FOR_REVIEW: "READY FOR REVIEW", LIVE: "LIVE", ON_HOLD: "ON HOLD" };
                          const implLabel = ob ? (implMap[ob.status] || ob.status) : null;
                          const isLive = ob?.status === "LIVE";
                          return (
                            <>
                              {implLabel && (
                                <p className={`mt-2 text-xs font-bold tracking-widest ${isLive ? "text-emerald-300" : "text-cyan-300/80"}`}>
                                  Implementation: {implLabel}
                                </p>
                              )}
                              <div className="mt-5 flex flex-col gap-2">
                                {ob && (
                                  <button onClick={() => {
                                    setActiveOnboardingId(ob.onboarding_public_id);
                                    document.getElementById("setup-onboarding")?.scrollIntoView({ behavior: "smooth" });
                                  }} className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-5 py-3 text-sm font-bold text-cyan-300 hover:bg-cyan-500/20 min-h-[44px]">
                                    VIEW ONBOARDING STATUS <ArrowRight className="h-4 w-4" />
                                  </button>
                                )}
                                {isCustom ? (
                                  isReady ? (
                                    <button onClick={() => handleDownload(p.key, p.deliverable_id)} disabled={!!downloading} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-500 min-h-[44px]">
                                      {downloading === p.key + (p.deliverable_id ?? "") ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />} DOWNLOAD {p.name.toUpperCase()} →
                                    </button>
                                  ) : (
                                    <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs leading-5 text-amber-200">
                                      Preparation in Progress — our team will complete requirements before delivery. <Link href="/contact-us" className="font-bold underline">Contact Project Team</Link>
                                    </div>
                                  )
                                ) : p.has_download ? (
                                    <div className="flex flex-col sm:flex-row gap-2">
                                      <button onClick={() => handleDownload(p.key)} disabled={!!downloading} className="inline-flex w-full flex-1 items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-bold text-white hover:bg-cyan-500 min-h-[44px]">
                                        {downloading === p.key ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />} {p.key === "HRMS" ? "DOWNLOAD HRMS →" : "DOWNLOAD GATE PASS →"}
                                      </button>
                                      <div className="flex shrink-0">
                                        <DemoDropdown />
                                      </div>
                                    </div>
                                ) : (
                                  <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-slate-400">Access pending</div>
                                )}
                              </div>
                            </>
                          );
                        })()}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
            <div className="mt-6 rounded-xl bg-cyan-500/5 border border-cyan-500/10 p-4 flex gap-3">
              <ShieldCheck className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
              <p className="text-xs leading-5 text-slate-300"><span className="font-bold text-white">Secure:</span> Downloads are authorized for your account only and use short-lived tokens (30 min). Do not share your portal link.</p>
            </div>
          </div>

          {/* ===== YOUR SETUP & ONBOARDING JOURNEY ===== */}
          <div id="setup-onboarding" className="rounded-2xl border border-cyan-500/20 bg-gradient-to-b from-slate-900 to-slate-950 p-6 md:p-8 scroll-mt-6">
            <div className="text-center md:text-left">
              <p className="text-xs font-bold tracking-[0.18em] text-cyan-400">YOUR SETUP & ONBOARDING JOURNEY</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">Your purchase is confirmed. Our team will now prepare your solution.</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400 max-w-3xl">
                Your purchase is confirmed. Our business and implementation team will now connect with you, finalize your configuration and prepare your solution for deployment.
              </p>
            </div>

            {!onboarding || onboarding.onboardings.length === 0 ? (
              <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-6 text-center">
                <CalendarClock className="mx-auto h-8 w-8 text-slate-500" />
                <p className="mt-3 text-sm font-bold text-white">Onboarding details will appear here after payment verification.</p>
                <p className="mt-1 text-xs text-slate-400">Once your payment is verified, you&apos;ll see your 4-hour contact window and 24–48 hour target go-live here.</p>
              </div>
            ) : (
              <div className="mt-6 grid gap-12">
                {onboarding.onboardings.filter(ob => ob.onboarding_public_id === activeOnboardingId).map((ob) => {
                  const isComplete = ob.order.product.is_complete_package;
                  const isLive = ob.status === "LIVE";
                  const isOverdue = ob.contact.is_overdue;
                  return (
                    <div key={ob.onboarding_public_id} className="relative">
                      {/* Summary card */}
                      <div className="grid gap-4 md:grid-cols-3 rounded-xl border border-white/10 bg-slate-900 p-5">
                        <div>
                          <p className="text-xs font-bold tracking-widest text-slate-500">CURRENT STAGE</p>
                          <p className="mt-1 text-sm font-bold text-white flex items-center gap-1.5">
                            {isLive ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <Clock className="h-4 w-4 text-cyan-400" />}
                            {ob.status.replace(/_/g, " ")}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">{ob.tracker.find(t => t.state === "current")?.title || "In progress"} {ob.status === "LIVE" ? "— Your solution is live" : ""}</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold tracking-widest text-slate-500">BUSINESS TEAM CONTACT</p>
                          <p className={`mt-1 text-sm font-bold ${isOverdue ? "text-amber-300" : "text-white"}`}>{isLive ? "Completed" : ob.status === "TEAM_CONTACTED" ? "Contacted" : "Within 4 Hours"}</p>
                          <p className={`mt-1 text-xs ${isOverdue ? "text-amber-200" : "text-slate-400"}`}>{ob.contact.due_display}</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold tracking-widest text-slate-500">TARGET GO-LIVE</p>
                          <p className="mt-1 text-sm font-bold text-white">{isLive ? (ob.timeline.go_live_at ? new Date(ob.timeline.go_live_at).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}) : "Live") : ob.timeline.estimated_window || "24–48 hours after required inputs"}</p>
                          <p className="mt-1 text-xs text-slate-400">{isComplete && !isLive ? "Core software: 24–48h • Custom projects: after scope" : "Subject to required information"}</p>
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-slate-300">Order {ob.order.order_number}</span>
                        <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 font-semibold text-cyan-300">{ob.order.product.name}</span>
                        {isOverdue && <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 font-bold text-amber-300">Follow-up required</span>}
                      </div>

                      {/* Process Tracker — vertical timeline */}
                      <div className="mt-8 rounded-xl border border-white/5 bg-slate-950 p-6">
                        <div className="flex items-center justify-between">
                          <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                            {isLive ? <Rocket className="h-5 w-5 text-emerald-400" /> : <Headset className="h-5 w-5 text-cyan-400" />}
                            {isLive ? "YOUR SOLUTION IS LIVE" : "Implementation Journey"}
                          </h3>
                          <span className={`rounded-full px-2.5 py-1 text-xs font-bold border ${isLive ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" : "bg-white/5 border-white/10 text-slate-300"}`}>{isLive ? "LIVE" : ob.status.replace(/_/g," ")}</span>
                        </div>
                        {isLive && ob.timeline.go_live_at && <p className="mt-1 text-xs text-emerald-300/80">Go Live Date: {new Date(ob.timeline.go_live_at).toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})} • {new Date(ob.timeline.go_live_at).toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})}</p>}

                        <ol className="mt-6 relative border-l border-white/10 ml-3 space-y-0" role="list" aria-label="Onboarding steps">
                          {ob.tracker.map((step) => {
                            const isCompleteStep = step.state === "complete";
                            const isCurrent = step.state === "current";
                            return (
                              <li key={step.index} className="relative pl-8 pb-7 last:pb-0">
                                <span aria-hidden className={`absolute left-[-9px] top-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 ${isCompleteStep ? "bg-emerald-500 border-emerald-500 text-white" : isCurrent ? "bg-amber-500 border-amber-500 text-white animate-pulse" : "bg-slate-900 border-white/15 text-slate-500"}`}>
                                  {isCompleteStep ? <CheckCircle2 className="h-3 w-3" /> : isCurrent ? <span className="h-2 w-2 rounded-full bg-white" /> : <span className="h-1.5 w-1.5 rounded-full bg-white/40" />}
                                </span>
                                <div className="flex flex-wrap items-baseline gap-2">
                                  <span className="text-xs font-bold tracking-widest text-slate-500">0{step.index}</span>
                                  <h4 className={`text-sm font-bold ${isCompleteStep ? "text-emerald-300" : isCurrent ? "text-amber-300" : "text-slate-300"}`}>{step.title}</h4>
                                  <span className={`text-xs font-semibold tracking-wide ${isCompleteStep ? "text-emerald-400" : isCurrent ? "text-amber-400" : "text-slate-500"}`}>{isCurrent ? "Current" : isCompleteStep ? "Complete" : "Upcoming"} — {step.subtitle}</span>
                                </div>
                                <p className="mt-1 text-xs leading-5 text-slate-400">{step.desc}</p>
                                {step.index === 2 && !isCompleteStep && (
                                  <p className="mt-2 rounded-lg border border-cyan-500/15 bg-cyan-500/5 px-3 py-2 text-xs leading-5 text-cyan-200">
                                    Our team will contact you within 4 hours of successful payment to confirm your requirements and preferred setup. Target: <span className="font-bold">{ob.contact.due_display}</span>
                                  </p>
                                )}
                                {step.index === 6 && (
                                  <p className="mt-2 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-xs leading-5 text-slate-400">
                                    After receiving the required configuration details and access information, our team will prepare and deploy your solution. <span className="font-bold text-white">Target: 24–48 hours</span>. {isComplete ? "Custom website/app timeline is finalized after scope confirmation." : ""}
                                  </p>
                                )}
                              </li>
                            );
                          })}
                        </ol>

                        {/* Plan-specific detail for Hrms+GatePass vs Complete vs Services */}
                        <div className="mt-6 grid gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                          {(() => {
                            const canonical = ob.order.product.canonical || ob.order.product.slug;
                            if (isComplete) {
                              return (
                                <>
                                  <p className="text-xs font-bold tracking-widest text-slate-400">PLAN-SPECIFIC • COMPLETE DIGITAL PACKAGE</p>
                                  <div className="grid gap-3 md:grid-cols-2">
                                    <div className="rounded-lg border border-emerald-500/15 bg-emerald-500/5 p-3 hover:bg-emerald-500/10 transition-colors">
                                      <p className="text-xs font-bold text-emerald-300">CORE SOFTWARE (HRMS + Gate Pass)</p>
                                      <p className="mt-1 text-xs leading-5 text-slate-300">HRMS configuration (employees, attendance, leave, tasks, reports) + Gate Pass (visitor registration, approval flow, entry/exit). <span className="font-bold text-white">Target 24–48 Hours</span> after required inputs.</p>
                                    </div>
                                    <div className="rounded-lg border border-amber-500/15 bg-amber-950/10 p-3 hover:bg-amber-950/20 transition-colors">
                                      <p className="text-xs font-bold text-amber-300">CUSTOM DIGITAL PROJECTS</p>
                                      <p className="mt-1 text-xs leading-5 text-amber-100/80">Custom Website / Web App — <span className="font-bold">REQUIREMENT REVIEW</span> • Custom Application — <span className="font-bold">REQUIREMENT REVIEW</span></p>
                                      <p className="mt-1 text-xs text-amber-200/70">Timeline confirmed after scope review. Not guaranteed in 24–48 hours.</p>
                                    </div>
                                  </div>
                                </>
                              );
                            }
                            if (canonical === 'seo-optimization-starter' || canonical === 'seo-optimization') {
                              return (
                                <>
                                  <p className="text-xs font-bold tracking-widest text-cyan-400">PLAN-SPECIFIC • SEO OPTIMIZATION</p>
                                  <ul className="grid gap-1.5 text-xs leading-5 text-slate-300">
                                    <li>• <span className="text-white font-medium">Audit Phase:</span> Technical SEO review, keyword research, core page mapping.</li>
                                    <li>• <span className="text-white font-medium">Optimization Phase:</span> Applying meta tags, schema markup, and performance tweaks.</li>
                                    <li>• <span className="text-white font-medium">Tracking Phase:</span> Google Search Console & Analytics integration setup.</li>
                                  </ul>
                                </>
                              );
                            }
                            if (canonical === 'digital-marketing-starter' || canonical === 'digital-marketing') {
                              return (
                                <>
                                  <p className="text-xs font-bold tracking-widest text-violet-400">PLAN-SPECIFIC • DIGITAL MARKETING</p>
                                  <ul className="grid gap-1.5 text-xs leading-5 text-slate-300">
                                    <li>• <span className="text-white font-medium">Strategy Review:</span> Target audience, channel selection (Google Ads / Meta Ads).</li>
                                    <li>• <span className="text-white font-medium">Setup Phase:</span> Creative development, tracking pixel installation, and campaign structuring.</li>
                                    <li>• <span className="text-white font-medium">Launch Phase:</span> Campaign activation (Subject to ad-spend configuration).</li>
                                  </ul>
                                </>
                              );
                            }
                            if (canonical === 'branding-digital-presence-starter' || canonical === 'branding-digital-presence') {
                              return (
                                <>
                                  <p className="text-xs font-bold tracking-widest text-amber-400">PLAN-SPECIFIC • BRANDING & ONLINE PRESENCE</p>
                                  <ul className="grid gap-1.5 text-xs leading-5 text-slate-300">
                                    <li>• <span className="text-white font-medium">Discovery Phase:</span> Collection of existing assets, logo review, and brand alignment.</li>
                                    <li>• <span className="text-white font-medium">Design Phase:</span> Core visual identity generation, color palettes, and typography definition.</li>
                                    <li>• <span className="text-white font-medium">Delivery:</span> Hand-off of Brand Guidelines kit and deployment to required touchpoints.</li>
                                  </ul>
                                </>
                              );
                            }
                            if (ob.order.product.is_hrms_gatepass) {
                              return (
                                <>
                                  <p className="text-xs font-bold tracking-widest text-slate-400">PLAN-SPECIFIC • HRMS + DIGITAL GATE PASS</p>
                                  <ul className="grid gap-1.5 text-xs leading-5 text-slate-300">
                                    <li>• Organisation details, employee structure, visitor/gate flow, approval hierarchy</li>
                                    <li>• HRMS: employees, attendance, leave, tasks, reports → Gate Pass: visitor registration, approval, entry/exit</li>
                                    <li>• Deployment & testing → <span className="font-bold text-white">Go Live — Target 24–48 Hours after required inputs</span></li>
                                  </ul>
                                </>
                              );
                            }
                            return (
                              <>
                                <p className="text-xs font-bold tracking-widest text-slate-400">PLAN-SPECIFIC • HRMS</p>
                                <p className="text-xs leading-5 text-slate-300">Organisation details → employee/department configuration → HRMS setup → deployment → access. Target 24–48 hours after required configuration details are received.</p>
                              </>
                            );
                          })()}
                        </div>

                        {/* Activity */}
                        {ob.events && ob.events.length > 0 && (
                          <div className="mt-6">
                            <p className="text-xs font-bold tracking-widest text-slate-500">IMPLEMENTATION UPDATES</p>
                            <ul className="mt-2 space-y-1.5">
                              {ob.events.map((ev, idx) => (
                                <li key={idx} className="flex items-center gap-2 text-xs text-slate-400">
                                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-500/60" /> {ev.status.replace(/_/g," ")} — {new Date(ev.created_at).toLocaleDateString("en-IN")} {ev.note_public ? `• ${ev.note_public}` : ""}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Checklist */}
                      <div className="mt-6 rounded-xl border border-white/10 bg-slate-900 p-6">
                        <h3 className="font-display text-sm font-bold text-white">TO HELP US COMPLETE YOUR SETUP</h3>
                        <p className="mt-1 text-xs text-slate-400">Depending on your package, our team may ask for:</p>
                        <ul className="mt-3 grid gap-1.5 md:grid-cols-2 text-xs leading-5 text-slate-300">
                          {ob.checklist.map((c) => (
                            <li key={c} className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-500/70 shrink-0" /> {c}</li>
                          ))}
                        </ul>
                        <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-500/15 bg-amber-500/5 px-3 py-2">
                          <ShieldCheck className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
                          <p className="text-xs leading-5 text-amber-100/80"><span className="font-bold text-amber-200">Secure access:</span> {ob.support_note} Your implementation representative will guide you through a secure handoff — please do not paste passwords into portal text fields.</p>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Support CTA (Moved outside the loop so it only shows once) */}
                <div className="mt-2 rounded-xl border border-white/10 bg-white/[0.02] p-6">
                  <h3 className="font-display text-sm font-bold text-white">NEED HELP WITH YOUR SETUP?</h3>
                  <div className="mt-4 flex flex-col sm:flex-row gap-3">
                    <Link href="/contact-us" className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-bold text-white hover:bg-cyan-500">
                      CONTACT IMPLEMENTATION TEAM <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button onClick={handleRequestCallback} disabled={callbackLoading} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-60">
                      {callbackLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Phone className="h-4 w-4" />} REQUEST A CALLBACK
                    </button>
                  </div>
                  {callbackMsg && <p className="mt-3 rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-200">{callbackMsg}</p>}
                  <div className="mt-4 grid gap-3 md:grid-cols-3">
                    <a href="mailto:future.navjyoti@gmail.com" className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-xs font-semibold text-white"><Mail className="h-4 w-4 text-cyan-400" /> future.navjyoti@gmail.com</a>
                    <a href="tel:+918448555350" className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-xs font-semibold text-white"><Phone className="h-4 w-4 text-cyan-400" /> +91 84485 55350</a>
                    <button onClick={scrollToOnboarding} className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-xs font-semibold text-white"><ChevronDown className="h-4 w-4 text-cyan-400" /> Back to top</button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Recent Orders */}
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-cyan-400" />
              <h3 className="font-display text-lg font-bold text-white">Recent Orders</h3>
            </div>
            {(orders?.orders?.length ?? 0) === 0 ? (
              <p className="mt-4 text-sm text-slate-400">No orders yet.</p>
            ) : (
              <div className="mt-4 grid gap-3">
                {orders!.orders.map((o) => (
                  <div key={o.order_number} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <div>
                      <p className="font-mono text-sm font-bold text-white">{o.order_number}</p>
                      <p className="text-xs text-slate-400">{o.product.name} • {new Date(o.created_at).toLocaleDateString("en-IN")}</p>
                    </div>
                    <div className="flex items-center flex-wrap justify-end gap-3 mt-2 sm:mt-0">
                      <span className="text-sm font-bold text-white">{formatAmount(o.amount_paise)}</span>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-bold border ${o.status === "PAID" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" : "bg-white/5 border-white/10 text-slate-300"}`}>{o.status}</span>
                      {o.invoice?.available && (
                        <button
                          onClick={() => handleDownloadInvoice(o.invoice!.public_id!)}
                          disabled={downloading === o.invoice!.public_id}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/10 disabled:opacity-50 transition-colors"
                        >
                          {downloading === o.invoice!.public_id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
                          DOWNLOAD INVOICE
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Explore More */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h3 className="font-display text-lg font-bold text-white flex items-center gap-2"><Sparkles className="h-5 w-5 text-cyan-400" /> Explore More Solutions</h3>
            <p className="mt-1 text-sm text-slate-400">Not part of your owned products — discover what else NGSPL offers.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/solutions/hrms-package" className="rounded-full border border-white/10 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-300">HRMS</Link>
              <Link href="/solutions/hrms-digital-gatepass" className="rounded-full border border-white/10 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-300">HRMS + Gate Pass ₹15k</Link>
              <Link href="/solutions/complete-digital-business-package" className="rounded-full border border-white/10 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-300">Complete ₹20k</Link>
              <Link href="/contact-us" className="rounded-full bg-cyan-600 px-4 py-2 text-xs font-bold text-white">Contact Sales</Link>
            </div>
          </div>

          {/* Need Help */}
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
            <h3 className="font-display text-lg font-bold text-white">Need Help?</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <a href="mailto:future.navjyoti@gmail.com" className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <Mail className="h-5 w-5 text-cyan-400" /> <span className="text-sm font-semibold text-white">future.navjyoti@gmail.com</span>
              </a>
              <a href="tel:+918448555350" className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <Phone className="h-5 w-5 text-cyan-400" /> <span className="text-sm font-semibold text-white">+91 84485 55350</span>
              </a>
              <Link href="/customer/access" className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm font-semibold text-white">
                <Clock className="h-5 w-5 text-cyan-400" /> Request Access Link
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
