import { Mail, Phone } from "lucide-react";
import { ThemeAwareNavjyotiLogo } from "@/components/ThemeAwareNavjyotiLogo";
import { OptimizedLink } from "@/components/OptimizedLink";
import { SocialMediaLinks } from "@/components/social/SocialMediaLinks";
import { companyMenu } from "@/data/navigation/companyMenu";
import { resourcesMenu } from "@/data/navigation/resourcesMenu";
import { servicesMenu } from "@/data/navigation/servicesMenu";
import { solutionsMenu } from "@/data/navigation/solutionsMenu";
import { industryNavigation } from "@/data/industries/industryNavigation";
import { company } from "@/data/siteData";

const companyLinks = companyMenu.items.map((item) => ({ label: item.label, href: item.href }));
const servicesLinks = (servicesMenu.groups ?? [])
  .flatMap((group) => group.items)
  .filter((item) => item.href !== "/services")
  .slice(0, 8)
  .map((item) => ({ label: item.label, href: item.href }));
const solutionsLinks = (solutionsMenu.groups ?? [])
  .flatMap((group) => group.items)
  .slice(0, 8)
  .map((item) => ({ label: item.label, href: item.href }));
const industriesLinks = industryNavigation.map((item) => ({
  label: item.title,
  href: item.href,
}));
const resourcesLinks = resourcesMenu.items.map((item) => ({ label: item.label, href: item.href }));

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--surface-primary)] py-12 dark:border-white/10 dark:bg-ink">
      <div className="section-shell grid gap-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1fr]">
        <div className="min-w-0">
          <ThemeAwareNavjyotiLogo variant="footer" className="mb-4" />
          <p className="text-sm font-semibold text-[var(--text-primary)] dark:text-white">Navjyoti — Enterprise Software, AI &amp; Digital Solutions</p>
          <p className="mt-1 text-sm text-[var(--text-muted)] dark:text-slate-400">Technology platform: <span className="font-semibold text-[var(--accent-secondary)]">AIITZone.com</span> — A technology initiative of Navjyoti Global Solutions Pvt. Ltd.</p>
          <p className="mt-2 text-sm text-[var(--text-muted)] dark:text-slate-400">{company.mission} Serving Gurugram (Gurgaon), Delhi NCR and India.</p>
          <div className="mt-4 space-y-3 text-sm text-[var(--text-secondary)] dark:text-slate-300">

            <p className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" /> {company.phone}</p>
            <p className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" /> {company.email}</p>
            <p className="text-xs text-[var(--text-muted)]">Gurugram, Haryana, India — 122003</p>
          </div>
          <SocialMediaLinks />
        </div>

        <FooterColumn title="Company" links={companyLinks} />
        <FooterColumn title="Services" links={servicesLinks} />
        <FooterColumn title="Solutions" links={solutionsLinks} />
        <FooterColumn title="Industries" links={industriesLinks} />
        <FooterColumn
          title="Resources"
          links={[
            ...resourcesLinks,
            { label: "Privacy Policy", href: "/privacy-policy" },
            { label: "Terms & Conditions", href: "/terms-conditions" },
          ]}
        />
      </div>
      <div className="section-shell mt-10 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 text-sm text-[var(--text-muted)] dark:border-white/10 dark:text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Navjyoti Global Solutions Pvt. Ltd. — Technology platform: AIITZone.com. All rights reserved.</p>
        <p className="text-xs">AIITZone is Navjyoti&apos;s dedicated technology and digital solutions platform.</p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-[0.16em] text-[var(--text-primary)] dark:text-white">
        {title}
      </h3>
      <ul className="space-y-2 text-sm text-[var(--text-secondary)] dark:text-slate-300">
        {links.map((link) => (
          <li key={`${title}-${link.href}`}>
            <OptimizedLink href={link.href} className="hover:text-[var(--accent-primary)]">
              {link.label}
            </OptimizedLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
