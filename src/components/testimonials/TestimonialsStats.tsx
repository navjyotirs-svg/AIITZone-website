import { Users, Star, Globe, ShieldCheck } from "lucide-react";

const stats = [
  {
    id: "clients-served",
    value: "500+",
    label: "Clients Served",
    supportingText: "Across 15+ countries",
    icon: Users,
  },
  {
    id: "average-rating",
    value: "4.8",
    suffix: "/5",
    label: "Average Rating",
    supportingText: "Based on 120+ reviews",
    icon: Star,
  },
  {
    id: "industries",
    value: "25+",
    label: "Industries Covered",
    supportingText: "Diverse domain expertise",
    icon: Globe,
  },
  {
    id: "retention",
    value: "98%",
    label: "Client Retention",
    supportingText: "Long-term partnerships",
    icon: ShieldCheck,
  },
];

export function TestimonialsStats() {
  return (
    <div className="testimonial-stats mx-auto mb-8 max-w-[1200px] rounded-[18px] border border-slate-200 dark:border-cyan-900/40 bg-white dark:bg-[#0a1324] px-8 py-6 shadow-sm dark:shadow-[0_0_15px_rgba(0,0,0,0.3)]">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-200 dark:lg:divide-[#162e4a]">
        {stats.map((stat, i) => (
          <div key={stat.id} className={`flex items-center gap-5 ${i !== 0 ? 'lg:pl-8' : ''}`}>
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-slate-200 dark:border-[#162e4a] bg-slate-50 dark:bg-[#050b14]">
              <stat.icon className="h-6 w-6 text-cyan-600 dark:text-[#2fa6f0]" strokeWidth={1.5} />
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-3xl font-bold text-slate-900 dark:text-white tracking-wide">{stat.value}</span>
                {stat.suffix && <span className="text-xl font-medium text-slate-500 dark:text-slate-400">{stat.suffix}</span>}
              </div>
              <p className="mt-0.5 text-[14px] font-semibold text-slate-700 dark:text-slate-300">{stat.label}</p>
              <p className="mt-1 text-[12px] text-slate-500">{stat.supportingText}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
