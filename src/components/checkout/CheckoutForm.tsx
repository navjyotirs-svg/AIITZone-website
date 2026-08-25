"use client";

import React, { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Script from "next/script";
import { CheckCircle2, Lock, ArrowRight, CreditCard, Building2, Globe, AlertTriangle, Clock, RefreshCw, QrCode } from "lucide-react";
import { BUSINESS_PACKAGES } from "@/data/businessPackages";
import { getCheckoutPackage, getCanonicalSlugForPackage } from "@/lib/checkoutProductResolver";
import { OptimizedLink } from "@/components/OptimizedLink";
import { PurchaseButton } from "@/components/ui/PurchaseButton";
import { getApiUrl, API_CONFIG } from "@/config/api";
import { useCustomerAuth } from "@/context/CustomerAuthContext";

type CheckoutState = 
  | "READY_TO_PAY"
  | "CREATING_ORDER"
  | "OPENING_PAYMENT_GATEWAY"
  | "VERIFYING_PAYMENT"
  | "PAYMENT_SUCCESS"
  | "PAYMENT_FAILED"
  | "PAYMENT_CANCELLED"
  | "PAYMENT_CONFIRMATION_PENDING"
  | "PRODUCT_CONFIGURATION_ERROR"
  | "BACKEND_UNAVAILABLE";

export function CheckoutForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { refreshCustomer } = useCustomerAuth();
  const productId = searchParams.get("product");

  // Central resolver supports legacy alias complete-digital, hrms-gatepass and canonical slugs
  const product = productId ? getCheckoutPackage(productId) : BUSINESS_PACKAGES[0];

  const [paymentMethod, setPaymentMethod] = useState<"india" | "international" | "direct_upi" | null>("india");
  const [purchaseState, setPurchaseState] = useState<CheckoutState>("READY_TO_PAY");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [paymentContext, setPaymentContext] = useState<{ orderPublicId: string; razorpay_order_id?: string; razorpay_payment_id?: string; razorpay_signature?: string } | null>(null);
  const isPaymentHandled = React.useRef(false);

  const isCustomPricing = product?.price.type === "custom" || product?.price.type === "range";

  const handleProceed = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isCustomPricing) {
      router.push(`/request-quote?package=${product?.id}`);
      return;
    }
    // Double-click / idempotency guard §31
    if (purchaseState === "CREATING_ORDER" || purchaseState === "OPENING_PAYMENT_GATEWAY" || purchaseState === "VERIFYING_PAYMENT" || purchaseState === "PAYMENT_CONFIRMATION_PENDING") {
      return;
    }

    setPurchaseState("CREATING_ORDER");
    setErrorMessage(null);

    const formData = new FormData(e.currentTarget);
    const canonicalSlug = product ? getCanonicalSlugForPackage(product) : productId || "";
    const customerData = {
      name: formData.get("name"),
      email: formData.get("email"),
      mobileNumber: formData.get("mobileNumber"),
      organisation: formData.get("organisation"),
      city: formData.get("city"),
      state: formData.get("state"),
      product_slug: canonicalSlug,
      configuration: {} // Future expansion for selected add-ons
    };

    let response: Response;
    try {
      response = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.PAYMENT_CREATE_ORDER), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(customerData),
      });
    } catch {
      setErrorMessage("Unable to connect to the payment server. Please check your network and try again.");
      setPurchaseState("BACKEND_UNAVAILABLE");
      return;
    }

    // Safe JSON parse – distinguish server JSON errors from network failures
    let data: { success?: boolean; data?: { order?: { public_id: string }; order_public_id?: string; razorpay?: Record<string, unknown> }; error?: { code?: string; message?: string } } | null = null;
    let rawText = "";
    try {
      rawText = await response.text();
      data = rawText ? JSON.parse(rawText) : null;
    } catch {
      // Server returned non-JSON (PHP warning/HTML) – not a network failure
      setErrorMessage(`Order creation failed (HTTP ${response.status}). Please try again or contact support.`);
      setPurchaseState("PAYMENT_FAILED");
      return;
    }

    if (!response.ok || !data?.success) {
      const code = data?.error?.code || "";
      const message = data?.error?.message || "";
      // Strict classification per master prompt #18
      const isProductConfigError = code === "INVALID_PRODUCT" || code === "PRODUCT_NOT_FOUND" || code === "PRODUCT_UNAVAILABLE" || code === "PRICE_NOT_RESOLVABLE";
      const isValidationError = code === "VALIDATION_ERROR" || code === "INVALID_JSON";
      const isGatewayError = code === "GATEWAY_ERROR" || code === "PAYMENT_GATEWAY_ERROR" || code === "RAZORPAY_ORDER_CREATION_FAILED" || code === "RAZORPAY_ERROR";
      const isServerError = code === "ORDER_CREATION_FAILED" || code === "DATABASE_ERROR" || code === "DB_CONNECTION_FAILED" || code === "INTERNAL_ERROR";

      if (isProductConfigError) {
        setErrorMessage("This package is temporarily unavailable for checkout.");
        setPurchaseState("PRODUCT_CONFIGURATION_ERROR");
      } else if (isValidationError) {
        setErrorMessage(message || "Please check your details and try again.");
        setPurchaseState("PAYMENT_FAILED");
      } else if (isGatewayError) {
        setErrorMessage("Unable to initialize payment. Please try again.");
        setPurchaseState("PAYMENT_FAILED");
      } else if (isServerError) {
        setErrorMessage("Temporary order creation error. Please try again in a moment.");
        setPurchaseState("PAYMENT_FAILED");
      } else {
        // Generic API error – do NOT label as backend unavailable
        setErrorMessage(message || `Order creation failed (HTTP ${response.status}). Please try again.`);
        setPurchaseState("PAYMENT_FAILED");
      }
      return;
    }

      setPurchaseState("OPENING_PAYMENT_GATEWAY");

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const orderPublicId: string = (data as any)?.data?.order?.public_id || (data as any)?.data?.order_public_id || "";
      // Keep context for safe reconciliation (do not lose on network failure)
      setPaymentContext({ orderPublicId });

      const rzpOptions = {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ...(data as any)?.data?.razorpay,
        ...(paymentMethod === "direct_upi" ? {
          config: {
            display: {
              blocks: {
                upi: {
                  name: "Pay via UPI",
                  instruments: [{ method: "upi" }]
                }
              },
              sequence: ["block.upi"],
              preferences: { show_default_blocks: true }
            }
          }
        } : {}),
        handler: async function (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) {
          isPaymentHandled.current = true;
          setPurchaseState("VERIFYING_PAYMENT");
          // Store distinct IDs §8: local public id vs provider order id
          const local_order_public_id = orderPublicId;
          const ctx = {
            local_order_public_id,
            order_public_id: orderPublicId,
            orderPublicId,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature,
          };
          setPaymentContext({ orderPublicId, razorpay_order_id: response.razorpay_order_id, razorpay_payment_id: response.razorpay_payment_id, razorpay_signature: response.razorpay_signature });
          
          try {
            const verifyRes = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.PAYMENT_VERIFY), {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              credentials: "include",
              body: JSON.stringify(ctx),
            });

            let verifyData: { success?: boolean; data?: { order_public_id: string }; error?: { code?: string; message?: string } } | null = null;
            try { verifyData = await verifyRes.json(); } catch {}

            if (verifyRes.ok && verifyData?.success && verifyData.data) {
              setPurchaseState("PAYMENT_SUCCESS");
              try { await refreshCustomer(); } catch {}
              router.push(`/payment/success?order=${verifyData.data.order_public_id}`);
              return;
            }
            // Distinguish verification failure vs network/server pending
            const code = verifyData?.error?.code || "";
            if (code === "SIGNATURE_INVALID" || code === "PAYMENT_SIGNATURE_INVALID") {
              setErrorMessage("Payment verification failed. Please contact support and do not retry payment until confirmed.");
              setPurchaseState("PAYMENT_FAILED");
              return;
            }
            if (verifyRes.status >= 500 || !verifyRes.ok) {
              // Server or verification pending — do NOT treat as failed, allow reconcile
              setErrorMessage("We received your payment response, but confirmation with our server is still pending. Please do not make another payment. Use Check Payment Status.");
              setPurchaseState("PAYMENT_CONFIRMATION_PENDING");
              return;
            }
            setErrorMessage(verifyData?.error?.message || "Payment verification could not be completed.");
            setPurchaseState("PAYMENT_CONFIRMATION_PENDING");
          } catch {
            // Network failure after Razorpay success — payment may already be captured
            setErrorMessage("We received your payment response, but we could not confirm it with the server yet. Please do not make another payment. Use Check Payment Status.");
            setPurchaseState("PAYMENT_CONFIRMATION_PENDING");
          }
        },
        prefill: {
          name: customerData.name,
          email: customerData.email,
          contact: customerData.mobileNumber,
        },
        theme: {
          color: "#0891b2", // cyan-600
        },
        modal: {
          ondismiss: function () {
            if (!isPaymentHandled.current) {
              setErrorMessage("Payment was cancelled. You have not been charged.");
              setPurchaseState("PAYMENT_CANCELLED");
            }
          }
        }
      };

      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const rzp = new (window as any).Razorpay(rzpOptions);
        if (!rzp) throw new Error("Razorpay not loaded");
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        rzp.on('payment.failed', function (response: any) {
          isPaymentHandled.current = true;
          setErrorMessage(response.error.description || "Payment failed.");
          setPurchaseState("PAYMENT_FAILED");
        });
        rzp.open();
      } catch {
        setErrorMessage("Unable to open payment gateway. Please ensure Razorpay is reachable and try again.");
        setPurchaseState("PAYMENT_FAILED");
      }
  };

  const handleReconcile = async () => {
    if (!paymentContext?.orderPublicId) {
      setErrorMessage("Payment context missing. Please contact support with your order details.");
      return;
    }
    setPurchaseState("VERIFYING_PAYMENT");
    setErrorMessage(null);
    try {
      const res = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.PAYMENT_RECONCILE), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ order_public_id: paymentContext.orderPublicId }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const st = data.data?.status;
        if (st === "PAID") {
          setPurchaseState("PAYMENT_SUCCESS");
          try { await refreshCustomer(); } catch {}
          router.push(`/payment/success?order=${data.data.order_public_id}`);
          return;
        }
        if (st === "PAYMENT_PROCESSING" || st === "PENDING_PAYMENT" || st === "PAYMENT_CONFIRMATION_PENDING") {
          setErrorMessage("We are still confirming your payment. Please do not make another payment. Try Check Payment Status again in a few seconds or contact support.");
          setPurchaseState("PAYMENT_CONFIRMATION_PENDING");
          return;
        }
        if (st === "PAYMENT_FAILED" || st === "CANCELLED" || st === "REFUNDED") {
          setErrorMessage(data.data?.message || "Payment could not be confirmed. Please contact support.");
          setPurchaseState("PAYMENT_FAILED");
          return;
        }
      }
      setErrorMessage(data.error?.message || "We are still confirming your payment. Please do not make another payment.");
      setPurchaseState("PAYMENT_CONFIRMATION_PENDING");
    } catch {
      setErrorMessage("We received your payment response, but confirmation is still pending. Please do not make another payment. Try again.");
      setPurchaseState("PAYMENT_CONFIRMATION_PENDING");
    }
  };

  const getPriceDisplay = () => {
    if (!product) return null;
    if (product.price.type === "fixed") {
      return product.price.amount || product.price.label;
    }
    if (product.price.type === "range") {
      return `${product.price.min} – ${product.price.max}`;
    }
    return product.price.label;
  };

  const starterMeta = (() => {
    if (!product) return null;
    if (product.id === "seo-optimization-starter" || product.slug === "seo-optimization-starter") return { billing: "1 Month", price: "₹4,999", note: "SEO Optimization Starter — 1 Month. Starter scope: technical audit, core pages, keyword set, local optimization & monthly report. No #1 guarantee.", isMonthly: true, adSpendNote: false };
    if (product.id === "digital-marketing-starter" || product.slug === "digital-marketing-starter") return { billing: "1 Month", price: "₹6,999", note: "Digital Marketing Starter — 1 Month. Ad/media spend is separate and not included in this service fee.", isMonthly: true, adSpendNote: true };
    if (product.id === "branding-digital-presence-starter" || product.slug === "branding-digital-presence-starter") return { billing: "One-Time", price: "₹8,999", note: "Branding & Online Presence Starter — One-time project. Starter kit & guidelines included.", isMonthly: false, adSpendNote: false };
    return null;
  })();

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] items-start">
        {/* Left Column: Checkout Experience */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <Lock className="w-4 h-4" />
              <span className="text-sm font-bold uppercase tracking-widest">Secure Checkout</span>
            </div>
            <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white sm:text-4xl">
              Complete Your Purchase
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Review your selected solution and choose your preferred payment method.
            </p>
          </div>

          <form onSubmit={handleProceed} className="flex flex-col gap-8">
            {/* Customer Details Form */}
            <section className="bg-white dark:bg-[#061f36] p-6 sm:p-8 rounded-[22px] border border-slate-200/80 dark:border-cyan-500/25 shadow-sm">
              <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-6">Customer Details</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Full Name *</label>
                  <input required name="name" type="text" className="w-full rounded-xl border border-slate-300 dark:border-cyan-500/30 bg-slate-50 dark:bg-[#041a30] px-4 py-2.5 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 dark:text-white transition-all" placeholder="Enter your full name" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email Address *</label>
                  <input required name="email" type="email" className="w-full rounded-xl border border-slate-300 dark:border-cyan-500/30 bg-slate-50 dark:bg-[#041a30] px-4 py-2.5 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 dark:text-white transition-all" placeholder="you@company.com" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Mobile Number *</label>
                  <input required name="mobileNumber" type="tel" className="w-full rounded-xl border border-slate-300 dark:border-cyan-500/30 bg-slate-50 dark:bg-[#041a30] px-4 py-2.5 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 dark:text-white transition-all" placeholder="+91 98765 43210" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Organisation / Company</label>
                  <input name="organisation" type="text" className="w-full rounded-xl border border-slate-300 dark:border-cyan-500/30 bg-slate-50 dark:bg-[#041a30] px-4 py-2.5 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 dark:text-white transition-all" placeholder="Company Name" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">City</label>
                  <input name="city" type="text" className="w-full rounded-xl border border-slate-300 dark:border-cyan-500/30 bg-slate-50 dark:bg-[#041a30] px-4 py-2.5 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 dark:text-white transition-all" placeholder="City" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">State</label>
                  <input name="state" type="text" className="w-full rounded-xl border border-slate-300 dark:border-cyan-500/30 bg-slate-50 dark:bg-[#041a30] px-4 py-2.5 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 dark:text-white transition-all" placeholder="State" />
                </div>
              </div>
            </section>

            {/* Payment Method Selector */}
            <section className="bg-white dark:bg-[#061f36] p-6 sm:p-8 rounded-[22px] border border-slate-200/80 dark:border-cyan-500/25 shadow-sm">
              <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-6">Choose Payment Method</h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* India Payment */}
                <label className={`relative flex cursor-pointer rounded-xl border p-5 transition-all focus-within:ring-2 focus-within:ring-cyan-500 ${paymentMethod === "india"
                    ? "border-cyan-500 bg-cyan-50/50 dark:border-cyan-400 dark:bg-cyan-900/20 shadow-sm"
                    : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                  }`}>
                  <input
                    type="radio"
                    name="payment_region"
                    value="india"
                    checked={paymentMethod === "india"}
                    onChange={() => setPaymentMethod("india")}
                    className="sr-only"
                  />
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                        INDIA PAYMENT
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                        Active
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Pay securely in INR using supported Indian payment methods (UPI, Cards, Net Banking).
                    </p>
                  </div>
                </label>

                {/* Direct UPI Payment */}
                <label className={`relative flex cursor-pointer rounded-xl border p-5 transition-all focus-within:ring-2 focus-within:ring-cyan-500 ${paymentMethod === "direct_upi"
                    ? "border-cyan-500 bg-cyan-50/50 dark:border-cyan-400 dark:bg-cyan-900/20 shadow-sm"
                    : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                  }`}>
                  <input
                    type="radio"
                    name="payment_region"
                    value="direct_upi"
                    checked={paymentMethod === "direct_upi"}
                    onChange={() => setPaymentMethod("direct_upi")}
                    className="sr-only"
                  />
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <QrCode className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                        UPI & QR CODE
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                        Zero Fee
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Scan QR code or use our official UPI ID to pay directly from your app.
                    </p>
                  </div>
                </label>

                {/* International Payment */}
                <label className={`relative flex cursor-not-allowed rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-5 opacity-70`}>
                  <input
                    type="radio"
                    name="payment_region"
                    value="international"
                    disabled
                    className="sr-only"
                  />
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-500 dark:text-slate-400 flex items-center gap-2">
                        <Globe className="w-4 h-4" />
                        INTERNATIONAL
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-300 dark:border-slate-700">
                        Coming Soon
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-500">
                      International payment support will be available soon via global gateways.
                    </p>
                  </div>
                </label>
              </div>

              {/* Active Payment Preview */}
              {paymentMethod === "india" && (
                <div className="mt-6 p-5 rounded-xl border border-cyan-100 bg-cyan-50/30 dark:border-cyan-500/20 dark:bg-cyan-900/10">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-cyan-600" />
                    Payment Method — India
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">UPI</span>
                    <span className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">Debit / Credit Card</span>
                    <span className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">Net Banking</span>
                  </div>
                </div>
              )}

              {paymentMethod === "direct_upi" && (
                <div className="mt-6 p-6 rounded-xl border border-cyan-200 bg-white dark:border-cyan-500/30 dark:bg-[#041a30] flex flex-col items-center text-center">
                  <p className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-cyan-600" />
                    Fast & Zero Fee UPI Payment
                  </p>
                  <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-200 mb-4 inline-block opacity-80 pointer-events-none">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/qr-demo.jpg" alt="UPI QR Code" className="w-32 h-32 object-contain filter grayscale blur-[1px]" />
                  </div>
                  <div className="flex flex-col gap-1 items-center">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Supported Apps</p>
                    <p className="font-semibold text-slate-700 dark:text-slate-300">
                      GPay, PhonePe, Paytm, BHIM & more
                    </p>
                    <p className="font-mono text-sm font-bold text-slate-900 dark:text-white mt-1 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
                      pay@ngspl
                    </p>
                  </div>
                  <p className="mt-4 text-xs text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-900/20 px-4 py-2 rounded-lg inline-block text-left">
                    Click <strong>Buy Now</strong> below to generate your secure, transaction-specific QR code securely via Razorpay.
                  </p>
                </div>
              )}
            </section>

            {/* Action / State */}
            <div className="flex flex-col gap-4">
              
              {purchaseState === "BACKEND_UNAVAILABLE" && (
                <div className="p-5 rounded-xl border border-red-200 bg-red-50 dark:border-red-500/30 dark:bg-red-900/20" role="alert">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
                    <div>
                      <h3 className="text-sm font-bold text-red-900 dark:text-red-200">PAYMENT SERVICE TEMPORARILY UNAVAILABLE</h3>
                      <p className="mt-1 text-sm text-red-800 dark:text-red-300/80">
                        {errorMessage || "Unable to connect to the backend secure servers. Please try again later or request pricing."}
                      </p>
                      <p className="mt-2 text-xs text-red-700/80">This occurred <strong>before</strong> payment. You may safely retry.</p>
                    </div>
                  </div>
                </div>
              )}

              {purchaseState === "PAYMENT_CONFIRMATION_PENDING" && (
                <div className="p-5 rounded-xl border border-cyan-200 bg-cyan-50 dark:border-cyan-500/30 dark:bg-cyan-900/20" role="alert">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-cyan-600 dark:text-cyan-400 mt-0.5 shrink-0" />
                    <div>
                      <h3 className="text-sm font-bold text-cyan-900 dark:text-cyan-200">PAYMENT CONFIRMATION PENDING</h3>
                      <p className="mt-1 text-sm text-cyan-800 dark:text-cyan-300/80">
                        {errorMessage || "We received your payment response, but confirmation with our server is still pending. Please do not make another payment. Use Check Payment Status."}
                      </p>
                      <p className="mt-2 text-xs text-cyan-700/80">Order: <span className="font-mono font-bold">{paymentContext?.orderPublicId?.slice(0,8) || "—"}</span> • This is safe — no second charge will be created.</p>
                    </div>
                  </div>
                </div>
              )}
              
              {purchaseState === "PRODUCT_CONFIGURATION_ERROR" && (
                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/40" role="alert">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-slate-600 dark:text-slate-400 mt-0.5 shrink-0" />
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">PRODUCT CONFIGURATION ERROR</h3>
                      <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                        {errorMessage || "This package is temporarily unavailable for checkout."}
                      </p>
                      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">No payment was attempted. Please retry or contact support.</p>
                    </div>
                  </div>
                </div>
              )}

              {purchaseState === "PAYMENT_FAILED" || purchaseState === "PAYMENT_CANCELLED" ? (
                <div className="p-5 rounded-xl border border-amber-200 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-900/20" role="alert">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                    <div>
                      <h3 className="text-sm font-bold text-amber-900 dark:text-amber-200">PAYMENT FAILED OR CANCELLED</h3>
                      <p className="mt-1 text-sm text-amber-800 dark:text-amber-300/80">
                        {errorMessage || "Your payment could not be completed. Please try again."}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              {isCustomPricing ? (
                <PurchaseButton
                  href={`/request-quote?package=${product?.id}`}
                  label="REQUEST CUSTOM PRICING"
                  className="w-full py-4 text-base"
                />
              ) : (
                <>
                  {purchaseState === "PRODUCT_CONFIGURATION_ERROR" && (
                    <div className="grid gap-3">
                      <button
                        type="button"
                        onClick={() => { setPurchaseState("READY_TO_PAY"); setErrorMessage(null); }}
                        className="w-full py-4 text-base rounded-xl bg-slate-900 px-5 font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 flex items-center justify-center gap-2 min-h-[44px]"
                      >
                        <RefreshCw className="w-4 h-4" /> RETRY
                      </button>
                      <div className="grid grid-cols-2 gap-3">
                        <a href={`/request-quote?package=${product?.id}`} className="w-full py-3 text-sm rounded-xl border border-slate-200 dark:border-slate-700 px-5 font-semibold text-center text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                          Request Pricing
                        </a>
                        <a href="/contact-us" className="w-full py-3 text-sm rounded-xl border border-slate-200 dark:border-slate-700 px-5 font-semibold text-center text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                          Contact Support
                        </a>
                      </div>
                    </div>
                  )}
                  {purchaseState === "PAYMENT_CONFIRMATION_PENDING" && (
                    <div className="grid gap-3">
                      <button
                        type="button"
                        onClick={handleReconcile}
                        className="w-full py-4 text-base rounded-xl bg-cyan-600 px-5 font-bold text-white hover:bg-cyan-500 flex items-center justify-center gap-2 min-h-[44px]"
                      >
                        <RefreshCw className="w-4 h-4" /> CHECK PAYMENT STATUS
                      </button>
                      <a href="/contact-us" className="w-full py-3 text-sm rounded-xl border border-slate-200 dark:border-slate-700 px-5 font-semibold text-center text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                        CONTACT SUPPORT
                      </a>
                      <p className="text-center text-xs text-slate-500">No second payment will be created. We are reconciling your existing payment.</p>
                    </div>
                  )}
                  {(purchaseState === "READY_TO_PAY" || purchaseState === "PAYMENT_FAILED" || purchaseState === "PAYMENT_CANCELLED" || purchaseState === "BACKEND_UNAVAILABLE") && (
                    <PurchaseButton
                      href="#"
                      type="submit"
                      label={purchaseState === "READY_TO_PAY" ? `BUY NOW — ${product?.price.type === "fixed" ? product.price.amount : ""}` : "RETRY SECURE PAYMENT"}
                      className="w-full py-4 text-base"
                    />
                  )}
                  
                  {purchaseState === "CREATING_ORDER" && (
                    <div className="w-full py-5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-bold flex flex-col items-center justify-center gap-2 border border-slate-200 dark:border-slate-700 shadow-sm">
                      <div className="flex items-center gap-3">
                        <span className="w-5 h-5 border-2 border-slate-400 dark:border-slate-500 border-t-transparent rounded-full animate-spin"></span>
                        <span className="text-base tracking-wide">CREATING SECURE ORDER...</span>
                      </div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 animate-pulse mt-1">
                        Preparing your secure checkout session.
                      </p>
                    </div>
                  )}

                  {purchaseState === "OPENING_PAYMENT_GATEWAY" && (
                    <div className="w-full py-5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-bold flex flex-col items-center justify-center gap-2 border border-slate-200 dark:border-slate-700 shadow-sm">
                      <div className="flex items-center gap-3">
                        <span className="w-5 h-5 border-2 border-slate-400 dark:border-slate-500 border-t-transparent rounded-full animate-spin"></span>
                        <span className="text-base tracking-wide">OPENING PAYMENT...</span>
                      </div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 animate-pulse mt-1">
                        Connecting to secure payment gateway.
                      </p>
                    </div>
                  )}
                  
                  {purchaseState === "VERIFYING_PAYMENT" && (
                    <div className="w-full py-5 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-bold flex flex-col items-center justify-center gap-2 border border-emerald-200 dark:border-emerald-800 shadow-sm">
                      <div className="flex items-center gap-3">
                        <span className="w-5 h-5 border-2 border-emerald-500 dark:border-emerald-400 border-t-transparent rounded-full animate-spin"></span>
                        <span className="text-base tracking-wide">VERIFYING PAYMENT...</span>
                      </div>
                      <p className="text-xs font-medium text-emerald-600/80 dark:text-emerald-400/80 animate-pulse mt-1">
                        Please wait. Do not refresh or close this window.
                      </p>
                    </div>
                  )}

                  {purchaseState === "PAYMENT_SUCCESS" && (
                    <div className="w-full py-4 text-base rounded-xl bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 font-bold flex items-center justify-center gap-3 border border-emerald-200 dark:border-emerald-800">
                      <CheckCircle2 className="w-5 h-5" />
                      PAYMENT SUCCESSFUL! Redirecting...
                    </div>
                  )}
                </>
              )}
            </div>
          </form>
        </div>

        {/* Right Column: Order Summary (Wrapped in a single sticky container to prevent overlap) */}
        <div className="sticky top-24 flex flex-col gap-6">
          <div className="bg-white dark:bg-[#061f36] p-6 sm:p-8 rounded-[22px] border border-slate-200/80 dark:border-cyan-500/25 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-white mb-6">Order Summary</h2>

            {product ? (
              <>
                <div className="pb-5 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-1">{product.badge}</p>
                  <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">{product.title}</h3>
                </div>

                <div className="py-5 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-500 mb-3">Included features:</p>
                  <ul className="grid gap-2">
                    {product.coreFeatures.map(feat => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5">
                  <div className="flex items-end justify-between">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">Pricing</span>
                    <div className="text-right">
                      <p className="text-xl font-display font-bold text-slate-900 dark:text-white">{getPriceDisplay()}</p>
                      {starterMeta && <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Billing: {starterMeta.billing}</p>}
                    </div>
                  </div>
                  {starterMeta ? (
                    <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-white/10 dark:bg-white/[0.04]">
                      <p className="text-xs font-semibold leading-relaxed text-slate-700 dark:text-slate-300">{starterMeta.note}</p>
                      {starterMeta.adSpendNote && (
                        <p className="mt-2 inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300">
                          Advertising spend is separate and is not included in this service fee.
                        </p>
                      )}
                      <p className="mt-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">Results depend on industry, competition, budget, website, offer, creative and execution. No guaranteed 2X revenue, 5X visibility or #1 ranking.</p>
                    </div>
                  ) : product.price.type !== "fixed" ? (
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 text-right">
                      Configuration may affect final pricing.
                    </p>
                  ) : null}
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-500">No product selected.</p>
            )}
          </div>

          {/* Delivery Timeline info inside sticky container */}
          <div className="bg-slate-50 dark:bg-[#041a30] p-6 rounded-[22px] border border-slate-200/80 dark:border-cyan-500/10">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white mb-4 text-center">What Happens After Purchase?</h4>
            <ol className="relative border-l border-slate-200 dark:border-slate-800 ml-3">
              <li className="mb-4 ml-4">
                <div className="absolute w-2 h-2 bg-cyan-500 rounded-full mt-1.5 -left-[4px]"></div>
                <h5 className="text-xs font-bold text-slate-900 dark:text-white">01. Payment Confirmation</h5>
              </li>
              <li className="mb-4 ml-4">
                <div className="absolute w-2 h-2 bg-cyan-500 rounded-full mt-1.5 -left-[4px]"></div>
                <h5 className="text-xs font-bold text-slate-900 dark:text-white">02. Requirement / Configuration Review</h5>
              </li>
              <li className="mb-4 ml-4">
                <div className="absolute w-2 h-2 bg-cyan-500 rounded-full mt-1.5 -left-[4px]"></div>
                <h5 className="text-xs font-bold text-slate-900 dark:text-white">03. Setup & Onboarding</h5>
              </li>
              <li className="ml-4">
                <div className="absolute w-2 h-2 bg-cyan-500 rounded-full mt-1.5 -left-[4px]"></div>
                <h5 className="text-xs font-bold text-slate-900 dark:text-white">04. Access / Delivery</h5>
              </li>
            </ol>
          </div>
          
          {/* Fallbacks */}
          <div className="flex flex-col gap-3">
            <div className="bg-white dark:bg-[#061f36] p-5 rounded-[22px] border border-slate-200/80 dark:border-cyan-500/25 flex flex-col items-center text-center gap-3">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Need a different configuration?</p>
              <OptimizedLink href={`/request-quote?package=${product?.id}`} className="text-sm font-bold text-cyan-600 hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300 flex items-center gap-1">
                Request Custom Pricing <ArrowRight className="w-4 h-4" />
              </OptimizedLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
