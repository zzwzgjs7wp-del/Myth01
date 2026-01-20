import { prisma } from "@/lib/prisma";
import PipelineBoard from "@/components/recruiter/pipeline-board";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function RecruiterJobPage({ params }: { params: { id: string } }) {
  const job = await prisma.job.findUnique({
    where: { id: params.id },
    include: {
      applications: {
        include: { candidate: { include: { user: true } } }
      }
    }
  });

  if (!job) {
    return (
      <div className="section-pad">
        <h1 className="text-2xl font-semibold">Job not found</h1>
      </div>
    );
  }

  const applications = job.applications.map((app) => ({
    id: app.id,
    stage: app.stage,
    candidateName: app.candidate.user.name ?? "Candidate",
    candidateEmail: app.candidate.user.email
  }));

  return (
    <div className="section-pad space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">{job.title}</h1>
          <p className="text-sm text-slate-600">
            {job.location ?? "Flexible"} · {job.workMode} · {job.jobType}
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/recruiter">Back to dashboard</Link>
        </Button>
      </div>
      <PipelineBoard applications={applications} jobTitle={job.title} />
    </div>
  );
}
