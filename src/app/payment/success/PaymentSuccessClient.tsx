"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useCustomerAuth } from "@/context/CustomerAuthContext";
import {
  CheckCircle2,
  Download,
  ShieldCheck,
  Clock,
  AlertTriangle,
  Package,
  Mail,
  Phone,
  ArrowRight,
  FileText,
  Loader2,
  XCircle,
  RefreshCw,
  Sparkles,
  Building2,
  Users,
} from "lucide-react";
import { getApiUrl, API_CONFIG } from "@/config/api";

type FulfillmentState =
  | "VERIFYING"
  | "PAID_READY"
  | "PAID_PARTIAL"
  | "PAYMENT_PROCESSING"
  | "PAYMENT_FAILED"
  | "ORDER_NOT_FOUND"
  | "ACCESS_DENIED"
  | "BACKEND_UNAVAILABLE";

type Entitlement = {
  key: string;
  name: string;
  description?: string;
  status: string;
  version?: string | null;
  download_token?: string;
  download_url?: string;
  expires_in_minutes?: number;
};

type Deliverable = {
  id: number;
  name: string;
  type: string;
  status: string;
  download_token?: string;
  download_url?: string;
};

type FulfillmentResponse = {
  success: boolean;
  data?: {
    order: {
      order_number: string;
      status: string;
      product: { slug: string; name: string };
      amount_paise: number;
      currency: string;
      created_at: string;
    };
    fulfillment: { state: string; message: string };
    entitlements: Entitlement[];
    deliverables: Deliverable[];
  };
  error?: { code: string; message: string };
};

function formatAmount(paise: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(paise / 100);
}

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function PaymentSuccessClient() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order");
  const { refreshCustomer } = useCustomerAuth();
  const [state, setState] = useState<FulfillmentState>("VERIFYING");
  const [data, setData] = useState<FulfillmentResponse["data"] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const fetchFulfillment = useCallback(async (poll = false) => {
    if (!orderId) {
      setState("ORDER_NOT_FOUND");
      setError("No order identifier provided.");
      return;
    }
    // Master prompt §3 & §44: reject mock/dummy order IDs before API call
    if (orderId.startsWith("mock_") || orderId.startsWith("test_") || orderId.startsWith("dummy_") || orderId.startsWith("mock_order_") || orderId.startsWith("order_mock_")) {
      console.error("[INVALID_SUCCESS_ORDER_REFERENCE]", orderId);
      setState("ORDER_NOT_FOUND");
      setError("Invalid purchase reference. This order identifier is not a real order. Please use the link from your confirmation email or contact support.");
      return;
    }
    // Validate UUID format expected from backend
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(orderId)) {
      console.error("[INVALID_SUCCESS_ORDER_REFERENCE] non-UUID", orderId);
      setState("ORDER_NOT_FOUND");
      setError("Invalid order identifier format. Please check your confirmation email.");
      return;
    }
    try {
      const url = getApiUrl(`${API_CONFIG.ENDPOINTS.ORDER_FULFILLMENT}?order=${encodeURIComponent(orderId)}`);
      const res = await fetch(url, { method: "GET", headers: { "Content-Type": "application/json" } });
      const json: FulfillmentResponse = await res.json();

      if (!res.ok || !json.success || !json.data) {
        const code = json.error?.code;
        if (code === "ORDER_NOT_FOUND" || res.status === 404) {
          setState("ORDER_NOT_FOUND");
          setError(json.error?.message || "Order not found.");
        } else if (code === "INVALID_ORDER_ID") {
          setState("ORDER_NOT_FOUND");
          setError("Invalid order identifier.");
        } else {
          setState("BACKEND_UNAVAILABLE");
          setError(json.error?.message || "Unable to verify purchase.");
        }
        return;
      }

      const orderStatus = json.data.order.status;
      const fulfillmentState = json.data.fulfillment.state;

      if (orderStatus === "PAYMENT_PROCESSING" || orderStatus === "PENDING_PAYMENT" || orderStatus === "DRAFT") {
        setData(json.data);
        setState("PAYMENT_PROCESSING");
        return;
      }
      if (orderStatus === "PAYMENT_FAILED" || orderStatus === "CANCELLED") {
        setData(json.data);
        setState("PAYMENT_FAILED");
        return;
      }
      if (orderStatus === "REFUNDED") {
        setData(json.data);
        setState("PAYMENT_FAILED");
        return;
      }
      if (orderStatus === "PAID") {
        setData(json.data);
        if (fulfillmentState === "PARTIALLY_AVAILABLE") {
          setState("PAID_PARTIAL");
        } else {
          setState("PAID_READY");
        }
        return;
      }
      setData(json.data);
      setState("PAID_READY");
    } catch {
      if (!poll) {
        setState("BACKEND_UNAVAILABLE");
        setError("Payment verification service temporarily unavailable. Please try again.");
      }
    }
  }, [orderId]);

  useEffect(() => {
    fetchFulfillment();
  }, [fetchFulfillment]);

  // Polling for PAYMENT_PROCESSING
  useEffect(() => {
    if (state !== "PAYMENT_PROCESSING") return;
    let attempts = 0;
    const maxAttempts = 10;
    const interval = setInterval(async () => {
      attempts += 1;
      if (attempts > maxAttempts) {
        clearInterval(interval);
        return;
      }
      await fetchFulfillment(true);
    }, 3000);
    return () => clearInterval(interval);
  }, [state, fetchFulfillment]);

  // Refresh global auth when payment becomes PAID, then auto-redirect
  useEffect(() => {
    if (state === "PAID_READY" || state === "PAID_PARTIAL") {
      refreshCustomer();
    }
  }, [state, refreshCustomer]);

  // Auto-redirect to portal after payment verified (secure session already set via verify cookie)
  useEffect(() => {
    if (state === "PAID_READY" || state === "PAID_PARTIAL") {
      const t = setTimeout(() => {
        window.location.href = "/my-products";
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [state]);

  const handleDownload = async (ent: Entitlement | Deliverable) => {
    const token = (ent as Entitlement).download_token || (ent as Deliverable).download_token;
    const urlPath = (ent as Entitlement).download_url || (ent as Deliverable).download_url;
    if (!token || !urlPath) {
      setDownloadError("Download link not available. Please refresh the page.");
      return;
    }
    setDownloading(token);
    setDownloadError(null);
    try {
      // Use direct navigation to the PHP streaming endpoint (with API base)
      // urlPath is like /downloads/file.php?token=... -> getApiUrl correctly prefixes BASE_URL (/api)
      const fullUrl = urlPath ? getApiUrl(urlPath) : getApiUrl(`${API_CONFIG.ENDPOINTS.DOWNLOAD_FILE}?token=${encodeURIComponent(token)}`);
      // Create hidden anchor to trigger download without exposing token in JS logs longer than needed
      const a = document.createElement("a");
      a.href = fullUrl;
      a.download = "";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      // Give browser time to start download, then clear state
      setTimeout(() => setDownloading(null), 2000);
    } catch {
      setDownloading(null);
      setDownloadError("Download could not be started. Please try again.");
    }
  };

  // Immediate mock detection render (before VERIFYING spinner)
  if (orderId && (orderId.startsWith("mock_") || orderId.startsWith("test_") || orderId.startsWith("dummy_") || orderId.startsWith("mock_order_"))) {
    return (
      <OrderNotFound
        title="INVALID PURCHASE REFERENCE"
        message="This link contains a test/mock order identifier (mock_order_...). Real purchases use a secure order ID from our server. Please complete checkout again or contact support — do not use mock links."
      />
    );
  }
  // No order param
  if (!orderId) {
    return (
      <OrderNotFound
        title="ORDER NOT FOUND"
        message="No order identifier was provided. Please check your purchase confirmation email or contact support."
      />
    );
  }

  if (state === "VERIFYING") {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4 py-16">
        <div className="flex flex-col items-center gap-6 max-w-md w-full">
          <div className="relative">
            <div className="h-16 w-16 rounded-full border-2 border-cyan-500/20" />
            <div className="absolute inset-0 h-16 w-16 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
            <Loader2 className="absolute inset-0 m-auto h-6 w-6 text-cyan-400 animate-pulse" />
          </div>
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-cyan-400">VERIFYING YOUR PURCHASE...</p>
            <p className="mt-2 text-sm text-slate-400">Confirming payment with our secure server. This may take a few seconds.</p>
          </div>
        </div>
      </div>
    );
  }

  if (state === "PAYMENT_PROCESSING") {
    return (
      <div className="min-h-screen bg-slate-950">
        <div className="section-shell py-16 flex flex-col items-center">
          <div className="w-full max-w-2xl rounded-2xl border border-amber-500/20 bg-amber-950/20 p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 border border-amber-500/20">
              <Clock className="h-7 w-7 text-amber-400" />
            </div>
            <h1 className="mt-5 font-display text-2xl font-bold text-white">Confirming Your Payment...</h1>
            <p className="mt-3 text-sm leading-6 text-amber-100/80">
              Your payment is being verified. This usually takes a few seconds. Please do not close this window.
            </p>
            <p className="mt-2 text-xs text-slate-400">Order: {data?.order.order_number}</p>
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-amber-300">
              <Loader2 className="h-4 w-4 animate-spin" /> Checking status...
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => fetchFulfillment()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-900 hover:bg-slate-100"
              >
                <RefreshCw className="h-4 w-4" /> Refresh Status
              </button>
              <Link href="/contact-us" className="inline-flex items-center justify-center rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/5">
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (state === "ORDER_NOT_FOUND") {
    return <OrderNotFound title="ORDER NOT FOUND" message={error || "We could not find this order. Please check the link or contact support."} />;
  }

  if (state === "BACKEND_UNAVAILABLE") {
    return (
      <div className="min-h-screen bg-slate-950 py-16 px-4">
        <div className="mx-auto max-w-2xl rounded-2xl border border-red-500/20 bg-red-950/20 p-8 text-center">
          <XCircle className="mx-auto h-10 w-10 text-red-400" />
          <h1 className="mt-4 font-display text-2xl font-bold text-white">Service Temporarily Unavailable</h1>
          <p className="mt-3 text-sm text-slate-300">{error}</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => { setState("VERIFYING"); fetchFulfillment(); }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-900">
              <RefreshCw className="h-4 w-4" /> Try Again
            </button>
            <Link href="/contact-us" className="inline-flex items-center justify-center rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-white">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (state === "PAYMENT_FAILED") {
    const isRefunded = data?.order.status === "REFUNDED";
    return (
      <div className="min-h-screen bg-slate-950 py-16 px-4">
        <div className="mx-auto max-w-2xl rounded-2xl border border-red-500/20 bg-slate-900 p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 border border-red-500/20">
            <XCircle className="h-7 w-7 text-red-400" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold text-white">{isRefunded ? "Download Access Disabled" : "Payment Not Completed"}</h1>
          <p className="mt-3 text-sm text-slate-400">
            {isRefunded
              ? "This order has been refunded. Download access is disabled by default. Please contact support if you believe this is an error."
              : "Your payment was not completed or was declined. No charges have been applied for this order."}
          </p>
          {data && (
            <div className="mt-6 rounded-xl bg-white/5 border border-white/10 p-4 text-left">
              <p className="text-xs font-bold tracking-widest text-slate-400">ORDER</p>
              <p className="mt-1 font-mono text-sm text-white">{data.order.order_number}</p>
              <p className="mt-1 text-xs text-slate-500">Status: {data.order.status}</p>
            </div>
          )}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/pricing" className="inline-flex items-center justify-center rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-cyan-500">
              Return to Products
            </Link>
            <Link href="/contact-us" className="inline-flex items-center justify-center rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-white">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // PAID_READY or PAID_PARTIAL
  const order = data!.order;
  const entitlements = data!.entitlements;
  const deliverables = data!.deliverables;
  const isPartial = state === "PAID_PARTIAL";
  const hasDeliverables = deliverables.length > 0;
  const productSlug = order.product.slug;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-950/20 via-transparent to-transparent" />
        <div className="section-shell relative py-12 md:py-16">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <CheckCircle2 className="h-8 w-8 text-emerald-400" />
            </div>
            <p className="mt-5 text-xs font-bold tracking-[0.18em] text-emerald-400">PURCHASE CONFIRMED</p>
            <h1 className="mt-3 font-display text-3xl md:text-4xl font-bold text-white text-balance">
              {isPartial ? "Your Purchase Is Confirmed." : "Your AIITZone Solution Is Ready."}
            </h1>
            <p className="mt-3 text-sm md:text-base leading-7 text-slate-300 max-w-2xl mx-auto">
              Your payment has been verified successfully. Access the products included in your package below.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 font-semibold text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" /> Payment Verified
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-semibold text-slate-300">
                <Package className="h-3.5 w-3.5" /> Secure Delivery
              </span>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/my-products" className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 text-sm font-bold text-white hover:bg-cyan-500 min-h-[44px]">
                GO TO MY PRODUCTS <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="inline-flex items-center justify-center text-xs text-slate-400">Redirecting to your portal in 1.5s…</span>
            </div>
            <p className="mt-3 text-xs text-slate-500">You are now securely signed in. Access your purchased products in the portal.</p>
          </div>
        </div>
      </section>

      <div className="section-shell py-10 md:py-12">
        <div className="mx-auto max-w-5xl grid gap-8">

          {/* Order Confirmation Card */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-cyan-400">ORDER CONFIRMATION</p>
                <h2 className="mt-2 font-display text-xl font-bold text-white">{order.order_number}</h2>
                <p className="mt-1 text-sm text-slate-400">{order.product.name}</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
                <div>
                  <p className="text-xs font-semibold tracking-widest text-slate-500">STATUS</p>
                  <p className="mt-1 inline-flex rounded-full bg-emerald-500/15 border border-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300">PAID</p>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-widest text-slate-500">AMOUNT</p>
                  <p className="mt-1 font-bold text-white">{formatAmount(order.amount_paise)}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-widest text-slate-500">PACKAGE</p>
                  <p className="mt-1 font-semibold text-white text-xs leading-4">{order.product.name}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-widest text-slate-500">DATE</p>
                  <p className="mt-1 text-slate-300">{formatDate(order.created_at)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* YOUR PURCHASE */}
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20 shrink-0">
                <Sparkles className="h-5 w-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Your Purchase</h3>
                <p className="mt-1 text-sm leading-6 text-slate-400">
                  Package includes the following products. Downloads are secured to your verified order and protected by temporary access tokens.
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-3">
              {productSlug === "hrms-digital-gatepass" && (
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-slate-300">✓ HRMS — Employees • Attendance • Leave • Tasks</span>
                  <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-slate-300">✓ Digital Gate Pass — Visitor & Gate Operations</span>
                </div>
              )}
              {(productSlug === "complete-digital-package" || productSlug === "complete-digital-business-package" || productSlug === "complete-digital") && (
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-slate-300">✓ HRMS</span>
                  <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-slate-300">✓ Digital Gate Pass</span>
                  <span className="rounded-full bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 text-amber-300">◐ Custom Website — In Preparation (if not ready)</span>
                  <span className="rounded-full bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 text-amber-300">◐ Custom Application — In Preparation (if not ready)</span>
                </div>
              )}
              {productSlug === "hrms-package" && (
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-slate-300">✓ HRMS — Workforce Management Platform</span>
                </div>
              )}
            </div>
          </div>

          {/* YOUR DOWNLOADS */}
          <div>
            <div className="flex items-center gap-3">
              <h3 className="font-display text-xl font-bold text-white">Your Downloads</h3>
              <span className="rounded-full bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 text-xs font-bold text-cyan-300">{entitlements.length} product{entitlements.length !== 1 ? "s" : ""}</span>
            </div>
            <p className="mt-2 text-sm text-slate-400">Securely access the products included with your purchase. Links expire after 30 minutes for security.</p>

            {downloadError && (
              <div className="mt-4 rounded-xl border border-red-500/20 bg-red-950/30 p-4 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-red-200">Download could not be started.</p>
                  <p className="mt-1 text-xs text-red-300/80">{downloadError}</p>
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => setDownloadError(null)} className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-slate-900">Retry Download</button>
                    <Link href="/contact-us" className="rounded-lg border border-red-500/20 px-3 py-1.5 text-xs font-semibold text-red-300">Contact Support</Link>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {entitlements.map((ent) => {
                const isAvailable = ent.status === "AVAILABLE";
                const isDownloading = downloading === ent.download_token;
                return (
                  <div key={ent.key} className={`rounded-2xl border p-6 flex flex-col ${isAvailable ? "border-white/10 bg-white/[0.04] hover:border-cyan-500/20" : "border-amber-500/15 bg-amber-950/10"} transition`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl border shrink-0 ${ent.key === "HRMS_PACKAGE" ? "bg-cyan-500/10 border-cyan-500/20" : "bg-violet-500/10 border-violet-500/20"}`}>
                        {ent.key === "HRMS_PACKAGE" ? <Users className={`h-5 w-5 ${isAvailable ? "text-cyan-400" : "text-cyan-300/60"}`} /> : <Building2 className={`h-5 w-5 ${isAvailable ? "text-violet-400" : "text-violet-300/60"}`} />}
                      </div>
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold border ${isAvailable ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" : "bg-amber-500/10 border-amber-500/20 text-amber-300"}`}>
                        {isAvailable ? "AVAILABLE" : ent.status}
                      </span>
                    </div>
                    <h4 className="mt-4 font-display text-lg font-bold text-white">{ent.name}</h4>
                    <p className="mt-1 text-xs font-semibold tracking-widest text-slate-500">{ent.key === "HRMS_PACKAGE" ? "Workforce Management Platform" : "Gate Operations Platform"}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-400">{ent.description || (ent.key === "HRMS_PACKAGE" ? "Employees, attendance, leave, tasks, reports & workforce operations." : "Visitor registration, approval flow, digital entry/exit, gate operations.")}</p>
                    {ent.version && <p className="mt-2 text-xs text-slate-500">Version {ent.version} • Secure ZIP delivery</p>}
                    <div className="mt-5">
                      {isAvailable ? (
                        <button
                          onClick={() => handleDownload(ent)}
                          disabled={isDownloading}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-bold text-white hover:bg-cyan-500 disabled:opacity-60 min-h-[44px]"
                        >
                          {isDownloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                          {isDownloading ? "Starting..." : `DOWNLOAD ${ent.name.toUpperCase()} →`}
                        </button>
                      ) : (
                        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-xs leading-5 text-amber-200">
                          This product is not yet available for download. Please contact support.
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Deliverables for complete package */}
            {hasDeliverables && (
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {deliverables.map((del) => {
                  const isReady = del.status === "READY";
                  const isDownloading = downloading === del.download_token;
                  const isInProgress = del.status === "REQUIREMENT_REVIEW" || del.status === "IN_PROGRESS";
                  return (
                    <div key={del.id} className={`rounded-2xl border p-6 flex flex-col ${isReady ? "border-emerald-500/20 bg-emerald-500/5" : "border-amber-500/15 bg-amber-950/10"}`}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/20 shrink-0">
                          <FileText className={`h-5 w-5 ${isReady ? "text-emerald-400" : "text-amber-400"}`} />
                        </div>
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold border ${isReady ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" : "bg-amber-500/10 border-amber-500/20 text-amber-300"}`}>
                          {isInProgress ? "IN PREPARATION" : del.status}
                        </span>
                      </div>
                      <h4 className="mt-4 font-display text-lg font-bold text-white">{del.name}</h4>
                      <p className="mt-1 text-xs font-semibold tracking-widest text-slate-500">
                        {del.type === "CUSTOM_WEBSITE" ? "Custom Website / Web App Deliverable" : "Custom Application Deliverable"}
                      </p>
                      {isInProgress ? (
                        <>
                          <p className="mt-3 text-sm leading-6 text-amber-100/70">
                            Preparation in Progress — Our team will complete the requirement and configuration process before the final deliverable is made available.
                          </p>
                          <div className="mt-5">
                            <Link href="/contact-us" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-500/20 bg-amber-500/10 px-5 py-3 text-sm font-bold text-amber-200 hover:bg-amber-500/15 min-h-[44px]">
                              CONTACT PROJECT TEAM <ArrowRight className="h-4 w-4" />
                            </Link>
                          </div>
                        </>
                      ) : isReady ? (
                        <>
                          <p className="mt-3 text-sm leading-6 text-slate-400">Your custom deliverable is ready for secure download.</p>
                          <div className="mt-5">
                            <button
                              onClick={() => handleDownload(del)}
                              disabled={isDownloading}
                              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-500 disabled:opacity-60 min-h-[44px]"
                            >
                              {isDownloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                              {isDownloading ? "Starting..." : `DOWNLOAD ${del.name.toUpperCase()} →`}
                            </button>
                          </div>
                        </>
                      ) : (
                        <p className="mt-3 text-sm leading-6 text-slate-400">Status: {del.status}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* WHAT HAPPENS NEXT */}
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 md:p-8">
            <h3 className="font-display text-lg font-bold text-white">What Happens Next?</h3>
            <div className="mt-6 grid gap-6 md:grid-cols-4">
              {[
                { step: "01", title: "Configuration Review", desc: "We review your business requirements and tailor modules around your workflows." },
                { step: "02", title: "Setup & Deployment", desc: "Database, environment, domain and hosting configuration for your instance." },
                { step: "03", title: "Onboarding", desc: "Walkthrough for admins and staff — attendance, leave, gate pass flows." },
                { step: "04", title: "Access & Delivery", desc: "Secure package access, documentation and support handover." },
              ].map((item) => (
                <div key={item.step} className="relative">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400">{item.step}</div>
                  <h4 className="mt-3 text-sm font-bold text-white">{item.title}</h4>
                  <p className="mt-1 text-xs leading-5 text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* NEED HELP */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
            <h3 className="font-display text-lg font-bold text-white">Need Help?</h3>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <a href="mailto:future.navjyoti@gmail.com" className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900 p-4 hover:border-cyan-500/20 transition">
                <Mail className="h-5 w-5 text-cyan-400 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-white">Email Support</p>
                  <p className="text-xs text-slate-400">future.navjyoti@gmail.com</p>
                </div>
              </a>
              <a href="tel:+918448555350" className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900 p-4 hover:border-cyan-500/20 transition">
                <Phone className="h-5 w-5 text-cyan-400 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-white">Contact Support</p>
                  <p className="text-xs text-slate-400">+91 84485 55350</p>
                </div>
              </a>
              <Link href="/book-demo" className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900 p-4 hover:border-cyan-500/20 transition">
                <Clock className="h-5 w-5 text-cyan-400 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-white">Book Onboarding</p>
                  <p className="text-xs text-slate-400">Schedule setup session</p>
                </div>
              </Link>
            </div>
            <div className="mt-6 rounded-xl bg-cyan-500/5 border border-cyan-500/10 p-4 flex gap-3">
              <ShieldCheck className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
              <p className="text-xs leading-5 text-slate-300">
                <span className="font-bold text-white">Secure delivery:</span> Downloads are validated against your verified paid order. Do not share your order link or download tokens. Tokens expire after 30 minutes.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 text-xs">
            <Link href="/products" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 font-semibold text-slate-300 hover:bg-white/10">View Products</Link>
            <Link href="/contact-us" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 font-semibold text-slate-300 hover:bg-white/10">Contact Team</Link>
          </div>
        </div>
      </div>

      {/* WhatsApp safe area spacer */}
      <div className="h-6 md:h-0" />
    </div>
  );
}

function OrderNotFound({ title, message }: { title: string; message: string }) {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-slate-900 p-8 text-center">
        <AlertTriangle className="mx-auto h-10 w-10 text-amber-400" />
        <h1 className="mt-4 font-display text-2xl font-bold text-white">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">{message}</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/products" className="inline-flex items-center justify-center rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-cyan-500">
            Return to Products
          </Link>
          <Link href="/contact-us" className="inline-flex items-center justify-center rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/5">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
