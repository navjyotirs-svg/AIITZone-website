"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send, XCircle, Loader2 } from "lucide-react";
import { getApiUrl, API_CONFIG } from "@/config/api";

const enquiryFormSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(8, "Enter phone number"),
  company: z.string().min(2, "Enter company name"),
  website: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  message: z.string().min(10, "Share a little more detail"),
  targetLocations: z.string().optional(),
  servicesProducts: z.string().optional(),
  seoStatus: z.string().optional(),
  seoObjective: z.string().optional(),
  channels: z.string().optional(),
  adBudget: z.string().optional(),
  primaryGoal: z.string().optional(),
  targetLocation: z.string().optional(),
  marketingActivity: z.string().optional(),
  brandExists: z.string().optional(),
  brandServices: z.string().optional(),
});

type EnquiryData = z.infer<typeof enquiryFormSchema>;

type FormProps = {
  intent: string;
  subjectPrefix: string;
  fields: "seo" | "marketing" | "branding";
  enquiryType: string;
};

export function DigitalGrowthEnquiryForm({ intent, subjectPrefix, fields, enquiryType }: FormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryData>({
    resolver: zodResolver(enquiryFormSchema),
  });

  async function onSubmit(data: EnquiryData) {
    setStatus("loading");
    setErrorMsg(null);
    try {
      const payload: Record<string, unknown> = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        intent,
        message: buildMessage(data, intent, fields),
        source_page: enquiryType,
        website: data.website,
        city: data.city,
        state: data.state,
      };

      if (fields === "seo") {
        payload.seo_meta = {
          website: data.website,
          targetLocations: data.targetLocations,
          servicesProducts: data.servicesProducts,
          seoStatus: data.seoStatus,
          seoObjective: data.seoObjective,
          city: data.city,
          state: data.state,
        };
      }
      if (fields === "marketing") {
        payload.marketing_meta = {
          website: data.website,
          channels: data.channels,
          adBudget: data.adBudget,
          primaryGoal: data.primaryGoal,
          targetLocation: data.targetLocation,
          marketingActivity: data.marketingActivity,
        };
      }
      if (fields === "branding") {
        payload.branding_meta = {
          website: data.website,
          brandExists: data.brandExists,
          brandServices: data.brandServices,
        };
      }

      const res = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.CONTACT_SUBMIT), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => null)) as { error?: { message?: string }; message?: string } | null;
      if (!res.ok) {
        throw new Error(json?.error?.message || json?.message || "Submission failed");
      }
      setStatus("success");
      reset();
    } catch (err: unknown) {
      setStatus("error");
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setErrorMsg(msg);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Full Name *" error={errors.name?.message}>
          <input {...register("name")} className="form-input" placeholder="Your full name" />
        </Field>
        <Field label="Email *" error={errors.email?.message}>
          <input {...register("email")} className="form-input" placeholder="you@company.com" />
        </Field>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Phone *" error={errors.phone?.message}>
          <input {...register("phone")} className="form-input" placeholder="+91 9XXXX XXXXX" />
        </Field>
        <Field label="Company *" error={errors.company?.message}>
          <input {...register("company")} className="form-input" placeholder="Company name" />
        </Field>
      </div>

      <Field label="Website" error={undefined}>
        <input {...register("website")} className="form-input" placeholder="https://example.com" />
      </Field>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="City">
          <input {...register("city")} className="form-input" placeholder="Gurugram" />
        </Field>
        <Field label="State">
          <input {...register("state")} className="form-input" placeholder="Haryana" />
        </Field>
      </div>

      {fields === "seo" && (
        <>
          <Field label="Target Locations">
            <input {...register("targetLocations")} className="form-input" placeholder="Gurugram, Delhi, Pan-India, Global" />
          </Field>
          <Field label="Primary Services / Products">
            <input {...register("servicesProducts")} className="form-input" placeholder="e.g. Manufacturing equipment, Education services" />
          </Field>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Current SEO Status">
              <select {...register("seoStatus")} className="form-input">
                <option value="">Select</option>
                <option>No SEO yet</option>
                <option>Basic SEO done</option>
                <option>Agency handling SEO</option>
                <option>Not sure</option>
              </select>
            </Field>
            <Field label="Main Objective">
              <select {...register("seoObjective")} className="form-input">
                <option value="">Select</option>
                <option>Traffic</option>
                <option>Leads</option>
                <option>Local Visibility</option>
                <option>National Visibility</option>
                <option>International Visibility</option>
              </select>
            </Field>
          </div>
        </>
      )}

      {fields === "marketing" && (
        <>
          <Field label="Preferred Channels">
            <select {...register("channels")} className="form-input">
              <option value="">Select</option>
              <option>Google Search Ads</option>
              <option>Meta / Instagram / Facebook</option>
              <option>Google + Meta combined</option>
              <option>Not sure — need guidance</option>
            </select>
          </Field>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Monthly Ad Budget Range">
              <select {...register("adBudget")} className="form-input">
                <option value="">Select</option>
                <option>Below ₹20k / month</option>
                <option>₹20k – ₹50k</option>
                <option>₹50k – ₹1L</option>
                <option>₹1L +</option>
                <option>Not decided</option>
              </select>
            </Field>
            <Field label="Primary Goal">
              <select {...register("primaryGoal")} className="form-input">
                <option value="">Select</option>
                <option>Leads</option>
                <option>Calls / Enquiries</option>
                <option>Website Traffic</option>
                <option>Brand Awareness</option>
              </select>
            </Field>
          </div>
          <Field label="Target Location">
            <input {...register("targetLocation")} className="form-input" placeholder="Gurugram, Delhi NCR, Pan-India" />
          </Field>
          <Field label="Current Marketing Activity">
            <input {...register("marketingActivity")} className="form-input" placeholder="Running Google Ads, organic only, etc." />
          </Field>
        </>
      )}

      {fields === "branding" && (
        <>
          <Field label="Current Brand Exists?">
            <select {...register("brandExists")} className="form-input">
              <option value="">Select</option>
              <option>Yes — need refresh</option>
              <option>No — building from scratch</option>
              <option>Partial — have logo only</option>
            </select>
          </Field>
          <Field label="Services Needed">
            <select {...register("brandServices")} className="form-input">
              <option value="">Select</option>
              <option>Brand Identity</option>
              <option>Website Branding</option>
              <option>Social Branding</option>
              <option>Google Business Profile</option>
              <option>Landing Pages</option>
              <option>Complete Digital Presence</option>
            </select>
          </Field>
        </>
      )}

      <Field label="Message *" error={errors.message?.message}>
        <textarea {...register("message")} className="form-input min-h-28 resize-y" placeholder={`Tell us about your goals for ${intent.toLowerCase()}...`} />
      </Field>

      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        By submitting, you agree to be contacted about {intent}. We do not guarantee specific rankings, traffic or revenue — proposals are tailored after review. <span className="font-semibold">{subjectPrefix} — enquiry will be sent to future.navjyoti@gmail.com.</span>
      </p>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 disabled:opacity-60"
      >
        {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {status === "loading" ? "Sending..." : `Request ${intent} Plan`}
      </button>

      {status === "success" && (
        <p role="status" className="form-alert form-alert--success">
          <CheckCircle2 className="h-5 w-5 shrink-0" /> Thank you — your {intent.toLowerCase()} enquiry has been received. Reference will be emailed to you and our team will respond within one business day.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="form-alert form-alert--error">
          <XCircle className="h-5 w-5 shrink-0" /> {errorMsg || "Something went wrong. Please try again or email future.navjyoti@gmail.com"}
        </p>
      )}
      <p className="text-[11px] leading-relaxed text-slate-400 dark:text-slate-500">
        Requirement Type: <span className="font-semibold text-slate-600 dark:text-slate-300">{intent}</span> · Stored in MySQL · Queued email notification.
      </p>
    </form>
  );
}

function buildMessage(data: EnquiryData, intent: string, fields: string) {
  const lines: (string | null)[] = [
    `Requirement Type: ${intent}`,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Company: ${data.company}`,
    data.website ? `Website: ${data.website}` : null,
    data.city ? `City: ${data.city}` : null,
    data.state ? `State: ${data.state}` : null,
  ];
  if (fields === "seo") {
    if (data.targetLocations) lines.push(`Target Locations: ${data.targetLocations}`);
    if (data.servicesProducts) lines.push(`Services/Products: ${data.servicesProducts}`);
    if (data.seoStatus) lines.push(`Current SEO: ${data.seoStatus}`);
    if (data.seoObjective) lines.push(`Objective: ${data.seoObjective}`);
  }
  if (fields === "marketing") {
    if (data.channels) lines.push(`Channels: ${data.channels}`);
    if (data.adBudget) lines.push(`Ad Budget: ${data.adBudget}`);
    if (data.primaryGoal) lines.push(`Goal: ${data.primaryGoal}`);
    if (data.targetLocation) lines.push(`Target Location: ${data.targetLocation}`);
    if (data.marketingActivity) lines.push(`Current Activity: ${data.marketingActivity}`);
  }
  if (fields === "branding") {
    if (data.brandExists) lines.push(`Brand Exists: ${data.brandExists}`);
    if (data.brandServices) lines.push(`Services Needed: ${data.brandServices}`);
  }
  lines.push("", `Message: ${data.message}`);
  return lines.filter((v): v is string => Boolean(v)).join("\n");
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="form-field-label">
      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      {children}
      {error ? (
        <span className="form-error" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
