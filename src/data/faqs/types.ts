export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export type FAQCategory = {
  id: string;
  label: string;
  items: FAQItem[];
};

export type FAQSectionData = {
  eyebrow: string;
  title: string;
  description: string;
  categories: FAQCategory[];
};
