import { Zap, Users, Puzzle, ShieldCheck, Award, Lock, UserCheck } from "lucide-react";
import { LeadFormLoader } from "@/components/LeadFormLoader";
import { MotionSection } from "@/components/MotionSection";

export function ProjectEstimateSection() {
  return (
    <MotionSection className="bg-white pt-12 pb-20 dark:bg-[#06172c]">
      <div className="section-shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">

        {/* Left Column - Value Proposition */}
        <div className="flex flex-col justify-center">
          <div className="mb-8">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#00a4ef] dark:text-[#2ca4ff]">
              Project Estimate
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Plan your software <br className="hidden sm:block" />
              project with clarity
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Share your requirements and get expert guidance on the right solution, technology, and approach—tailored to your goals.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Card 1 */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50 p-6 transition-all hover:border-[#00a4ef]/50 dark:border-white/5 dark:bg-white/5 dark:hover:border-[#2ca4ff]/30 dark:hover:bg-white/[0.07]">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#00a4ef]/10 text-[#00a4ef] dark:bg-[#2ca4ff]/10 dark:text-[#2ca4ff]">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                Fast response
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                We respond quickly and keep your project moving forward without delays.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50 p-6 transition-all hover:border-[#00a4ef]/50 dark:border-white/5 dark:bg-white/5 dark:hover:border-[#2ca4ff]/30 dark:hover:bg-white/[0.07]">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#00a4ef]/10 text-[#00a4ef] dark:bg-[#2ca4ff]/10 dark:text-[#2ca4ff]">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                Practical consultation
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Get clear, actionable advice from experienced consultants who understand real business.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50 p-6 transition-all hover:border-[#00a4ef]/50 dark:border-white/5 dark:bg-white/5 dark:hover:border-[#2ca4ff]/30 dark:hover:bg-white/[0.07]">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#00a4ef]/10 text-[#00a4ef] dark:bg-[#2ca4ff]/10 dark:text-[#2ca4ff]">
                <Puzzle className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                Industry-fit solutions
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Solutions designed around your industry, workflows, and long-term growth.
              </p>
            </div>

            {/* Card 4 */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50 p-6 transition-all hover:border-[#00a4ef]/50 dark:border-white/5 dark:bg-white/5 dark:hover:border-[#2ca4ff]/30 dark:hover:bg-white/[0.07]">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#00a4ef]/10 text-[#00a4ef] dark:bg-[#2ca4ff]/10 dark:text-[#2ca4ff]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                Transparent scope
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Clear scope, timelines, and estimates—no surprises, just confidence.
              </p>
            </div>
          </div>

          {/* Trust Bar */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-white/5 dark:bg-white/[0.02]">
            <div className="flex flex-wrap items-center justify-between gap-y-4 sm:gap-4 lg:grid lg:grid-cols-4 xl:flex xl:flex-row">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 shrink-0 text-slate-400 dark:text-slate-500" />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  <strong className="block text-slate-900 dark:text-white">Trusted by 200+</strong>
                  Businesses
                </span>
              </div>
              <div className="hidden h-8 w-px bg-slate-200 lg:block dark:bg-white/10" />
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 shrink-0 text-slate-400 dark:text-slate-500" />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  <strong className="block text-slate-900 dark:text-white">10+ Years</strong>
                  of Experience
                </span>
              </div>
              <div className="hidden h-8 w-px bg-slate-200 lg:block dark:bg-white/10" />
              <div className="flex items-center gap-2">
                <UserCheck className="h-5 w-5 shrink-0 text-slate-400 dark:text-slate-500" />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  <strong className="block text-slate-900 dark:text-white">Domain Experts</strong>
                  Across Industries
                </span>
              </div>
              <div className="hidden h-8 w-px bg-slate-200 lg:block dark:bg-white/10" />
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5 shrink-0 text-slate-400 dark:text-slate-500" />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  <strong className="block text-slate-900 dark:text-white">Confidential &</strong>
                  Secure Process
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8 dark:border-white/10 dark:bg-[#0a1b32] dark:shadow-none">
          <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Get a project estimate</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
            Share your requirement and receive a practical consultation path for your business.
          </p>
          <div className="mt-8">
            <LeadFormLoader source="homepage" />
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
