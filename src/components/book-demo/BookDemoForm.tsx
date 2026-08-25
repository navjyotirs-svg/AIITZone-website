"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Lock,
  Send,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/cn";

type BookDemoFormProps = {
  selectedService: string;
  className?: string;
};

export function BookDemoForm({ selectedService, className }: BookDemoFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "+91 ",
    company: "",
    service: selectedService || "Website Development",
    preferredTime: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sync selected service if updated from ProductDemoSelector
  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Valid work email is required";
    if (!formData.phone.trim() || formData.phone.length < 8)
      newErrors.phone = "Valid phone number is required";
    if (!formData.service) newErrors.service = "Please select a service";
    if (!formData.preferredTime) newErrors.preferredTime = "Please select a preferred date and time";
    if (!formData.message.trim() || formData.message.length < 10)
      newErrors.message = "Please share at least 10 characters of details";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || status === "loading") return;

    setStatus("loading");

    try {
      const { getApiUrl, API_CONFIG } = await import("@/config/api");
      const response = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.DEMO_REQUEST), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          intent: formData.service,
          message: `[Preferred Time (IST): ${formData.preferredTime}] - ${formData.message}`,
          source_page: "book-demo-session",
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "+91 ",
          company: "",
          service: selectedService || "Website Development",
          preferredTime: "",
          message: "",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  // Get minimum date string for HTML datetime-local picker (today)
  const todayIso = new Date().toISOString().slice(0, 16);

  return (
    <div
      id="book-demo-form"
      className={cn(
        "relative overflow-hidden rounded-[24px] border dark:border-cyan-500/30 dark:bg-slate-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl dark:border-cyan-500/30 dark:bg-slate-900/90 border-slate-200 bg-white",
        className
      )}
    >
      {/* Top Cyan Edge Light Accent */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80"
        aria-hidden="true"
      />

      {/* Header */}
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-400 text-cyan-700 mb-1">
        BOOK YOUR DEMO SESSION
      </p>
      <h2 className="font-display text-xl sm:text-2xl font-bold dark:text-white dark:text-white text-slate-900 mb-6">
        Schedule your live walkthrough
      </h2>

      {/* Form Fields */}
      <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
        {/* 2-Column: Name & Email */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="demo-name"
              className="block text-xs font-bold uppercase tracking-wider dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1.5"
            >
              Name *
            </label>
            <input
              id="demo-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-3 text-sm dark:text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950/70 dark:text-white border-slate-300 bg-slate-50 text-slate-900"
            />
            {errors.name ? (
              <span className="mt-1 block text-xs font-semibold text-rose-400">{errors.name}</span>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="demo-email"
              className="block text-xs font-bold uppercase tracking-wider dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1.5"
            >
              Email *
            </label>
            <input
              id="demo-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@company.com"
              className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-3 text-sm dark:text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950/70 dark:text-white border-slate-300 bg-slate-50 text-slate-900"
            />
            {errors.email ? (
              <span className="mt-1 block text-xs font-semibold text-rose-400">{errors.email}</span>
            ) : null}
          </div>
        </div>

        {/* 2-Column: Phone & Company */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="demo-phone"
              className="block text-xs font-bold uppercase tracking-wider dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1.5"
            >
              Phone *
            </label>
            <input
              id="demo-phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-3 text-sm dark:text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950/70 dark:text-white border-slate-300 bg-slate-50 text-slate-900"
            />
            {errors.phone ? (
              <span className="mt-1 block text-xs font-semibold text-rose-400">{errors.phone}</span>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="demo-company"
              className="block text-xs font-bold uppercase tracking-wider dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1.5"
            >
              Company
            </label>
            <input
              id="demo-company"
              name="company"
              type="text"
              value={formData.company}
              onChange={handleChange}
              placeholder="Company name"
              className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-3 text-sm dark:text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950/70 dark:text-white border-slate-300 bg-slate-50 text-slate-900"
            />
          </div>
        </div>

        {/* 2-Column: Service & Preferred Date/Time (IST) */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="demo-service"
              className="block text-xs font-bold uppercase tracking-wider dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1.5"
            >
              Service *
            </label>
            <select
              id="demo-service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-3 text-sm dark:text-white transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950/70 dark:text-white border-slate-300 bg-slate-50 text-slate-900"
            >
              <option value="Website Development">Website Development</option>
              <option value="Restaurant Software">Restaurant Software</option>
              <option value="Education ERP">Education ERP</option>
              <option value="Healthcare Software">Healthcare Software</option>
              <option value="Business Software & ERP">Business Software & ERP</option>
              <option value="AI & Automation">AI & Automation</option>
              <option value="Custom Software Development">Custom Software Development</option>
              <option value="Custom Requirement">Custom Requirement</option>
              <option value="HRMS (Business Package)">HRMS (Business Package)</option>
              <option value="HRMS + Digital Gate Pass (Business Package)">HRMS + Digital Gate Pass (Business Package)</option>
              <option value="Complete Digital Business Package">Complete Digital Business Package</option>
            </select>
            {errors.service ? (
              <span className="mt-1 block text-xs font-semibold text-rose-400">{errors.service}</span>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="demo-time"
              className="block text-xs font-bold uppercase tracking-wider dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1.5"
            >
              Preferred Time (IST) *
            </label>
            <div className="relative">
              <input
                id="demo-time"
                name="preferredTime"
                type="datetime-local"
                min={todayIso}
                value={formData.preferredTime}
                onChange={handleChange}
                className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-3 text-sm dark:text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950/70 dark:text-white border-slate-300 bg-slate-50 text-slate-900"
              />
            </div>
            {errors.preferredTime ? (
              <span className="mt-1 block text-xs font-semibold text-rose-400">{errors.preferredTime}</span>
            ) : null}
          </div>
        </div>

        {/* Requirement Details Textarea */}
        <div>
          <label
            htmlFor="demo-message"
            className="block text-xs font-bold uppercase tracking-wider dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1.5"
          >
            Requirement Details *
          </label>
          <textarea
            id="demo-message"
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us what you want to build, improve, or automate."
            className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-3 text-sm dark:text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950/70 dark:text-white border-slate-300 bg-slate-50 text-slate-900 resize-none"
          />
          {errors.message ? (
            <span className="mt-1 block text-xs font-semibold text-rose-400">{errors.message}</span>
          ) : null}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={status === "loading"}
          className="mt-2 group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-400 py-3.5 px-6 font-display text-sm font-bold dark:text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:shadow-cyan-500/40 hover:-translate-y-0.5 disabled:opacity-70 cursor-pointer"
        >
          <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          <span>{status === "loading" ? "Scheduling Demo..." : "Schedule Demo →"}</span>
        </button>

        {/* Security Confidentiality Note */}
        <div className="flex items-center justify-center gap-1.5 text-xs dark:text-slate-400 mt-1">
          <Lock className="h-3.5 w-3.5 text-cyan-400" />
          <span>Your information is secure and confidential.</span>
        </div>

        {/* Success Alert */}
        {status === "success" ? (
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-400">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Your demo request has been received. Our team will contact you to confirm the time.</span>
          </div>
        ) : null}

        {/* Error Alert */}
        {status === "error" ? (
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs font-semibold text-rose-400">
            <XCircle className="h-4 w-4 shrink-0" />
            <span>Something went wrong. Please try again or email future.navjyoti@gmail.com.</span>
          </div>
        ) : null}
      </form>
    </div>
  );
}
