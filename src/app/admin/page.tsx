import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";

export default async function AdminDash() {
  const [users, jobs, applications, audits] = await Promise.all([
    prisma.user.count(),
    prisma.job.count(),
    prisma.application.count(),
    prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 5 })
  ]);

  return (
    <div className="section-pad space-y-6">
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <div className="text-sm text-slate-500">Users</div>
          <div className="text-2xl font-semibold">{users}</div>
        </Card>
        <Card>
          <div className="text-sm text-slate-500">Jobs</div>
          <div className="text-2xl font-semibold">{jobs}</div>
        </Card>
        <Card>
          <div className="text-sm text-slate-500">Applications</div>
          <div className="text-2xl font-semibold">{applications}</div>
        </Card>
      </div>

      <Card className="space-y-3">
        <h2 className="text-lg font-semibold">Recent audit activity</h2>
        <ul className="space-y-2 text-sm text-slate-600">
          {audits.map((audit) => (
            <li key={audit.id}>
              {audit.action} · {audit.createdAt.toDateString()}
            </li>
          ))}
          {!audits.length && <li>No audit activity yet.</li>}
        </ul>
      </Card>
    </div>
  );
}
