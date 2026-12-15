import { notFound } from "next/navigation";
import { CaseView } from "@/components/case-view";
import { getCaseStudy } from "@/content/cases";

type CaseModalPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CaseModalPage({ params }: CaseModalPageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  return <CaseView study={study} overlay />;
}
