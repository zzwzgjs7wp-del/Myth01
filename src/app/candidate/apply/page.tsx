import { prisma } from "@/lib/prisma";
import ApplyFlow from "@/components/candidate/apply-flow";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function ApplyPage({
  searchParams
}: {
  searchParams: { job?: string };
}) {
  const jobId = searchParams.job ?? "";
  const job = jobId
    ? await prisma.job.findUnique({ where: { id: jobId } })
    : null;

  if (!job) {
    return (
      <div className="section-pad space-y-4">
        <h1 className="text-2xl font-semibold">Application not found</h1>
        <p className="text-sm text-slate-600">
          Choose a job from the board to begin your application.
        </p>
        <Button asChild>
          <Link href="/jobs">View jobs</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="section-pad">
      <ApplyFlow jobId={job.id} jobTitle={job.title} />
    </div>
  );
}
