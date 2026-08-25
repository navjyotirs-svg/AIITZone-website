"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getApiUrl, API_CONFIG } from "@/config/api";

export type Customer = {
  public_id: string;
  email: string;
  name: string | null;
  phone: string | null;
  company: string | null;
  email_verified?: boolean;
  created_at?: string;
};

type CustomerAuthState = {
  loading: boolean;
  authenticated: boolean;
  customer: Customer | null;
  error: string | null;
  refreshCustomer: () => Promise<void>;
  logout: () => Promise<void>;
};

const CustomerAuthContext = createContext<CustomerAuthState | null>(null);

export function CustomerAuthProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refreshCustomer = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.CUSTOMER_ME), {
        method: "GET",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });
      // me.php returns 200 with {success:true, data:{authenticated, customer}} for both states
      // but also may return 401 legacy; handle both
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let json: any = null;
      try {
        json = await res.json();
      } catch {
        setAuthenticated(false);
        setCustomer(null);
        setLoading(false);
        return;
      }

      // New shape: {success:true, data:{authenticated, customer}}
      if (json?.data?.authenticated === true && json?.data?.customer) {
        setAuthenticated(true);
        setCustomer(json.data.customer);
      } else if (json?.success === true && json?.data?.customer && json?.data?.customer?.public_id) {
        // Legacy shape without authenticated flag but with customer
        setAuthenticated(true);
        setCustomer(json.data.customer);
      } else if (json?.data?.authenticated === false || json?.error?.code === "UNAUTHENTICATED" || res.status === 401) {
        setAuthenticated(false);
        setCustomer(null);
      } else if (json?.success === true && json?.data?.authenticated === false) {
        setAuthenticated(false);
        setCustomer(null);
      } else {
        // Fallback: treat as unauthenticated
        setAuthenticated(false);
        setCustomer(null);
      }
    } catch {
      setError("Unable to check account status.");
      setAuthenticated(false);
      setCustomer(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch(getApiUrl(API_CONFIG.ENDPOINTS.CUSTOMER_LOGOUT), {
        method: "POST",
        credentials: "include",
      });
    } catch {}
    setAuthenticated(false);
    setCustomer(null);
    // Refresh to confirm server cleared
    await refreshCustomer();
  }, [refreshCustomer]);

  useEffect(() => {
    refreshCustomer();
  }, [refreshCustomer]);

  const value = useMemo(
    () => ({ loading, authenticated, customer, error, refreshCustomer, logout }),
    [loading, authenticated, customer, error, refreshCustomer, logout]
  );

  return <CustomerAuthContext.Provider value={value}>{children}</CustomerAuthContext.Provider>;
}

export function useCustomerAuth() {
  const ctx = useContext(CustomerAuthContext);
  if (!ctx) throw new Error("useCustomerAuth must be used within CustomerAuthProvider");
  return ctx;
}
