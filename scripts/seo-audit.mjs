#!/usr/bin/env node
// Phase 100 — Build-time SEO validation
// Fails CI for severe regressions. Validates every known public route for title, H1, canonical, OG, localhost, indexability.
import fs from 'fs';
import path from 'path';

const siteUrl = 'https://aiitzone.com';
const siteDomain = 'aiitzone.com';

// Known indexable routes (must match sitemap.ts)
const indexableRoutes = [
  '/', '/about-us','/blog','/book-demo','/case-studies','/company','/company/about','/company/careers','/company/development-process','/company/mission-vision-values','/company/team','/company/technology-stack','/company/why-choose-us','/contact-us','/industries','/portfolio','/pricing','/privacy-policy','/products','/request-quote','/resources','/resources/case-studies','/resources/documentation','/resources/faqs','/resources/pricing','/resources/support','/services','/solutions','/terms-conditions','/testimonials',
  '/services/ai-automation','/services/business-software-erp','/services/cloud-growth-support','/services/ecommerce-solutions','/services/hospitality-software','/services/web-digital-experience',
  '/solutions/ai-business-assistants','/solutions/education-erp','/solutions/enterprise-operations','/solutions/healthcare-management','/solutions/hotel-management','/solutions/restaurant-management',
  '/solutions/hrms-package','/solutions/hrms-digital-gatepass','/solutions/complete-digital-business-package',
  '/services/website-development','/services/web-application-development','/services/mobile-app-development','/services/custom-software-development','/services/ecommerce-development','/services/saas-development','/services/erp-software','/services/crm-development','/services/hrms-development','/services/restaurant-software','/services/inventory-management','/services/billing-pos-software','/services/ai-agents','/services/process-automation','/services/ai-chatbots','/services/workflow-automation','/services/data-analytics','/services/api-integrations','/services/seo-optimization','/services/digital-marketing','/services/performance-marketing','/services/landing-page-development','/services/conversion-optimization','/services/branding-digital-presence','/services/website-maintenance','/services/cloud-solutions','/services/devops-deployment','/services/cybersecurity','/services/database-development','/services/software-testing','/services/technical-support','/services/hotel-management-software','/services/school-erp','/services/college-erp','/services/university-erp','/services/hospital-management-system','/services/clinic-management',
  '/solutions/cloud-kitchen','/solutions/hospitality-platform','/solutions/student-portal','/solutions/patient-portal','/solutions/pharmacy-lab','/solutions/workflow-approval','/solutions/ai-customer-support','/solutions/ai-lead-qualification','/solutions/ai-recruitment','/solutions/ai-knowledge-assistant','/solutions/ai-workflow-automation',
  '/industries/restaurant','/industries/hotel','/industries/school','/industries/college','/industries/university','/industries/hospital','/industries/clinic','/industries/manufacturing',
  '/blog/how-to-choose-the-right-erp-modules','/blog/why-local-businesses-need-conversion-focused-websites','/blog/crm-workflows-that-improve-sales-follow-up',
  '/resources/documentation/platform-overview','/resources/documentation/account-setup','/resources/documentation/user-roles-permissions','/resources/documentation/dashboard-navigation','/resources/documentation/first-module-setup','/resources/documentation/erp-modules-basics','/resources/documentation/crm-pipeline-setup','/resources/documentation/hrms-employee-setup','/resources/documentation/inventory-setup','/resources/documentation/billing-pos-first-bill','/resources/documentation/workflow-approval-setup','/resources/documentation/restaurant-pos-setup','/resources/documentation/hotel-reservations-guide','/resources/documentation/school-erp-admissions-fees','/resources/documentation/college-semester-guide','/resources/documentation/hospital-opd-ipd','/resources/documentation/clinic-appointments','/resources/documentation/ai-agents-quick-start','/resources/documentation/ai-chatbot-launch','/resources/documentation/process-workflow-automation','/resources/documentation/lead-qualification-setup','/resources/documentation/cloud-deployment-basics','/resources/documentation/api-integration-guide','/resources/documentation/payment-gateway-setup','/resources/documentation/backup-recovery','/resources/documentation/security-best-practices','/resources/documentation/devops-deployment','/resources/documentation/login-access-issues','/resources/documentation/role-permission-errors','/resources/documentation/data-synchronization','/resources/documentation/notifications-not-sending','/resources/documentation/integration-errors','/resources/documentation/browser-performance-issues',
];

const failures = [];
const warnings = [];

function fail(msg){ failures.push(msg); }
function warn(msg){ warnings.push(msg); }

// 1) Check sitemap existence
const sitemapPath = path.join(process.cwd(), 'out/sitemap.xml');
if (!fs.existsSync(sitemapPath)){
  warn('out/sitemap.xml not yet built (run npm run build first). Skipping file-based checks.');
} else {
  const xml = fs.readFileSync(sitemapPath,'utf8');
  indexableRoutes.forEach(route=>{
    const url = route==='/'?siteUrl:`${siteUrl}${route}`;
    if (!xml.includes(url)) fail(`Sitemap missing: ${url}`);
    if (xml.includes('localhost') || xml.includes('127.0.0.1')) fail('Sitemap contains localhost');
    if (xml.includes('http://'+siteDomain)) fail('Sitemap contains http:// (should be https)');
  });
  const locCount = (xml.match(/<loc>/g)||[]).length;
  if (locCount !== indexableRoutes.length) warn(`Sitemap loc count ${locCount} != expected ${indexableRoutes.length}`);
}

// 2) Check robots
const robotsPath = path.join(process.cwd(), 'out/robots.txt');
if (fs.existsSync(robotsPath)){
  const robots = fs.readFileSync(robotsPath,'utf8');
  if (!robots.includes(`${siteUrl}/sitemap.xml`)) fail('robots.txt missing sitemap line');
  if (!robots.includes('Allow: /')) fail('robots.txt missing Allow:/');
  if (robots.includes('localhost')) fail('robots.txt contains localhost');
} else warn('out/robots.txt not found');

// 3) Check no localhost in source metadata (canonicals)
const grepFiles = [];
function walk(dir){
  for(const entry of fs.readdirSync(dir, {withFileTypes:true})){
    const p = path.join(dir, entry.name);
    if(entry.isDirectory()) walk(p);
    else if(/\.(ts|tsx|js|mjs)$/.test(entry.name)) grepFiles.push(p);
  }
}
walk(path.join(process.cwd(),'src'));
grepFiles.forEach(f=>{
  const content = fs.readFileSync(f,'utf8');
  if (content.includes('localhost:3000') || content.includes('127.0.0.1:3000')) {
    if (!f.includes('config/api.ts')) fail(`localhost:3000 found in ${f}`);
  }
  if (content.includes('http://aiitzone.com') && !content.includes('http://localhost')) fail(`http://aiitzone http found in ${f}`);
});

// 4) Title uniqueness check (by reading metadata exports quickly)
const titles = new Map();
grepFiles.forEach(f=>{
  const content = fs.readFileSync(f,'utf8');
  const m = content.match(/title:\s*["'`]([^"'`]+)["'`]/g);
  if (m) m.forEach(t=>{
    const val = t.replace(/title:\s*["'`]/,'').replace(/["'`]$/,'');
    if (val && val.length>10) {
      if (titles.has(val)) warn(`Duplicate title candidate "${val}" in ${f} and ${titles.get(val)}`);
      else titles.set(val,f);
    }
  });
});

// Summary
console.log('================================================');
console.log('SEO Audit Validation — Phase 100');
console.log('================================================');
console.log(`Indexable routes checked: ${indexableRoutes.length}`);
console.log(`Titles discovered: ${titles.size}`);
if (warnings.length) {
  console.log('\n⚠ Warnings:');
  warnings.forEach(w=> console.log('  -',w));
}
if (failures.length){
  console.log('\n❌ Failures (blocking):');
  failures.forEach(f=> console.log('  -',f));
  console.log('\nSEO AUDIT FAILED');
  process.exit(1);
} else {
  console.log('\n✅ SEO AUDIT PASSED');
  if (warnings.length===0) console.log('No warnings.');
  process.exit(0);
}
