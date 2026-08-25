"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send, XCircle } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  supportPriorities,
  supportProducts,
  supportRequestTypes,
} from "@/data/support";

const supportSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(8, "Please enter your phone number"),
  company: z.string().optional(),
  product: z.string().min(2, "Please select a product"),
  requestType: z.string().min(2, "Please select a request type"),
  priority: z.string().min(1, "Please select a priority"),
  subject: z.string().min(4, "Please give a short subject"),
  preferredContact: z.string(),
  description: z.string().min(10, "Please describe the issue in at least a few words"),
});

type SupportFormData = z.infer<typeof supportSchema>;

export function SupportForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const requestRef = useRef<AbortController | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<SupportFormData>({
    resolver: zodResolver(supportSchema),
    defaultValues: {
      preferredContact: "email",
      priority: "medium",
    },
  });

  const selectedPriority = watch("priority");

  useEffect(() => {
    return () => requestRef.current?.abort();
  }, []);

  async function onSubmit(data: SupportFormData) {
    if (status === "loading") return;

    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    setStatus("loading");

    const payload = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company,
      service: data.product,
      source: `support-${data.requestType}`,
      message: [
        `[Support request] ${data.subject}`,
        `Product: ${data.product}`,
        `Request type: ${data.requestType}`,
        `Priority: ${data.priority}`,
        `Preferred contact: ${data.preferredContact}`,
        "",
        data.description,
      ].join("\n"),
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (response.ok) {
        reset({ preferredContact: "email", priority: "medium" });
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
    <form onSubmit={handleSubmit(onSubmit)} className="support-form" noValidate>
      <div className="support-form__row support-form__row--2">
        <Field label="Name" error={errors.name?.message}>
          <input
            {...register("name")}
            className="form-input"
            placeholder="Your name"
            aria-invalid={errors.name ? "true" : undefined}
          />
        </Field>
        <Field label="Work email" error={errors.email?.message}>
          <input
            {...register("email")}
            className="form-input"
            placeholder="you@company.com"
            type="email"
            aria-invalid={errors.email ? "true" : undefined}
          />
        </Field>
      </div>

      <div className="support-form__row support-form__row--2">
        <Field label="Phone" error={errors.phone?.message}>
          <input
            {...register("phone")}
            className="form-input"
            placeholder="+91 98 0000 0000"
            aria-invalid={errors.phone ? "true" : undefined}
          />
        </Field>
        <Field label="Company (optional)" error={errors.company?.message}>
          <input {...register("company")} className="form-input" placeholder="Company / branch" />
        </Field>
      </div>

      <Field label="Product or platform" error={errors.product?.message}>
        <select
          {...register("product")}
          className="form-input"
          aria-invalid={errors.product ? "true" : undefined}
        >
          <option value="">Select a product…</option>
          {supportProducts.map((product) => (
            <option key={product.value} value={product.value}>
              {product.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Request type" error={errors.requestType?.message}>
        <select
          {...register("requestType")}
          className="form-input"
          aria-invalid={errors.requestType ? "true" : undefined}
        >
          <option value="">Select a type…</option>
          {supportRequestTypes.map((type) => (
            <option key={type.id} value={type.id}>
              {type.label}
            </option>
          ))}
        </select>
      </Field>

      <fieldset className="support-form__group">
        <legend className="support-form__legend">Priority</legend>
        <div className="support-form__radio-grid">
          {supportPriorities.map((priority) => (
            <label key={priority.id} className="support-form__radio-group" data-checked={selectedPriority === priority.id}>
              <span className="support-form__radio">
                <input type="radio" value={priority.id} {...register("priority")} />
                <span>
                  <span className="support-form__radio-title">{priority.label}</span>
                  <span className="mt-0.5 block text-sm text-[var(--text-muted)]">{priority.helper}</span>
                </span>
              </span>
            </label>
          ))}
        </div>
        <p className="text-xs text-[var(--text-muted)]">
          Critical is reserved for production outages or data at risk. Using it for small issues delays urgent ones.
        </p>
      </fieldset>

      <div className="support-form__row support-form__row--2">
        <Field label="Short subject" error={errors.subject?.message}>
          <input
            {...register("subject")}
            className="form-input"
            placeholder="e.g. Sales module won't save a bill"
            aria-invalid={errors.subject ? "true" : undefined}
          />
        </Field>
        <Field label="Preferred reply method" error={errors.preferredContact?.message}>
          <select {...register("preferredContact")} className="form-input">
            <option value="email">Email</option>
            <option value="phone">Phone call</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="portal">In-portal ticket</option>
          </select>
        </Field>
      </div>

      <Field label="Describe the issue or question" error={errors.description?.message}>
        <textarea
          {...register("description")}
          className="form-input min-h-32 resize-y"
          placeholder="What happened, what did you expect, and when did it start? Step-by-step details help us diagnose faster."
          aria-invalid={errors.description ? "true" : undefined}
        />
      </Field>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-lg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-70"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {status === "loading" ? "Submitting…" : "Submit support request"}
      </button>

      <p className="text-xs leading-5 text-[var(--text-muted)]">
        Files and screenshots are best shared after an agent responds — the team will send a
        secure upload link in your first reply.
      </p>

      {status === "success" ? (
        <p className="form-alert form-alert--success" role="status">
          <CheckCircle2 aria-hidden="true" />
          Request received. We will reply to your preferred contact method shortly.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="form-alert form-alert--error" role="alert">
          <XCircle aria-hidden="true" />
          Something went wrong. Please try again or contact us directly.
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