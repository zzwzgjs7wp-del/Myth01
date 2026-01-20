import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function CandidateApplicationsPage() {
  const session = await auth();
  const applications = session?.user?.id
    ? await prisma.application.findMany({
        where: { candidate: { userId: session.user.id } },
        include: { job: true, activities: true },
        orderBy: { createdAt: "desc" }
      })
    : [];

  return (
    <div className="section-pad space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Applications</h1>
        <p className="text-sm text-slate-600">
          Track your application status and messages.
        </p>
      </div>
      <div className="grid gap-4">
        {applications.map((app) => (
          <Card key={app.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">{app.job.title}</h2>
                <p className="text-sm text-slate-600">{app.job.location}</p>
              </div>
              <Badge>{app.stage}</Badge>
            </div>
            <div className="text-sm text-slate-600">
              Applied on {app.createdAt.toDateString()}
            </div>
            <div className="text-xs text-slate-500">
              Latest activity: {app.activities[0]?.type ?? "Application received"}
            </div>
          </Card>
        ))}
        {!applications.length && (
          <Card>
            <p className="text-sm text-slate-600">No applications yet.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
