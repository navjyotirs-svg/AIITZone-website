"use client";

import { useEffect, useState, type FormEvent } from "react";
import { BarChart3, BriefcaseBusiness, FileText, Loader2, Lock, LogOut, Settings, Users } from "lucide-react";

type Lead = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  status: string;
};

type AuthState = "loading" | "authenticated" | "unauthenticated";

export default function AdminPage() {
  const [authState, setAuthState] = useState<AuthState>("loading");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data) => setAuthState(data.authenticated ? "authenticated" : "unauthenticated"))
      .catch(() => setAuthState("unauthenticated"));
  }, []);

  useEffect(() => {
    if (authState !== "authenticated") return;
    fetch("/api/leads")
      .then((response) => {
        if (response.status === 401) {
          setAuthState("unauthenticated");
          return [];
        }
        return response.json();
      })
      .then(setLeads)
      .catch(() => setLeads([]));
  }, [authState]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        setError("Invalid username or password.");
        setIsSubmitting(false);
        return;
      }

      setAuthState("authenticated");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthState("unauthenticated");
    setLeads([]);
  }

  const modules = [
    { label: "Leads", icon: Users, value: leads.length },
    { label: "Contact Forms", icon: FileText, value: leads.length },
    { label: "Portfolio", icon: BriefcaseBusiness, value: 4 },
    { label: "Analytics", icon: BarChart3, value: "Ready" },
    { label: "Settings", icon: Settings, value: "Config" },
  ];

  if (authState === "loading") {
    return (
      <section className="flex min-h-screen items-center justify-center bg-slate-100 dark:bg-ink">
        <Loader2 className="h-8 w-8 animate-spin text-aqua" />
      </section>
    );
  }

  if (authState === "unauthenticated") {
    return (
      <section className="min-h-screen bg-slate-100 py-16 dark:bg-ink">
        <div className="mx-auto w-full max-w-md px-4">
          <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-slate-900">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10">
                <Lock className="h-5 w-5 text-brand" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-aqua">Admin Panel</p>
                <h1 className="font-display text-xl font-bold">Sign in to Dashboard</h1>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="admin-username" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Username
                </label>
                <input
                  id="admin-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  className="form-input"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                />
              </div>
              <div>
                <label htmlFor="admin-password" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Password
                </label>
                <input
                  id="admin-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="form-input"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>

              {error && (
                <p className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-600 dark:border-rose-900/40 dark:bg-rose-950/40 dark:text-rose-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
              >
                {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                {isSubmitting ? "Signing in..." : "Sign In"}
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-100 py-10 dark:bg-ink">
      <div className="section-shell">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-aqua">Admin Panel</p>
            <h1 className="mt-3 font-display text-4xl font-bold">AIITZone Dashboard</h1>
            <p className="mt-3 text-slate-600 dark:text-slate-300">Lead inbox, content modules, analytics, and website management shell.</p>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-slate-400 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
        <div className="grid gap-5 md:grid-cols-5">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <div key={module.label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900">
                <Icon className="h-5 w-5 text-brand" />
                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{module.label}</p>
                <p className="mt-1 font-display text-2xl font-bold">{module.value}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-8 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900">
          <h2 className="font-display text-2xl font-bold">Recent Leads</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="border-b border-slate-200 py-3 dark:border-white/10">Name</th>
                  <th className="border-b border-slate-200 py-3 dark:border-white/10">Service</th>
                  <th className="border-b border-slate-200 py-3 dark:border-white/10">Email</th>
                  <th className="border-b border-slate-200 py-3 dark:border-white/10">Phone</th>
                  <th className="border-b border-slate-200 py-3 dark:border-white/10">Status</th>
                </tr>
              </thead>
              <tbody>
                {leads.length ? leads.map((lead) => (
                  <tr key={lead.id}>
                    <td className="border-b border-slate-100 py-3 dark:border-white/5">{lead.name}</td>
                    <td className="border-b border-slate-100 py-3 dark:border-white/5">{lead.service}</td>
                    <td className="border-b border-slate-100 py-3 dark:border-white/5">{lead.email}</td>
                    <td className="border-b border-slate-100 py-3 dark:border-white/5">{lead.phone}</td>
                    <td className="border-b border-slate-100 py-3 dark:border-white/5">{lead.status}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-500">No leads yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}