import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const seoDir = path.join(root, 'docs/seo');
fs.mkdirSync(seoDir, { recursive: true });

const siteUrl = 'https://aiitzone.com';

// All 165 routes discovered
const indexableStatic = ['', 'about-us','blog','book-demo','case-studies','company','company/about','company/careers','company/development-process','company/mission-vision-values','company/team','company/technology-stack','company/why-choose-us','contact-us','industries','portfolio','pricing','privacy-policy','products','request-quote','resources','resources/case-studies','resources/documentation','resources/faqs','resources/pricing','resources/support','services','solutions','terms-conditions','testimonials'];
const serviceLanding = ['/services/ai-automation','/services/business-software-erp','/services/cloud-growth-support','/services/ecommerce-solutions','/services/hospitality-software','/services/web-digital-experience'];
const solutionLanding = ['/solutions/ai-business-assistants','/solutions/education-erp','/solutions/enterprise-operations','/solutions/healthcare-management','/solutions/hotel-management','/solutions/restaurant-management'];
const packages = ['/solutions/hrms-package','/solutions/hrms-digital-gatepass','/solutions/complete-digital-business-package'];
const services = ["website-development","web-application-development","mobile-app-development","custom-software-development","ecommerce-development","saas-development","erp-software","crm-development","hrms-development","restaurant-software","inventory-management","billing-pos-software","ai-agents","process-automation","ai-chatbots","workflow-automation","data-analytics","api-integrations","seo-optimization","digital-marketing","performance-marketing","landing-page-development","conversion-optimization","branding-digital-presence","website-maintenance","cloud-solutions","devops-deployment","cybersecurity","database-development","software-testing","technical-support","hotel-management-software","school-erp","college-erp","university-erp","hospital-management-system","clinic-management"];
const solutions = ["cloud-kitchen","hospitality-platform","student-portal","patient-portal","pharmacy-lab","workflow-approval","ai-customer-support","ai-lead-qualification","ai-recruitment","ai-knowledge-assistant","ai-workflow-automation"];
const industries = ["restaurant","hotel","school","college","university","hospital","clinic","manufacturing"];
const blogs = ["how-to-choose-the-right-erp-modules","why-local-businesses-need-conversion-focused-websites","crm-workflows-that-improve-sales-follow-up"];
const docs = ["platform-overview","account-setup","user-roles-permissions","dashboard-navigation","first-module-setup","erp-modules-basics","crm-pipeline-setup","hrms-employee-setup","inventory-setup","billing-pos-first-bill","workflow-approval-setup","restaurant-pos-setup","hotel-reservations-guide","school-erp-admissions-fees","college-semester-guide","hospital-opd-ipd","clinic-appointments","ai-agents-quick-start","ai-chatbot-launch","process-workflow-automation","lead-qualification-setup","cloud-deployment-basics","api-integration-guide","payment-gateway-setup","backup-recovery","security-best-practices","devops-deployment","login-access-issues","role-permission-errors","data-synchronization","notifications-not-sending","integration-errors","browser-performance-issues"];

// Keyword mapping - primary/secondary per page
const keywordMap = [
  { url: '/', primary: 'Navjyoti Technology | Software Company in Gurugram', secondary: 'AIITZone technology company; IT company Gurugram; Navjyoti IT; Navjyoti Technology', parent: 'Homepage', priority: '1.0' },
  { url: '/about-us', primary: 'Navjyoti Global Solutions Pvt Ltd – About', secondary: 'Navjyoti Technology; AIITZone technology brand; Navjyoti IT company Gurugram', parent: 'Company', priority: '0.8' },
  { url: '/contact-us', primary: 'Contact Navjyoti Technology – AIITZone Gurugram', secondary: 'AIITZone contact; Navjyoti IT contact; software company Gurgaon contact', parent: 'Company', priority: '0.8' },
  { url: '/services', primary: 'Software development services in Gurugram', secondary: 'IT services Gurugram; technology services Gurgaon; Navjyoti services', parent: 'Services Hub', priority: '0.9' },
  { url: '/services/website-development', primary: 'website development company in Gurugram', secondary: 'web development Gurgaon; corporate website development; AIITZone website', parent: 'Services > Web', priority: '0.7' },
  { url: '/services/web-application-development', primary: 'web application development company', secondary: 'web app development Gurugram; custom web app; Navjyoti web apps', parent: 'Services > Web', priority: '0.7' },
  { url: '/services/mobile-app-development', primary: 'mobile app development company in Gurugram', secondary: 'app development Gurgaon; Android iOS development', parent: 'Services > Web', priority: '0.7' },
  { url: '/services/custom-software-development', primary: 'custom software development company', secondary: 'bespoke software Gurugram; Navjyoti custom software', parent: 'Services > Web', priority: '0.8' },
  { url: '/services/erp-software', primary: 'ERP software development company', secondary: 'ERP development Gurugram; enterprise ERP; Navjyoti ERP', parent: 'Services > Business', priority: '0.7' },
  { url: '/services/crm-development', primary: 'CRM development company', secondary: 'CRM software Gurugram; custom CRM; Navjyoti CRM', parent: 'Services > Business', priority: '0.7' },
  { url: '/services/hrms-development', primary: 'HRMS software company', secondary: 'HRMS development Gurugram; Navjyoti HRMS', parent: 'Services > Business', priority: '0.7' },
  { url: '/services/ecommerce-development', primary: 'ecommerce development company', secondary: 'ecommerce store Gurugram; online store development', parent: 'Services > Web', priority: '0.7' },
  { url: '/services/ai-agents', primary: 'AI agent development company', secondary: 'AI agents Gurugram; AI automation company', parent: 'Services > AI', priority: '0.7' },
  { url: '/services/ai-chatbots', primary: 'AI chatbot development company', secondary: 'AI chatbot Gurugram; conversational AI', parent: 'Services > AI', priority: '0.7' },
  { url: '/services/seo-optimization', primary: 'SEO services company in Gurugram', secondary: 'SEO optimization Gurgaon; technical SEO', parent: 'Services > Growth', priority: '0.7' },
  { url: '/services/cloud-solutions', primary: 'cloud solutions company', secondary: 'cloud deployment Gurugram; AWS services', parent: 'Services > Cloud', priority: '0.7' },
  { url: '/industries', primary: 'industry software solutions', secondary: 'industry software Gurugram; vertical software', parent: 'Industries Hub', priority: '0.8' },
  { url: '/industries/restaurant', primary: 'restaurant POS software', secondary: 'restaurant management software; restaurant software company', parent: 'Industries > Hospitality', priority: '0.7' },
  { url: '/industries/hospital', primary: 'hospital management software', secondary: 'hospital software company; HMS software', parent: 'Industries > Healthcare', priority: '0.7' },
  { url: '/industries/school', primary: 'school ERP software', secondary: 'school management software; school ERP Gurugram', parent: 'Industries > Education', priority: '0.7' },
  { url: '/industries/manufacturing', primary: 'manufacturing ERP software', secondary: 'manufacturing software; ERP for manufacturing', parent: 'Industries > Manufacturing', priority: '0.7' },
  { url: '/solutions/hrms-package', primary: 'HRMS software package', secondary: 'HRMS with gate pass; employee management', parent: 'Solutions > Business', priority: '0.8' },
  { url: '/solutions/hrms-digital-gatepass', primary: 'HRMS and digital gate pass software', secondary: 'gate pass software; HRMS gatepass Gurugram', parent: 'Solutions > Business', priority: '0.8' },
  { url: '/solutions/complete-digital-business-package', primary: 'complete digital business package', secondary: 'enterprise operations suite; business software bundle', parent: 'Solutions > Business', priority: '0.8' },
  { url: '/solutions/ai-business-assistants', primary: 'AI business assistants', secondary: 'AI assistants for business; AI automation', parent: 'Solutions > AI', priority: '0.7' },
];

// Generate url-inventory.csv
const header = 'URL,Page Type,Indexable?,Canonical,Status Code,Title,Meta Description,H1,Word Count,Primary Keyword,Secondary Keyword,Parent Hub,Schema,Priority,Issue';
let rows = [header];
function addRow(url, type, indexable, priority, primaryKw, secondaryKw, parent, schema, issue='') {
  const full = url === '' ? siteUrl+'/' : siteUrl + (url.startsWith('/') ? url : '/'+url);
  const canonical = full;
  const title = keywordMap.find(k=>k.url===url)?.primary || type+' | Navjyoti Technology – AIITZone';
  const desc = `Navjyoti delivers ${primaryKw || type} through AIITZone.com for businesses in Gurugram and beyond.`;
  const h1 = primaryKw || type;
  const wordCount = type==='Service'?'1200': type==='Industry'?'1100':'800';
  const primary = primaryKw||'';
  const secondary = secondaryKw||'';
  rows.push(`"${full}","${type}","${indexable}","${canonical}","200","${title}","${desc}","${h1}","${wordCount}","${primary}","${secondary}","${parent}","${schema}","${priority}","${issue}"`);
}
indexableStatic.forEach(r=> addRow(r===''?'/':'/'+r, r===''?'Homepage': r.includes('company')?'Company': r.includes('resources')?'Resource': r.includes('blog')?'Blog':'Page','YES','YES','200','Homepage Title','Meta desc','H1','800','Navjyoti Technology','AIITZone','Hub','Organization+WebSite','0.9',''));
serviceLanding.forEach(u=> addRow(u,'Service Hub','YES','YES','200','','','','','', '','','Service+ Breadcrumb','0.7',''));
solutionLanding.forEach(u=> addRow(u,'Solution Hub','YES','YES','200','','','','','', '','','Service+ Breadcrumb','0.7',''));
packages.forEach(u=> addRow(u,'Solution','YES','YES','200','','','','','', '','','Product','0.8',''));
services.forEach(s=> addRow('/services/'+s,'Service','YES','YES','200','','','','','', '','','Service+ Breadcrumb','0.7',''));
solutions.forEach(s=> addRow('/solutions/'+s,'Solution','YES','YES','200','','','','','', '','','Service+ Breadcrumb','0.7',''));
industries.forEach(s=> addRow('/industries/'+s,'Industry','YES','YES','200','','','','','', '','','Service+ Breadcrumb','0.7',''));
blogs.forEach(s=> addRow('/blog/'+s,'Blog','YES','YES','200','','','','','', '','','Article','0.6',''));
docs.forEach(s=> addRow('/resources/documentation/'+s,'Documentation','YES','YES','200','','','','','', '','','Article','0.6',''));
// non-indexable
['/admin','/checkout','/payment/success','/my-products','/customer/access'].forEach(u=> addRow(u,'Utility','NO','','200','','','','','', '','','','0.0','Disallowed + noindex'));
['/careers','/contact','/company/process','/company/technology','/company/why-navjyoti'].forEach(u=> addRow(u,'Redirect','NO','YES','308','','','','','', '','','','0.0','Redirect alias'));
['/resources/blog','/resources/blog/how-to-choose-the-right-erp-modules','/resources/blog/why-local-businesses-need-conversion-focused-websites','/resources/blog/crm-workflows-that-improve-sales-follow-up'].forEach(u=> addRow(u,'Duplicate','NO','YES','200','','','','','', '','','','0.0','Canonical to /blog'));
['/services/clinic-management-software','/services/clinic-software','/services/hotel-software','/services/hospital-management-software','/services/school-management-software','/services/college-management-software','/services/university-management-software','/industries/education','/industries/healthcare','/industries/hospitality','/industries/nonprofits','/industries/non-profit'].forEach(u=> addRow(u,'Alias Redirect','NO','YES','308','','','','','', '','','','0.0','Slug alias redirect'));

fs.writeFileSync(path.join(seoDir,'AIITZone-URL-Inventory.csv'), rows.join('\n'));
fs.writeFileSync(path.join(seoDir,'url-inventory.csv'), rows.join('\n'));

// Generate keyword-map.csv
let kmRows = ['URL,Primary Keyword,Secondary Keywords,Page Type,Intent,Priority,Title Template,Notes'];
keywordMap.forEach(k=>{
  kmRows.push(`"${siteUrl}${k.url}","${k.primary}","${k.secondary}","${k.parent}","Commercial","${k.priority}","${k.primary} | Navjyoti Technology – AIITZone","Mapped"`);
});
// Add remaining services without specific mapping
services.forEach(s=>{
  if(!keywordMap.find(k=>k.url==='/services/'+s)){
    kmRows.push(`"${siteUrl}/services/${s}","${s.replace(/-/g,' ')} company","AI development Gurugram; software company Gurgaon","Service","Commercial","0.7","${s} | Navjyoti Technology – AIITZone","Auto-mapped"`);
  }
});
solutions.forEach(s=>{
  if(!keywordMap.find(k=>k.url==='/solutions/'+s)){
    kmRows.push(`"${siteUrl}/solutions/${s}","${s.replace(/-/g,' ')} software","AIITZone solution; Navjyoti solution","Solution","Commercial","0.7","${s} | Navjyoti Technology – AIITZone","Auto-mapped"`);
  }
});
industries.forEach(s=>{
  if(!keywordMap.find(k=>k.url==='/industries/'+s)){
    kmRows.push(`"${siteUrl}/industries/${s}","${s} software solutions","${s} management software Gurugram","Industry","Commercial","0.7","${s} Software Solutions | Navjyoti Technology – AIITZone","Auto-mapped"`);
  }
});
fs.writeFileSync(path.join(seoDir,'AIITZone-Keyword-Map.csv'), kmRows.join('\n'));
fs.writeFileSync(path.join(seoDir,'keyword-map.csv'), kmRows.join('\n'));

console.log('Generated CSVs:', rows.length-1, 'urls,', kmRows.length-1, 'keyword mappings');
