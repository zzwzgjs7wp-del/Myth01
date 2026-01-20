import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { SaveJobButton } from "@/components/jobs/save-job-button";

export default async function JobDetail({
  params
}: {
  params: { slug: string };
}) {
  const job = await prisma.job.findUnique({
    where: { slug: params.slug },
    include: { company: true }
  });
  if (!job || !job.isActive) return notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.postedAt.toISOString(),
    employmentType: job.jobType.replace("_", " "),
    hiringOrganization: {
      "@type": "Organization",
      name: job.company?.name ?? "RecruitCo"
    },
    jobLocationType: job.workMode,
    applicantLocationRequirements: job.location ?? "Remote",
    baseSalary: job.salaryMin
      ? {
          "@type": "MonetaryAmount",
          currency: "USD",
          value: {
            "@type": "QuantitativeValue",
            minValue: job.salaryMin,
            maxValue: job.salaryMax ?? job.salaryMin,
            unitText: "YEAR"
          }
        }
      : undefined
  };

  return (
    <section className="section-pad space-y-6">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">{job.title}</h1>
        <p className="text-sm text-slate-600">
          {job.company?.name ?? "RecruitCo"} · {job.location ?? "Flexible"} ·{" "}
          {job.workMode} · {job.jobType.replace("_", " ")}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href={`/candidate/apply?job=${job.id}`}>Apply now</Link>
          </Button>
          <SaveJobButton jobId={job.id} />
          <Button variant="ghost" asChild>
            <Link href="/jobs">Back to jobs</Link>
          </Button>
        </div>
      </div>
      <div className="rounded-2xl border border-slate-200 p-6 text-sm text-slate-700 whitespace-pre-wrap">
        {job.description}
      </div>
    </section>
  );
}
