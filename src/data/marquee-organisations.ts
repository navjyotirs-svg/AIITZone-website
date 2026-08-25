export type MarqueeOrganisation = {
  id: string;
  name: string;
  shortName?: string;
  category:
    | "healthcare"
    | "restaurant"
    | "hospitality"
    | "education"
    | "manufacturing"
    | "retail"
    | "enterprise-software"
    | "it-services"
    | "bpo"
    | "association"
    | "business-services";
  logoLight: string;
  logoDark?: string;
  alt: string;
  website?: string;
  displayApproved: boolean;
  logoUsageApproved: boolean;
  relationshipVerified: boolean;
  logoClassName?: "logo--wide" | "logo--compact" | "logo--tall";
  brandColor?: string;
  brandColorDark?: string;
  brandGradient?: string;
  brandGradientDark?: string;
};

// Data list focused on tech, manufacturing, retail, and business services.
export const marqueeOrganisations: MarqueeOrganisation[] = [
  // Manufacturing and retail
  { id: "maruti-suzuki", name: "Maruti Suzuki", category: "manufacturing", logoLight: "/images/company-logos/maruti-suzuki.svg", alt: "Maruti Suzuki logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#0D2E68", brandGradient: "linear-gradient(90deg, #0D2E68, #E31837)", brandGradientDark: "linear-gradient(90deg, #60A5FA, #F87171)" },
  { id: "mahindra", name: "Mahindra", category: "manufacturing", logoLight: "/images/company-logos/mahindra.svg", alt: "Mahindra logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#E31837", brandGradient: "linear-gradient(90deg, #E31837, #FF5B6C)", brandGradientDark: "linear-gradient(90deg, #F87171, #FCA5A5)" },
  { id: "lnt", name: "Larsen & Toubro", category: "manufacturing", logoLight: "/images/company-logos/lnt.svg", alt: "Larsen & Toubro logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#0062A8", brandGradient: "linear-gradient(90deg, #0062A8, #00457A)", brandGradientDark: "linear-gradient(90deg, #60A5FA, #93C5FD)" },
  { id: "tata-steel", name: "Tata Steel", category: "manufacturing", logoLight: "/images/company-logos/tata-steel.svg", alt: "Tata Steel logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#005B9F", brandGradient: "linear-gradient(90deg, #005B9F, #003666)", brandGradientDark: "linear-gradient(90deg, #60A5FA, #93C5FD)" },
  { id: "hero", name: "Hero MotoCorp", category: "manufacturing", logoLight: "/images/company-logos/hero.svg", alt: "Hero MotoCorp logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#E31837", brandGradient: "linear-gradient(90deg, #E31837, #000000)", brandGradientDark: "linear-gradient(90deg, #F87171, #D1D5DB)" },
  { id: "reliance-retail", name: "Reliance Retail", category: "retail", logoLight: "/images/company-logos/reliance-retail.svg", alt: "Reliance Retail logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#005696", brandGradient: "linear-gradient(90deg, #005696, #00A650)", brandGradientDark: "linear-gradient(90deg, #60A5FA, #34D399)" },
  { id: "dmart", name: "DMart", category: "retail", logoLight: "/images/company-logos/dmart.svg", alt: "DMart logo", displayApproved: true, logoUsageApproved: true, relationshipVerified: false, brandColor: "#007A3B", brandGradient: "linear-gradient(90deg, #007A3B, #005226)", brandGradientDark: "linear-gradient(90deg, #34D399, #6EE7B7)" },
  { id: "croma", name: "Croma", category: "retail", logoLight: "/images/company-logos/croma.svg", alt: "Croma logo", displayApproved: true, logoUsageApproved: true, relationshipVerified: false, brandColor: "#00B4C5", brandGradient: "linear-gradient(90deg, #00B4C5, #008796)", brandGradientDark: "linear-gradient(90deg, #2DD4BF, #5EEAD4)" },

  // Enterprise software and IT
  { id: "sap", name: "SAP", category: "enterprise-software", logoLight: "/images/company-logos/sap.svg", alt: "SAP logo", displayApproved: true, logoUsageApproved: true, relationshipVerified: false, brandColor: "#008FD3", brandGradient: "linear-gradient(90deg, #008FD3, #004D7A)", brandGradientDark: "linear-gradient(90deg, #38BDF8, #7DD3FC)" },
  { id: "zoho", name: "Zoho", category: "enterprise-software", logoLight: "/images/company-logos/zoho.svg", alt: "Zoho logo", displayApproved: true, logoUsageApproved: true, relationshipVerified: false, brandColor: "#F0483E", brandGradient: "linear-gradient(90deg, #F0483E, #000000, #F3B700)", brandGradientDark: "linear-gradient(90deg, #F87171, #D1D5DB, #FDE047)" },
  { id: "microsoft", name: "Microsoft", category: "enterprise-software", logoLight: "/images/company-logos/microsoft.svg", alt: "Microsoft logo", displayApproved: true, logoUsageApproved: true, relationshipVerified: false, brandColor: "#737373", brandGradient: "linear-gradient(90deg, #F25022, #7FBA00, #00A4EF, #FFB900)", brandGradientDark: "linear-gradient(90deg, #FCA5A5, #BEF264, #7DD3FC, #FDE047)" },
  { id: "oracle", name: "Oracle", category: "enterprise-software", logoLight: "/images/company-logos/oracle.svg", alt: "Oracle logo", displayApproved: true, logoUsageApproved: true, relationshipVerified: false, brandColor: "#F80000", brandGradient: "linear-gradient(90deg, #F80000, #8F0000)", brandGradientDark: "linear-gradient(90deg, #F87171, #FCA5A5)" },
  { id: "salesforce", name: "Salesforce", category: "enterprise-software", logoLight: "/images/company-logos/salesforce.svg", alt: "Salesforce logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#00A1E0", brandGradient: "linear-gradient(90deg, #00A1E0, #005A82)", brandGradientDark: "linear-gradient(90deg, #38BDF8, #7DD3FC)" },
  { id: "freshworks", name: "Freshworks", category: "enterprise-software", logoLight: "/images/company-logos/freshworks.svg", alt: "Freshworks logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#F45B69", brandGradient: "linear-gradient(90deg, #F45B69, #D92334)", brandGradientDark: "linear-gradient(90deg, #FB7185, #FDA4AF)" },
  { id: "tcs", name: "Tata Consultancy Services", category: "it-services", logoLight: "/images/company-logos/tcs.svg", alt: "Tata Consultancy Services logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, logoClassName: "logo--wide", brandColor: "#3B5689", brandGradient: "linear-gradient(90deg, #3B5689, #1E2E4A)", brandGradientDark: "linear-gradient(90deg, #60A5FA, #93C5FD)" },
  { id: "infosys", name: "Infosys", category: "it-services", logoLight: "/images/company-logos/infosys.svg", alt: "Infosys logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#007CC3", brandGradient: "linear-gradient(90deg, #007CC3, #004D7A)", brandGradientDark: "linear-gradient(90deg, #38BDF8, #7DD3FC)" },
  { id: "wipro", name: "Wipro", category: "it-services", logoLight: "/images/company-logos/wipro.svg", alt: "Wipro logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#000000", brandGradient: "linear-gradient(90deg, #00539B, #D32027, #000000)", brandGradientDark: "linear-gradient(90deg, #60A5FA, #F87171, #F1F5F9)" },
  { id: "hcl", name: "HCLTech", category: "it-services", logoLight: "/images/company-logos/hcl.svg", alt: "HCLTech logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#005696", brandGradient: "linear-gradient(90deg, #005696, #003666)", brandGradientDark: "linear-gradient(90deg, #60A5FA, #93C5FD)" },
  { id: "tech-mahindra", name: "Tech Mahindra", category: "it-services", logoLight: "/images/company-logos/tech-mahindra.svg", alt: "Tech Mahindra logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#E31837", brandGradient: "linear-gradient(90deg, #E31837, #000000)", brandGradientDark: "linear-gradient(90deg, #F87171, #F3F4F6)" },
  { id: "cognizant", name: "Cognizant", category: "it-services", logoLight: "/images/company-logos/cognizant.svg", alt: "Cognizant logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#0033A0", brandGradient: "linear-gradient(90deg, #0033A0, #0088CE)", brandGradientDark: "linear-gradient(90deg, #60A5FA, #7DD3FC)" },

  // BPO and business services
  { id: "concentrix", name: "Concentrix", category: "bpo", logoLight: "/images/company-logos/concentrix.svg", alt: "Concentrix logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, logoClassName: "logo--wide", brandColor: "#000000", brandGradient: "linear-gradient(90deg, #111827, #374151)", brandGradientDark: "linear-gradient(90deg, #F1F5F9, #CBD5E1)" },
  { id: "genpact", name: "Genpact", category: "bpo", logoLight: "/images/company-logos/genpact.svg", alt: "Genpact logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#000000", brandGradient: "linear-gradient(90deg, #000000, #4B5563)", brandGradientDark: "linear-gradient(90deg, #F1F5F9, #94A3B8)" },
  { id: "teleperformance", name: "Teleperformance", category: "bpo", logoLight: "/images/company-logos/teleperformance.svg", alt: "Teleperformance logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, logoClassName: "logo--wide", brandColor: "#E60045", brandGradient: "linear-gradient(90deg, #E60045, #99002E)", brandGradientDark: "linear-gradient(90deg, #F87171, #FCA5A5)" },
  { id: "wns", name: "WNS", category: "bpo", logoLight: "/images/company-logos/wns.svg", alt: "WNS logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#00539B", brandGradient: "linear-gradient(90deg, #00539B, #00A6CA)", brandGradientDark: "linear-gradient(90deg, #60A5FA, #7DD3FC)" },
  { id: "exl", name: "EXL", category: "bpo", logoLight: "/images/company-logos/exl.svg", alt: "EXL logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#00AEEF", brandGradient: "linear-gradient(90deg, #00AEEF, #0077A3)", brandGradientDark: "linear-gradient(90deg, #38BDF8, #7DD3FC)" },
  { id: "firstsource", name: "Firstsource", category: "bpo", logoLight: "/images/company-logos/firstsource.svg", alt: "Firstsource logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#D32F2F", brandGradient: "linear-gradient(90deg, #D32F2F, #8E1F1F)", brandGradientDark: "linear-gradient(90deg, #F87171, #FCA5A5)" },
  { id: "compass-group", name: "Compass Group", category: "business-services", logoLight: "/images/company-logos/compass-group.svg", alt: "Compass Group logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, logoClassName: "logo--wide", brandColor: "#00558C", brandGradient: "linear-gradient(90deg, #00558C, #003355)", brandGradientDark: "linear-gradient(90deg, #60A5FA, #93C5FD)" },
  { id: "sodexo", name: "Sodexo", category: "business-services", logoLight: "/images/company-logos/sodexo.svg", alt: "Sodexo logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#E2001A", brandGradient: "linear-gradient(90deg, #E2001A, #990011)", brandGradientDark: "linear-gradient(90deg, #F87171, #FCA5A5)" },

  // Associations and startup ecosystem
  { id: "nasscom", name: "NASSCOM", category: "association", logoLight: "/images/company-logos/nasscom.svg", alt: "NASSCOM logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#003A70", brandGradient: "linear-gradient(90deg, #003A70, #00A650)", brandGradientDark: "linear-gradient(90deg, #60A5FA, #34D399)" },
  { id: "startup-india", name: "Startup India", category: "association", logoLight: "/images/company-logos/startup-india.svg", alt: "Startup India logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#F37021", brandGradient: "linear-gradient(90deg, #F37021, #00813B)", brandGradientDark: "linear-gradient(90deg, #FB923C, #34D399)" },
  { id: "digital-india", name: "Digital India", category: "association", logoLight: "/images/company-logos/digital-india.svg", alt: "Digital India logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#00529B", brandGradient: "linear-gradient(90deg, #F37021, #FFFFFF, #00813B)", brandGradientDark: "linear-gradient(90deg, #FB923C, #F3F4F6, #34D399)" },
  { id: "nsdc", name: "NSDC", category: "association", logoLight: "/images/company-logos/nsdc.svg", alt: "NSDC logo", displayApproved: true, logoUsageApproved: false, relationshipVerified: false, brandColor: "#F37021", brandGradient: "linear-gradient(90deg, #F37021, #00A650)", brandGradientDark: "linear-gradient(90deg, #FB923C, #34D399)" },
];
