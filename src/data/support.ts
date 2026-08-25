import { landingServices } from "./siteData";

export type SupportRequestType = {
  id: string;
  label: string;
  helper: string;
};

export type SupportPriority = {
  id: string;
  label: string;
  helper: string;
};

export type SupportProduct = {
  value: string;
  label: string;
};

export type SupportWorkflowStep = {
  id: string;
  title: string;
  description: string;
};

export type SupportExpectation = {
  title: string;
  description: string;
};

export type SupportQuickAction = {
  title: string;
  description: string;
  href: string;
  iconName: string;
};

export const supportRequestTypes: SupportRequestType[] = [
  { id: "bug", label: "Bug or technical issue", helper: "Something is not working as expected." },
  { id: "how-to", label: "How-to / guidance", helper: "Help using a feature or completing a task." },
  { id: "feature", label: "Feature request", helper: "Suggest something new or improved." },
  { id: "billing", label: "Billing or subscription", helper: "Invoices, renewals, upgrades or changes." },
  { id: "other", label: "Something else", helper: "Any other question for our team." },
];

export const supportPriorities: SupportPriority[] = [
  { id: "low", label: "Low", helper: "Minor, no deadlines affected." },
  { id: "medium", label: "Medium", helper: "Blocking a task but not urgent." },
  { id: "high", label: "High", helper: "Affecting a business operation now." },
  { id: "critical", label: "Critical", helper: "System down or data at risk." },
];

export const supportProducts: SupportProduct[] = [
  ...landingServices.map((service) => ({ value: service.title, label: service.title })),
  { value: "Website / Web Application", label: "Website / Web Application" },
  { value: "Other / Not sure", label: "Other / Not sure" },
];

export const supportWorkflowSteps: SupportWorkflowStep[] = [
  {
    id: "receive",
    title: "We receive & triage",
    description:
      "Your request is logged with a ticket number and routed to the right team based on the product, type and priority you selected.",
  },
  {
    id: "diagnose",
    title: "We diagnose",
    description:
      "Our engineers reproduce the issue, review logs or guide you through setup steps. Complex cases get a dedicated owner.",
  },
  {
    id: "resolve",
    title: "We resolve & verify",
    description:
      "The fix or answer is delivered, and we confirm with you that everything works before closing the ticket.",
  },
  {
    id: "followup",
    title: "We follow up",
    description:
      "Closed tickets stay in your history, and critical issues get a follow-up check so they do not come back.",
  },
];

export const supportExpectations: SupportExpectation[] = [
  {
    title: "Clear communication",
    description:
      "You get a ticket number, a real owner, and progress updates — never a silent inbox.",
  },
  {
    title: "Honest answers",
    description:
      "If something needs a change or extra time, we tell you plainly instead of guessing.",
  },
  {
    title: "Recorded history",
    description:
      "Every interaction links to the same account, so you never repeat your story.",
  },
  {
    title: "Fast, measured response",
    description:
      "We track response times and use them to improve, not just as a headline number.",
  },
];
