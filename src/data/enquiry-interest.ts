export const interests = ["Retail & Showrooms", "Modern Offices", "Co-working Spaces", "Premium Corporate Offices", "General Commercial Enquiry"] as const;
export type Interest = (typeof interests)[number];

const slugs = {
  "Retail & Showrooms": "retail-showrooms",
  "Modern Offices": "modern-offices",
  "Co-working Spaces": "coworking-spaces",
  "Premium Corporate Offices": "premium-corporate-offices",
  "General Commercial Enquiry": "general-commercial-enquiry",
} satisfies Record<Interest, string>;

export function enquiryHref(interest: Interest) {
  return "/enquiry?interest=" + slugs[interest];
}

export function parseInterest(value: string | string[] | undefined): Interest | "" {
  return interests.find((interest) => slugs[interest] === value) ?? "";
}
