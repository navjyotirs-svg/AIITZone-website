"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send, XCircle } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { BUSINESS_PACKAGES } from "@/data/businessPackages";
import { formatPackageConfiguration, parsePackageConfig } from "@/lib/packageConfig";

const leadSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(8, "Please enter your phone number"),
  company: z.string().optional(),
  service: z.string().min(2, "Please select a service"),
  message: z.string().min(10, "Please share a little more detail"),
  source: z.string().default("website"),
});

type LeadFormData = z.infer<typeof leadSchema>;

type LeadFormProps = {
  source?: string;
  compact?: boolean;
};

export function LeadForm({ source = "website", compact = false }: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const requestRef = useRef<AbortController | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      source,
      service: "Website Development",
    },
  });

  // Pre-select a package/service passed via query params (?package= / ?service=)
  // and prefill the requirement with a serialised package configuration
  // (?config=...) without making the page dynamic.
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const packageParam = params.get("package");
      const serviceParam = params.get("service");
      const configParam = params.get("config");
      let value: string | null = null;

      if (packageParam) {
        const pkg = BUSINESS_PACKAGES.find((p) => p.id === packageParam || p.slug === packageParam);
        if (pkg) value = pkg.quoteService;
      } else if (serviceParam) {
        value = decodeURIComponent(serviceParam);
      }

      if (value) {
        setValue("service", value);
      }

      const config = parsePackageConfig(configParam);
      if (config) {
        const summary = formatPackageConfiguration(config);
        const existing = window.history.state?.leadMessage;
        const prefilled = `I am interested in the ${config.packageName}.\n\n${summary}\n\nPlease share the next steps and final pricing.`;
        setValue("message", existing && existing.length >= 10 ? existing : prefilled);
      }
    } catch {
      // ignore malformed query strings
    }
  }, [setValue]);

  useEffect(() => {
    return () => requestRef.current?.abort();
  }, []);

  async function onSubmit(data: LeadFormData) {
    if (status === "loading") return;

    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    setStatus("loading");

    try {
      const { getApiUrl, API_CONFIG } = await import("@/config/api");
      const endpoint = data.source === "request-quote" ? API_CONFIG.ENDPOINTS.PRICING_REQUEST : API_CONFIG.ENDPOINTS.CONTACT_SUBMIT;
      const response = await fetch(getApiUrl(endpoint), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: data.company,
          intent: data.service,
          message: data.message,
          source_page: data.source,
        }),
        signal: controller.signal,
      });

      if (response.ok) {
        reset({ source, service: "Website Development" });
        setStatus("success");
        return;
      }

      setStatus("error");
    } catch {
      if (!controller.signal.aborted) setStatus("error");
    } finally {
      if (requestRef.current === controller) requestRef.current = null;
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4" noValidate>
      <input type="hidden" {...register("source")} value={source} />
      <div className={compact ? "grid gap-4" : "grid gap-4 md:grid-cols-2"}>
        <Field label="Name" error={errors.name?.message}>
          <input
            {...register("name")}
            className="form-input"
            placeholder="Your name"
            aria-invalid={errors.name ? "true" : undefined}
          />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input
            {...register("email")}
            className="form-input"
            placeholder="you@company.com"
            aria-invalid={errors.email ? "true" : undefined}
          />
        </Field>
      </div>
      <div className={compact ? "grid gap-4" : "grid gap-4 md:grid-cols-2"}>
        <Field label="Phone" error={errors.phone?.message}>
          <input
            {...register("phone")}
            className="form-input"
            placeholder="+91"
            aria-invalid={errors.phone ? "true" : undefined}
          />
        </Field>
        <Field label="Company" error={errors.company?.message}>
          <input {...register("company")} className="form-input" placeholder="Company name" />
        </Field>
      </div>
      <Field label="Service" error={errors.service?.message}>
        <select
          {...register("service")}
          className="form-input"
          aria-invalid={errors.service ? "true" : undefined}
        >
          <option>Website Development</option>
          <option>Custom Software Development</option>
          <option>School ERP</option>
          <option>Restaurant Software</option>
          <option>Hospital Management System</option>
          <option>CRM Development</option>
          <option>Mobile App Development</option>
          <option>Digital Marketing</option>
          <option>HRMS Business Package</option>
          <option>HRMS + Digital Gate Pass Business Package</option>
          <option>Complete Digital Business Package</option>
        </select>
      </Field>
      <Field label="Requirement" error={errors.message?.message}>
        <textarea
          {...register("message")}
          className="form-input min-h-28 resize-y"
          placeholder="Tell us what you want to build, improve, or automate."
          aria-invalid={errors.message ? "true" : undefined}
        />
      </Field>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-lg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-70"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {status === "loading" ? "Sending..." : "Send Requirement"}
      </button>
      {status === "success" ? (
        <p className="form-alert form-alert--success" role="status">
          <CheckCircle2 aria-hidden="true" />
          Thank you. Your inquiry has been received and our team will contact you shortly.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="form-alert form-alert--error" role="alert">
          <XCircle aria-hidden="true" />
          Something went wrong. Please try again or contact us on WhatsApp.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="form-field-label">
      {label}
      {children}
      {error ? (
        <span className="form-error" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
