"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle, Upload, FileText } from "lucide-react";
import { careerRoles } from "@/data/company/companyData";

interface CareersApplicationFormProps {
  selectedRole?: string;
}

export function CareersApplicationForm({ selectedRole = "" }: CareersApplicationFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    role: selectedRole || careerRoles[0]?.title || "",
    portfolioUrl: "",
    introduction: "",
    consent: false,
  });

  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  // Sync selectedRole when prop changes
  React.useEffect(() => {
    if (selectedRole) {
      setFormData((prev) => ({ ...prev, role: selectedRole }));
    }
  }, [selectedRole]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Check size limit: 5MB
    if (selectedFile.size > 5 * 1024 * 1024) {
      setFileError("File size exceeds 5MB limit. Please upload a smaller file.");
      setFile(null);
      return;
    }

    const validExtensions = [".pdf", ".doc", ".docx"];
    const fileExt = selectedFile.name.substring(selectedFile.name.lastIndexOf(".")).toLowerCase();
    if (!validExtensions.includes(fileExt)) {
      setFileError("Invalid file type. Only PDF, DOC, and DOCX files are allowed.");
      setFile(null);
      return;
    }

    setFileError("");
    setFile(selectedFile);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      setServerMessage("Please accept the terms to submit your application.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const payload = new FormData();
      payload.append("fullName", formData.fullName);
      payload.append("email", formData.email);
      payload.append("phone", formData.phone);
      payload.append("location", formData.location);
      payload.append("role", formData.role);
      payload.append("portfolioUrl", formData.portfolioUrl);
      payload.append("introduction", formData.introduction);
      if (file) {
        payload.append("resume", file);
      }

      const res = await fetch("/api/careers/apply", {
        method: "POST",
        body: payload,
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        setServerMessage(data.message || "Your application has been received successfully!");
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          location: "",
          role: careerRoles[0]?.title || "",
          portfolioUrl: "",
          introduction: "",
          consent: false,
        });
        setFile(null);
      } else {
        setStatus("error");
        setServerMessage(data.message || "Failed to submit application. Please try again.");
      }
    } catch {
      setStatus("error");
      setServerMessage("A network error occurred. Please check your connection and try again.");
    }
  };

  return (
    <div className="w-full rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl backdrop-blur-md dark:border-cyan-500/30 dark:bg-slate-900/90 dark:bg-gradient-to-br dark:from-slate-900/90 dark:via-slate-900/80 dark:to-slate-950/90">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Apply to Navjyoti</span>
        <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
          Share your details with our team
        </h3>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          We review every application and respond within 2-3 business days.
        </p>
      </div>

      {status === "success" ? (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 dark:text-emerald-400" />
          <h4 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">Application Submitted!</h4>
          <p className="mt-2 text-xs leading-6 text-emerald-800 dark:text-emerald-200">{serverMessage}</p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
          >
            Submit Another Application
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-4">
          {status === "error" && serverMessage ? (
            <div className="flex items-center gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{serverMessage}</span>
            </div>
          ) : null}

          {/* Row 1: Full Name & Email */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="block text-xs font-semibold dark:text-slate-300 dark:text-slate-300 text-slate-700">
                Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                required
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="mt-1.5 w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-2.5 text-xs dark:text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 border-slate-300 bg-slate-50 text-slate-900"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs font-semibold dark:text-slate-300 dark:text-slate-300 text-slate-700">
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="mt-1.5 w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-2.5 text-xs dark:text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 border-slate-300 bg-slate-50 text-slate-900"
              />
            </div>
          </div>

          {/* Row 2: Phone & Location */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="block text-xs font-semibold dark:text-slate-300 dark:text-slate-300 text-slate-700">
                Phone Number *
              </label>
              <input
                id="phone"
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="mt-1.5 w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-2.5 text-xs dark:text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 border-slate-300 bg-slate-50 text-slate-900"
              />
            </div>
            <div>
              <label htmlFor="location" className="block text-xs font-semibold dark:text-slate-300 dark:text-slate-300 text-slate-700">
                Current Location *
              </label>
              <input
                id="location"
                type="text"
                required
                placeholder="City, Country"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="mt-1.5 w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-2.5 text-xs dark:text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 border-slate-300 bg-slate-50 text-slate-900"
              />
            </div>
          </div>

          {/* Preferred Role & Portfolio */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="role" className="block text-xs font-semibold dark:text-slate-300 dark:text-slate-300 text-slate-700">
                Preferred Role *
              </label>
              <select
                id="role"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="mt-1.5 w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-2.5 text-xs dark:text-white focus:border-cyan-400 focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 border-slate-300 bg-slate-50 text-slate-900"
              >
                {careerRoles.map((role) => (
                  <option key={role.id} value={role.title} className="dark:bg-slate-900 dark:text-white">
                    {role.title}
                  </option>
                ))}
                <option value="Other / General Application" className="dark:bg-slate-900 dark:text-white">
                  Other / General Application
                </option>
              </select>
            </div>
            <div>
              <label htmlFor="portfolioUrl" className="block text-xs font-semibold dark:text-slate-300 dark:text-slate-300 text-slate-700">
                Portfolio / LinkedIn URL (Optional)
              </label>
              <input
                id="portfolioUrl"
                type="url"
                placeholder="https://linkedin.com/in/username"
                value={formData.portfolioUrl}
                onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                className="mt-1.5 w-full rounded-xl border dark:border-slate-800 dark:bg-slate-950/70 px-4 py-2.5 text-xs dark:text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 border-slate-300 bg-slate-50 text-slate-900"
              />
            </div>
          </div>

          {/* Resume Dropzone */}
          <div>
            <label className="block text-xs font-semibold dark:text-slate-300 dark:text-slate-300 text-slate-700">
              Upload Resume (PDF, DOC, DOCX up to 5MB)
            </label>
            <div className="mt-1.5 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed dark:border-slate-800 dark:bg-slate-950/50 p-4 text-center transition-colors hover:dark:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-950/50 border-slate-300 bg-slate-50">
              <input
                type="file"
                id="resumeUpload"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
              <label
                htmlFor="resumeUpload"
                className="flex cursor-pointer flex-col items-center gap-1.5"
              >
                <Upload className="h-6 w-6 text-cyan-400" />
                <span className="text-xs font-semibold dark:text-slate-300">
                  {file ? file.name : "Click to upload or drag & drop resume"}
                </span>
                <span className="text-[10px] text-slate-500">MAX FILE SIZE 5MB</span>
              </label>

              {file ? (
                <div className="mt-2 inline-flex items-center gap-2 rounded-lg dark:bg-cyan-500/10 px-3 py-1 text-xs dark:text-cyan-300">
                  <FileText className="h-3.5 w-3.5" />
                  <span>{file.name}</span>
                </div>
              ) : null}

              {fileError ? <p className="mt-1.5 text-xs text-red-400">{fileError}</p> : null}
            </div>
          </div>

          {/* Consent Checkbox */}
          <div className="mt-2 flex items-start gap-2.5">
            <input
              type="checkbox"
              id="consent"
              checked={formData.consent}
              onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
              className="mt-0.5 h-4 w-4 rounded dark:border-slate-700 text-cyan-500 focus:ring-cyan-400"
            />
            <label htmlFor="consent" className="text-[11px] leading-4 dark:text-slate-400 dark:text-slate-400 text-slate-600">
              I consent to Navjyoti Global storing my application details for recruitment purposes.
            </label>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-3 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 font-semibold dark:text-white shadow-lg transition-transform hover:scale-[1.01] disabled:opacity-50"
          >
            <span>{status === "submitting" ? "Submitting Application..." : "Submit Application"}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      )}
    </div>
  );
}
