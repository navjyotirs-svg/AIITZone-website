"use client";

import { useState, useRef, useEffect } from "react";
import { PlayCircle, User, Shield, Package, ArrowRight, BarChart3, LineChart, PieChart } from "lucide-react";
import { OptimizedLink } from "@/components/OptimizedLink";
import { cn } from "@/lib/cn";

type TabId = "hrms" | "gatepass" | "complete";

export function DemoDropdown({ packageId, variant = "default" }: { packageId?: string; variant?: "default" | "circular" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("hrms");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout>(null);

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isHRMSOnly = packageId === "hrms";
  const showCustomApp = packageId === "complete-digital" || !packageId;

  if (isHRMSOnly) {
    return (
      <div className={variant === "circular" ? "inline-block relative" : "w-full"}>
        <OptimizedLink
          href="https://hrms.ngspl.com/demo"
          target="_blank"
          rel="noopener noreferrer"
          className={
            variant === "circular"
              ? "flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/90 text-white shadow-[0_0_15px_rgba(249,115,22,0.5)] backdrop-blur transition-transform hover:scale-110 hover:bg-orange-400 animate-[pulse_2s_ease-in-out_infinite] focus:outline-none"
              : "flex h-10 w-full sm:h-11 items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-5 text-sm font-bold text-cyan-500 transition-colors hover:bg-cyan-500/20 hover:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          }
          aria-label="View Demo"
        >
          <PlayCircle className={variant === "circular" ? "h-5 w-5" : "h-4 w-4"} />
          {variant !== "circular" && "View Demo"}
        </OptimizedLink>
      </div>
    );
  }

  const tabs = [
    {
      id: "hrms",
      title: "HRMS Demo",
      desc: "Explore HRMS features",
      icon: User,
    },
    {
      id: "gatepass",
      title: "Gate Pass Demo",
      desc: "Visitor & gate workflows",
      icon: Shield,
    },
    ...(showCustomApp
      ? [
          {
            id: "complete",
            title: "Complete Package Demo",
            desc: "End-to-end solution tour",
            icon: Package,
          },
        ]
      : []),
  ] as const;

  // Content configuration for the right panel based on active tab
  const contentMap = {
    hrms: {
      badge: "HRMS PREVIEW",
      title: "See HRMS in Action",
      desc: "Discover how our HRMS streamlines workforce management, attendance, leave, payroll and more.",
      cta: "Launch HRMS Demo",
      link: "https://hrms.ngspl.com/demo",
    },
    gatepass: {
      badge: "GATE PASS PREVIEW",
      title: "Secure Visitor Access",
      desc: "Experience seamless digital visitor registration, approval workflows, and entry-exit logs.",
      cta: "Coming Soon",
      link: "#",
    },
    complete: {
      badge: "COMPLETE PREVIEW",
      title: "End-to-End Synergy",
      desc: "See how HRMS, Gate Pass, and custom applications work together in one unified ecosystem.",
      cta: "Request Demo",
      link: "/contact-us",
    },
  };

  const activeContent = contentMap[activeTab];

  return (
    <div
      ref={dropdownRef}
      className="relative inline-block"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={
          variant === "circular"
            ? "flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/90 text-white shadow-[0_0_15px_rgba(249,115,22,0.5)] backdrop-blur transition-transform hover:scale-110 hover:bg-orange-400 animate-[pulse_2s_ease-in-out_infinite] focus:outline-none"
            : "flex h-10 w-full sm:h-11 items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-5 text-sm font-bold text-cyan-500 transition-colors hover:bg-cyan-500/20 hover:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        }
        aria-label="View Demo"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <PlayCircle className={variant === "circular" ? "h-5 w-5" : "h-4 w-4"} />
        {variant !== "circular" && "View Demo"}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-[100] mt-3 hidden lg:block w-[720px] rounded-2xl border border-slate-700/60 bg-[#0B1527] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex">
            {/* Left Nav */}
            <div className="w-[240px] shrink-0 border-r border-slate-800/60 p-2.5">
              <div className="flex flex-col gap-1">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onMouseEnter={() => setActiveTab(tab.id as TabId)}
                      className={cn(
                        "group flex items-start gap-3 rounded-xl p-3 transition-all duration-300 text-left w-full",
                        isActive
                          ? "bg-cyan-500/10 border border-cyan-500/30"
                          : "border border-transparent hover:bg-slate-800/40"
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-5 w-5 shrink-0 mt-0.5",
                          isActive ? "text-cyan-400" : "text-slate-400 group-hover:text-slate-300"
                        )}
                        strokeWidth={1.5}
                      />
                      <div>
                        <div
                          className={cn(
                            "text-sm font-semibold",
                            isActive ? "text-cyan-50" : "text-slate-300 group-hover:text-white"
                          )}
                        >
                          {tab.title}
                        </div>
                        <div
                          className={cn(
                            "text-[11px] mt-0.5",
                            isActive ? "text-cyan-200/70" : "text-slate-500 group-hover:text-slate-400"
                          )}
                        >
                          {tab.desc}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Content */}
            <div className="flex-1 p-6 relative flex items-center gap-6">
              
              {/* Text Info */}
              <div className="flex-1 z-10">
                <span className="inline-flex items-center rounded-full bg-slate-800/80 border border-slate-700/50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                  {activeContent.badge}
                </span>
                <h4 className="mt-3 text-xl font-bold text-white">
                  {activeContent.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {activeContent.desc}
                </p>
                <div className="mt-6">
                  <OptimizedLink
                    href={activeContent.link}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-2 text-xs font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
                  >
                    {activeContent.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </OptimizedLink>
                </div>
              </div>

              {/* Graphic Illustration */}
              <div className="w-[180px] h-[180px] shrink-0 relative rounded-xl border border-slate-700/40 bg-[#0F1A30] shadow-inner p-3 overflow-hidden flex flex-col gap-2">
                {/* Header mock */}
                <div className="flex gap-2 items-center pb-2 border-b border-slate-800/60">
                  <div className="h-4 w-4 rounded-full bg-cyan-900/50 flex items-center justify-center">
                    <User className="h-2.5 w-2.5 text-cyan-500" />
                  </div>
                  <div className="h-1.5 w-12 rounded-full bg-slate-700/50" />
                </div>
                {/* Body mock */}
                <div className="flex flex-1 gap-2">
                  {/* Sidebar mock */}
                  <div className="w-6 h-full flex flex-col gap-1.5 pt-1">
                    <div className="h-1.5 w-4 rounded-full bg-slate-700/50" />
                    <div className="h-1.5 w-3 rounded-full bg-slate-700/30" />
                    <div className="h-1.5 w-4 rounded-full bg-slate-700/30" />
                  </div>
                  {/* Main content mock */}
                  <div className="flex-1 flex flex-col gap-2 pt-1">
                    {/* Chart mock */}
                    <div className="flex-1 rounded border border-slate-700/40 bg-[#13203A] p-2 flex items-end gap-1 relative overflow-hidden">
                       <LineChart className="absolute inset-0 m-auto h-8 w-8 text-cyan-500/20 opacity-50" />
                       <div className="h-2 w-full bg-cyan-500/20 rounded-t" />
                       <div className="h-4 w-full bg-cyan-500/40 rounded-t" />
                       <div className="h-3 w-full bg-cyan-500/30 rounded-t" />
                       <div className="h-5 w-full bg-cyan-500/60 rounded-t" />
                    </div>
                    {/* Cards mock */}
                    <div className="flex gap-2 h-8">
                      <div className="flex-1 rounded border border-slate-700/40 bg-[#13203A] flex items-center justify-center">
                         <BarChart3 className="h-3 w-3 text-emerald-400" />
                      </div>
                      <div className="flex-1 rounded border border-slate-700/40 bg-[#13203A] flex items-center justify-center">
                         <PieChart className="h-3 w-3 text-purple-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
