import type { Metadata } from "next";

import { RouteContent } from "@/components/layout/route-content";
import { Enquiry } from "@/components/sections/enquiry";
import { parseInterest } from "@/data/enquiry-interest";

export const metadata: Metadata = { title: "Property Enquiry | Dattachhatra Commercial Tower" };

export default async function EnquiryPage({ searchParams }: { searchParams: Promise<{ interest?: string | string[] }> }) {
  const { interest } = await searchParams;
  return <RouteContent>
    <Enquiry initialInterest={parseInterest(interest)} />
  </RouteContent>;
}
