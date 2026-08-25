"use client";

import React, { useState } from "react";
import { ArrowRight, Code2, MapPin, Palette, ShieldCheck, Workflow, X } from "lucide-react";
import { careerRoles, type CareerRole } from "@/data/company/companyData";

interface CareersJobListProps {
  onSelectRole?: (roleTitle: string) => void;
}

export function CareersJobList({ onSelectRole }: CareersJobListProps) {
  const [selectedRoleModal, setSelectedRoleModal] = useState<CareerRole | null>(null);

  const getDeptIcon = (dept: string) => {
    switch (dept.toLowerCase()) {
      case "engineering":
        return Code2;
      case "design":
        return Palette;
      case "quality assurance":
        return ShieldCheck;
      default:
        return Workflow;
    }
  };

  return (
    <div className="w-full">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Open Positions</span>
          <h3 className="mt-1 font-display text-xl font-bold dark:text-white dark:text-white text-slate-900">
            Find your next opportunity
          </h3>
        </div>
        <span className="rounded-xl border dark:border-cyan-500/30 dark:bg-cyan-500/10 px-3 py-1 text-xs font-extrabold dark:text-cyan-300">
          {careerRoles.length} Roles Active
        </span>
      </div>

      <div className="grid gap-3.5">
        {careerRoles.map((role) => {
          const Icon = getDeptIcon(role.department);

          return (
            <div
              key={role.id}
              className="group relative flex flex-col gap-4 rounded-2xl border dark:border-slate-800/80 dark:bg-slate-900/70 p-5 transition-all duration-300 hover:dark:border-cyan-500/40 hover:dark:bg-slate-900/90 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900/70 border-slate-200 bg-white"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl dark:bg-cyan-500/15 text-cyan-400">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-display text-base font-bold dark:text-white dark:text-white text-slate-900">
                    {role.title}
                  </h4>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs dark:text-slate-300 dark:text-slate-300 text-slate-600">
                    <span>{role.department}</span>
                    <span>•</span>
                    <span className="rounded dark:bg-cyan-500/15 px-2 py-0.5 font-semibold dark:text-cyan-300">
                      {role.type}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {role.arrangement}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-5 dark:text-slate-300 dark:text-slate-300 text-slate-600 line-clamp-2">
                    {role.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 sm:shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedRoleModal(role)}
                  className="inline-flex items-center gap-1.5 rounded-xl border dark:border-slate-700 dark:bg-slate-800/80 px-4 py-2 text-xs font-semibold dark:text-white transition-all hover:border-cyan-400 hover:text-cyan-400 dark:border-slate-700 border-slate-300 bg-slate-100 text-slate-800"
                >
                  <span>View Role</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                {onSelectRole ? (
                  <button
                    type="button"
                    onClick={() => onSelectRole(role.title)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold dark:text-white shadow-md transition-transform hover:scale-105"
                  >
                    <span>Apply</span>
                  </button>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      {/* Role Detail Modal */}
      {selectedRoleModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center dark:bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-3xl border dark:border-cyan-500/30 dark:bg-slate-900 p-6 shadow-2xl dark:bg-slate-900 bg-white border-slate-200">
            <button
              type="button"
              onClick={() => setSelectedRoleModal(null)}
              className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full dark:bg-slate-800 dark:text-slate-400 hover:dark:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="rounded-md dark:bg-cyan-500/15 px-2.5 py-1 text-xs font-bold dark:text-cyan-300">
              {selectedRoleModal.department}
            </span>
            <h3 className="mt-3 font-display text-xl font-bold dark:text-white dark:text-white text-slate-900">
              {selectedRoleModal.title}
            </h3>
            <p className="mt-1 text-xs dark:text-slate-300 dark:text-slate-300 text-slate-600">
              {selectedRoleModal.arrangement} · {selectedRoleModal.location} ({selectedRoleModal.type})
            </p>

            <p className="mt-4 text-sm leading-6 dark:text-slate-300 dark:text-slate-300 text-slate-600">
              {selectedRoleModal.summary}
            </p>

            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider dark:text-slate-400">Key Requirements & Skills</h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedRoleModal.skills.map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="rounded-lg border dark:border-cyan-500/20 dark:bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold dark:text-cyan-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t dark:border-slate-800 border-slate-200">
              <button
                type="button"
                onClick={() => setSelectedRoleModal(null)}
                className="rounded-xl px-4 py-2 text-xs font-semibold dark:text-slate-400 hover:dark:text-white"
              >
                Close
              </button>
              {onSelectRole ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelectRole(selectedRoleModal.title);
                    setSelectedRoleModal(null);
                  }}
                  className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold dark:text-white shadow-lg"
                >
                  Apply for this Role
                </button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
