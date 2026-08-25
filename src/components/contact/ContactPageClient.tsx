"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Mail,
  MessageSquare,
  Phone,
  Send,
  XCircle,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OptimizedLink } from "@/components/OptimizedLink";
import { company } from "@/data/siteData";

gsap.registerPlugin(ScrollTrigger);

export function ContactPageClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    service: "",
    message: "",
    agreed: false,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // GSAP Entrance Stagger
  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>("[data-contact-reveal]");

      gsap.fromTo(
        elements,
        {
          autoAlpha: 0,
          y: 30,
          scale: 0.98,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "opacity,visibility,transform",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Valid work email is required";
    if (!formData.service) newErrors.service = "Please select a service";
    if (!formData.message.trim() || formData.message.length < 10)
      newErrors.message = "Please share at least 10 characters of details";
    if (!formData.agreed) newErrors.agreed = "You must agree to the Terms and Privacy Policy";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || status === "loading") return;

    setStatus("loading");

    try {
      const { getApiUrl, API_CONFIG } = await import("@/config/api");
      const response = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.CONTACT_SUBMIT), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.companyName,
          intent: formData.service,
          message: formData.message,
          source_page: "contact-page",
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          companyName: "",
          service: "",
          message: "",
          agreed: false,
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative isolate min-h-screen overflow-hidden bg-[#031322] dark:text-slate-100 dark:bg-[#031322] bg-slate-50 text-slate-900 transition-colors duration-300 py-12 sm:py-20"
    >
      {/* Background Ambient Radial Glow & Grid Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(6,182,212,0.15)_0%,transparent_100%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(6,182,212,0.15)_0%,transparent_100%)] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(6,182,212,0.08)_0%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] bg-[linear-gradient(to_right,rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.03)_1px,transparent_1px)]"
        aria-hidden="true"
      />

      <div className="section-shell relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* ==========================================
              LEFT COLUMN: Header, Cards List & Location Map
             ========================================== */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            {/* Eyebrow */}
            <p
              data-contact-reveal=""
              className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-cyan-400 text-cyan-700"
            >
              CONTACT US
            </p>

            {/* Headline */}
            <h1
              data-contact-reveal=""
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight dark:text-white dark:text-white text-slate-900"
            >
              Let’s build something{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-200 bg-clip-text text-transparent">
                extraordinary
              </span>{" "}
              together.
            </h1>

            {/* Subtitle */}
            <p
              data-contact-reveal=""
              className="mt-4 text-sm sm:text-base leading-relaxed dark:text-slate-300 dark:text-slate-300 text-slate-600 max-w-lg"
            >
              Have a question, project idea, or need expert guidance? We’re here to help. Reach out
              and let’s start a conversation.
            </p>

            {/* 4 Stacked Contact Item Cards */}
            <div data-contact-reveal="" className="mt-8 grid gap-3.5">


              {/* 2. Call Us */}
              <a
                href={`tel:${company.phone.replace(/[^0-9+]/g, "")}`}
                className="group flex items-center justify-between rounded-2xl border dark:border-cyan-500/20 dark:bg-slate-900/60 p-4 transition-all duration-300 hover:border-cyan-400/50 hover:dark:bg-slate-900/90 dark:border-cyan-500/20 dark:bg-slate-900/60 border-slate-200 bg-white shadow-sm"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 dark:bg-cyan-500/10 text-cyan-400 group-hover:scale-105 transition-transform dark:border-cyan-400/30 dark:bg-cyan-500/10 border-cyan-300 bg-cyan-50 text-cyan-700">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-extrabold uppercase tracking-wider text-cyan-400 text-cyan-700">
                      CALL US
                    </span>
                    <span className="mt-0.5 block truncate text-xs sm:text-sm font-semibold dark:text-slate-200 dark:text-slate-200 text-slate-800">
                      {company.phone}
                    </span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
              </a>

              {/* 3. Email Us */}
              <a
                href={`mailto:${company.email}`}
                className="group flex items-center justify-between rounded-2xl border dark:border-cyan-500/20 dark:bg-slate-900/60 p-4 transition-all duration-300 hover:border-cyan-400/50 hover:dark:bg-slate-900/90 dark:border-cyan-500/20 dark:bg-slate-900/60 border-slate-200 bg-white shadow-sm"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 dark:bg-cyan-500/10 text-cyan-400 group-hover:scale-105 transition-transform dark:border-cyan-400/30 dark:bg-cyan-500/10 border-cyan-300 bg-cyan-50 text-cyan-700">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-extrabold uppercase tracking-wider text-cyan-400 text-cyan-700">
                      EMAIL US
                    </span>
                    <span className="mt-0.5 block truncate text-xs sm:text-sm font-semibold dark:text-slate-200 dark:text-slate-200 text-slate-800">
                      {company.email}
                    </span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
              </a>

              {/* 4. Business Hours */}
              <div className="group flex items-center justify-between rounded-2xl border dark:border-cyan-500/20 dark:bg-slate-900/60 p-4 transition-all duration-300 hover:border-cyan-400/50 hover:dark:bg-slate-900/90 dark:border-cyan-500/20 dark:bg-slate-900/60 border-slate-200 bg-white shadow-sm">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 dark:bg-cyan-500/10 text-cyan-400 group-hover:scale-105 transition-transform dark:border-cyan-400/30 dark:bg-cyan-500/10 border-cyan-300 bg-cyan-50 text-cyan-700">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-extrabold uppercase tracking-wider text-cyan-400 text-cyan-700">
                      BUSINESS HOURS
                    </span>
                    <span className="mt-0.5 block truncate text-xs sm:text-sm font-semibold dark:text-slate-200 dark:text-slate-200 text-slate-800">
                      Mon - Fri: 9:00 AM – 6:00 PM (IST)
                    </span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
              </div>
            </div>


          </div>

          {/* ==========================================
              RIGHT COLUMN: Glassmorphism Enterprise Inquiry Card
             ========================================== */}
          <div data-contact-reveal="" className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[24px] border dark:border-cyan-500/30 dark:bg-slate-900/80 p-6 sm:p-8 shadow-2xl shadow-cyan-950/40 backdrop-blur-xl dark:border-cyan-500/30 dark:bg-slate-900/80 border-slate-200 bg-white shadow-xl">
              {/* Cyan Edge Accent Light */}
              <div
                className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80"
                aria-hidden="true"
              />

              {/* Form Header */}
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/40 dark:bg-cyan-500/15 text-cyan-400 shadow-lg shadow-cyan-500/20 dark:border-cyan-400/40 dark:bg-cyan-500/15 border-cyan-300 bg-cyan-50 text-cyan-700">
                  <MessageSquare className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold dark:text-white dark:text-white text-slate-900">
                    Send us an inquiry
                  </h2>
                  <p className="text-xs sm:text-sm dark:text-slate-400 dark:text-slate-400 text-slate-600 mt-0.5">
                    Fill out the form below and our team will get back to you shortly.
                  </p>
                </div>
              </div>

              {/* Inquiry Form */}
              <form onSubmit={handleSubmit} className="mt-6 grid gap-4" noValidate>
                {/* 2-Column: Full Name & Work Email */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-bold uppercase tracking-wider dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-3 text-sm dark:text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950/70 dark:text-white border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400"
                    />
                    {errors.name ? (
                      <span className="mt-1 block text-xs font-semibold text-rose-400">
                        {errors.name}
                      </span>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-wider dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1.5"
                    >
                      Work Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-3 text-sm dark:text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950/70 dark:text-white border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400"
                    />
                    {errors.email ? (
                      <span className="mt-1 block text-xs font-semibold text-rose-400">
                        {errors.email}
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* 2-Column: Phone Number & Company Name */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-wider dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 84485 55350"
                      className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-3 text-sm dark:text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950/70 dark:text-white border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-xs font-bold uppercase tracking-wider dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1.5"
                    >
                      Company Name
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="Your company"
                      className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-3 text-sm dark:text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950/70 dark:text-white border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400"
                    />
                  </div>
                </div>

                {/* Service Interested In */}
                <div>
                  <label
                    htmlFor="service"
                    className="block text-xs font-bold uppercase tracking-wider dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1.5"
                  >
                    Service Interested In *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-3 text-sm dark:text-white transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950/70 dark:text-white border-slate-300 bg-slate-50 text-slate-900"
                  >
                    <option value="">Select a service</option>
                    <option value="Web & Digital Experience">Web & Digital Experience</option>
                    <option value="E-Commerce Solutions">E-Commerce Solutions</option>
                    <option value="Business Software & ERP">Business Software & ERP</option>
                    <option value="Hospitality Software">Hospitality Software</option>
                    <option value="Education ERP">Education ERP</option>
                    <option value="Healthcare Software">Healthcare Software</option>
                    <option value="AI & Automation">AI & Automation</option>
                    <option value="Cloud, Growth & Support">Cloud, Growth & Support</option>
                    <option value="Custom Software Development">Custom Software Development</option>
                  </select>
                  {errors.service ? (
                    <span className="mt-1 block text-xs font-semibold text-rose-400">
                      {errors.service}
                    </span>
                  ) : null}
                </div>

                {/* Project Details Textarea with Live Character Counter */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider dark:text-slate-300 dark:text-slate-300 text-slate-700"
                    >
                      Project Details *
                    </label>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {formData.message.length} / 500
                    </span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={500}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, goals, and requirements..."
                    className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-3 text-sm dark:text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950/70 dark:text-white border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400 resize-none"
                  />
                  {errors.message ? (
                    <span className="mt-1 block text-xs font-semibold text-rose-400">
                      {errors.message}
                    </span>
                  ) : null}
                </div>

                {/* Agreement Checkbox */}
                <div>
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      name="agreed"
                      checked={formData.agreed}
                      onChange={handleChange}
                      className="h-4 w-4 rounded dark:border-slate-700 dark:bg-slate-950 text-cyan-500 focus:ring-cyan-400"
                    />
                    <span className="text-xs dark:text-slate-400 dark:text-slate-400 text-slate-600">
                      I agree to the{" "}
                      <OptimizedLink
                        href="/privacy-policy"
                        className="text-cyan-400 hover:underline font-semibold"
                      >
                        Privacy Policy
                      </OptimizedLink>{" "}
                      and{" "}
                      <OptimizedLink
                        href="/terms-conditions"
                        className="text-cyan-400 hover:underline font-semibold"
                      >
                        Terms of Use
                      </OptimizedLink>
                      .
                    </span>
                  </label>
                  {errors.agreed ? (
                    <span className="mt-1 block text-xs font-semibold text-rose-400">
                      {errors.agreed}
                    </span>
                  ) : null}
                </div>

                {/* Full-width Vibrant Cyan/Blue Submit Button */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-2 group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-400 py-3.5 px-6 font-display text-sm font-bold dark:text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:shadow-cyan-500/40 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  <span>{status === "loading" ? "Sending Inquiry..." : "Send Inquiry"}</span>
                </button>

                {/* Success Alert */}
                {status === "success" ? (
                  <div className="mt-2 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Thank you! Your inquiry has been sent successfully. Our team will contact you shortly.</span>
                  </div>
                ) : null}

                {/* Error Alert */}
                {status === "error" ? (
                  <div className="mt-2 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs font-semibold text-rose-400">
                    <XCircle className="h-4 w-4 shrink-0" />
                    <span>Something went wrong while sending your inquiry. Please try again or call us directly.</span>
                  </div>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
