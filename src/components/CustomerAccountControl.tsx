"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { User, ChevronDown, Package, ShoppingBag, UserCircle, HelpCircle, LogOut, LogIn } from "lucide-react";
import { useCustomerAuth } from "@/context/CustomerAuthContext";

export function CustomerAccountControl() {
  const { loading, authenticated, customer, logout } = useCustomerAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  const displayName = customer?.name ? customer.name.split(" ")[0].toUpperCase() : customer?.email ? customer.email.split("@")[0].toUpperCase() : "MY ACCOUNT";
  const fullName = customer?.name || displayName;
  const email = customer?.email || "";

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (loading) {
    return (
      <div className="hidden lg:flex items-center">
        <div className="h-9 w-32 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" aria-hidden="true" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <Link
        href="/customer/access"
        className="hidden lg:inline-flex min-h-[36px] items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-bold tracking-wide text-slate-700 hover:border-cyan-400 hover:text-cyan-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-white"
        aria-label="Customer Login"
      >
        <LogIn className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
        CUSTOMER LOGIN
      </Link>
    );
  }

  return (
    <div ref={ref} className="relative hidden lg:block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-800 hover:border-cyan-400 hover:bg-cyan-50 dark:border-white/10 dark:bg-[#0a2239] dark:text-slate-100 dark:hover:border-cyan-400/40 dark:hover:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="customer-account-menu"
      >
        <span className="grid h-6 w-6 place-items-center rounded-full bg-cyan-600 text-white">
          <User className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="max-w-[14ch] truncate">{displayName}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      {open ? (
        <div
          id="customer-account-menu"
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-white/10 dark:bg-[#0b1d33]"
        >
          <div className="border-b border-slate-100 bg-slate-50 px-4 py-3 dark:border-white/5 dark:bg-white/[0.03]">
            <p className="truncate text-sm font-bold text-slate-900 dark:text-white">{fullName}</p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">{email}</p>
          </div>
          <nav className="grid p-1.5" aria-label="Customer account">
            <Link href="/my-products" role="menuitem" onClick={() => setOpen(false)} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/[0.06] min-h-[44px]">
              <Package className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" /> My Products
            </Link>
            <Link href="/my-products?tab=orders" role="menuitem" onClick={() => setOpen(false)} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/[0.06] min-h-[44px]">
              <ShoppingBag className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" /> My Orders
            </Link>
            <Link href="/my-products?tab=profile" role="menuitem" onClick={() => setOpen(false)} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/[0.06] min-h-[44px]">
              <UserCircle className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" /> Profile
            </Link>
            <Link href="/contact-us" role="menuitem" onClick={() => setOpen(false)} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/[0.06] min-h-[44px]">
              <HelpCircle className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" /> Support
            </Link>
          </nav>
          <div className="border-t border-slate-100 p-1.5 dark:border-white/5">
            <button
              type="button"
              role="menuitem"
              onClick={async () => {
                setOpen(false);
                await logout();
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/[0.06] min-h-[44px]"
            >
              <LogOut className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" /> Sign Out
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

// Mobile variant used inside drawer
export function CustomerAccountMobile({ onClose }: { onClose: () => void }) {
  const { loading, authenticated, customer, logout } = useCustomerAuth();
  if (loading) {
    return <div className="h-10 animate-pulse rounded-xl bg-white/5" />;
  }
  if (!authenticated) {
    return (
      <Link
        href="/customer/access"
        onClick={onClose}
        className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-white hover:bg-white/10"
      >
        <LogIn className="h-4 w-4" aria-hidden="true" /> Customer Login
      </Link>
    );
  }
  const displayName = customer?.name || customer?.email?.split("@")[0] || "My Account";
  return (
    <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-cyan-600 text-white">
          <User className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-white">{displayName}</p>
          <p className="truncate text-xs text-slate-400">{customer?.email}</p>
        </div>
      </div>
      <div className="grid gap-1.5">
        <Link href="/my-products" onClick={onClose} className="flex min-h-[44px] items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
          <Package className="h-4 w-4 text-cyan-400" aria-hidden="true" /> My Products
        </Link>
        <Link href="/my-products?tab=orders" onClick={onClose} className="flex min-h-[44px] items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
          <ShoppingBag className="h-4 w-4 text-cyan-400" aria-hidden="true" /> My Orders
        </Link>
        <Link href="/customer/access" onClick={onClose} className="flex min-h-[44px] items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
          <UserCircle className="h-4 w-4 text-cyan-400" aria-hidden="true" /> Profile
        </Link>
        <Link href="/contact-us" onClick={onClose} className="flex min-h-[44px] items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
          <HelpCircle className="h-4 w-4 text-cyan-400" aria-hidden="true" /> Support
        </Link>
        <button
          type="button"
          onClick={async () => {
            await logout();
            onClose();
          }}
          className="flex min-h-[44px] w-full items-center gap-2 rounded-xl border border-white/10 px-3 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/5"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" /> Sign Out
        </button>
      </div>
    </div>
  );
}
