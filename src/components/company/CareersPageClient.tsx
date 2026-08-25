"use client";

import React, { useState } from "react";
import { Heart, Sparkles, Zap, ShieldCheck } from "lucide-react";
import { CompanyPageShell } from "@/components/company/CompanyPageShell";
import { CompanyEyebrow } from "@/components/company/CompanyEyebrow";
import { CompanyCTAGroup } from "@/components/company/CompanyCTAGroup";
import { CareersJobList } from "@/components/company/CareersJobList";
import { CareersApplicationForm } from "@/components/company/CareersApplicationForm";
import { careerBenefits } from "@/data/company/companyData";

const heroValues = [
  { title: "Collaborative Culture", icon: Heart, desc: "Open, respectful, mutual support" },
  { title: "Continuous Learning", icon: Sparkles, desc: "Level up tech skills on real projects" },
  { title: "Meaningful Impact", icon: Zap, desc: "Software used by real businesses" },
  { title: "Work-Life Balance", icon: ShieldCheck, desc: "Flexible environment respecting wellbeing" },
];

export function CareersPageClient() {
  const [selectedRole, setSelectedRole] = useState("");

  const scrollToApplyForm = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    const formElement = document.getElementById("apply-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <CompanyPageShell gradientVariant="emerald">
      {/* Hero Section */}
      <section className="grid gap-12 lg:grid-cols-12 lg:items-center pt-4 pb-12">
        <div className="lg:col-span-7">
          <CompanyEyebrow>CAREERS AT NAVJYOTI</CompanyEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight dark:text-white dark:text-white text-slate-900 sm:text-5xl lg:text-6xl text-balance">
            Build meaningful software. <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent">Make a real impact.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-8 dark:text-slate-300 dark:text-slate-300 text-slate-600 max-w-2xl">
            We&apos;re a team of builders, problem solvers, and innovators working together to help businesses grow through practical digital solutions.
          </p>
          <CompanyCTAGroup
            primaryLabel="View Open Roles"
            primaryHref="#open-positions"
            secondaryLabel="Life at Navjyoti"
            secondaryHref="#why-join"
          />
        </div>

        {/* Hero Values Pills (Right Column) */}
        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            {heroValues.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center justify-center text-center rounded-2xl border dark:border-slate-800 dark:bg-slate-900/80 p-5 shadow-lg backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80 border-slate-200 bg-white"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl dark:bg-cyan-500/15 text-cyan-400 mb-3">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h4 className="text-xs font-bold dark:text-white dark:text-white text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-[11px] leading-tight dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Careers Content Grid: Open Positions & Apply Form */}
      <section id="open-positions" className="my-16 grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Job List (7 cols) */}
        <div className="lg:col-span-6">
          <CareersJobList onSelectRole={scrollToApplyForm} />
        </div>

        {/* Right Column: Application Form + Why Join (6 cols) */}
        <div id="apply-form" className="lg:col-span-6 grid gap-8">
          <CareersApplicationForm selectedRole={selectedRole} />
        </div>
      </section>

      {/* Supporting Panel: "WHY JOIN NAVJYOTI?" */}
      <section id="why-join" className="my-20 rounded-3xl border dark:border-slate-800 dark:bg-slate-900/60 p-8 sm:p-12 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/60 border-slate-200 bg-slate-100">
        <div className="text-center max-w-2xl mx-auto">
          <CompanyEyebrow className="justify-center">OUR CULTURE & BENEFITS</CompanyEyebrow>
          <h2 className="mt-2 font-display text-3xl font-bold dark:text-white dark:text-white text-slate-900">
            Why join Navjyoti Global?
          </h2>
          <p className="mt-3 text-sm dark:text-slate-300 dark:text-slate-300 text-slate-600">
            We provide an environment where your work directly impacts real businesses and client operations.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {careerBenefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="flex items-start gap-4 rounded-2xl border dark:border-slate-800 dark:bg-slate-900/80 p-5 dark:border-slate-800 dark:bg-slate-900/80 border-slate-200 bg-white"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl dark:bg-cyan-500/15 text-cyan-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold dark:text-white dark:text-white text-slate-900">
                    {benefit.title}
                  </h4>
                  <p className="mt-1 text-xs leading-5 dark:text-slate-300 dark:text-slate-300 text-slate-600">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </CompanyPageShell>
  );
}