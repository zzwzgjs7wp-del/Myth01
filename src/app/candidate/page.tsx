import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";
import JobAlertForm from "@/components/candidate/job-alert-form";
import { Button } from "@/components/ui/button";

export default async function CandidateDash() {
  const session = await auth();
  const profile = session?.user?.id
    ? await prisma.candidateProfile.findUnique({
        where: { userId: session.user.id },
        include: {
          applications: { include: { job: true }, orderBy: { createdAt: "desc" } },
          alerts: true
        }
      })
    : null;

  return (
    <div className="section-pad space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Candidate Dashboard</h1>
          <p className="text-sm text-slate-600">
            Welcome back {session?.user?.name ?? session?.user?.email}
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link href="/candidate/profile">Edit profile</Link>
          </Button>
          <Button asChild>
            <Link href="/jobs">Browse jobs</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-3">
          <h2 className="text-lg font-semibold">Recent applications</h2>
          <div className="space-y-2 text-sm text-slate-600">
            {profile?.applications?.length ? (
              profile.applications.slice(0, 4).map((app) => (
                <div key={app.id} className="flex justify-between">
                  <span>{app.job.title}</span>
                  <span className="text-slate-500">{app.stage}</span>
                </div>
              ))
            ) : (
              <p>No applications yet. Start with the job board.</p>
            )}
          </div>
          <Link href="/candidate/applications" className="text-sm text-brand-600">
            View all applications →
          </Link>
        </Card>

        <Card className="space-y-3">
          <h2 className="text-lg font-semibold">Job alerts</h2>
          <p className="text-sm text-slate-600">
            Alerts active: {profile?.alerts.length ?? 0}
          </p>
          <JobAlertForm />
        </Card>
      </div>
    </div>
  );
}
