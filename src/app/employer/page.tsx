import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";
import { Table, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";

export default async function EmployerDash() {
  const session = await auth();
  const employer = session?.user?.id
    ? await prisma.employerProfile.findUnique({
        where: { userId: session.user.id },
        include: { company: true }
      })
    : null;

  const jobs = employer?.companyId
    ? await prisma.job.findMany({
        where: { companyId: employer.companyId },
        include: { applications: { include: { candidate: { include: { user: true } } } } }
      })
    : [];

  return (
    <div className="section-pad space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Employer Dashboard</h1>
        <p className="text-sm text-slate-600">
          Company: {employer?.company?.name ?? "Unassigned"}
        </p>
      </div>

      <Card className="space-y-4">
        <h2 className="text-lg font-semibold">Job requisitions</h2>
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Role</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Candidates</TableHeaderCell>
            </TableRow>
          </TableHead>
          <tbody>
            {jobs.map((job) => (
              <TableRow key={job.id}>
                <TableCell>{job.title}</TableCell>
                <TableCell>{job.isActive ? "Open" : "Closed"}</TableCell>
                <TableCell>{job.applications.length}</TableCell>
              </TableRow>
            ))}
            {!jobs.length && (
              <TableRow>
                <TableCell colSpan={3}>No job requisitions yet.</TableCell>
              </TableRow>
            )}
          </tbody>
        </Table>
      </Card>

      <Card className="space-y-4">
        <h2 className="text-lg font-semibold">Submitted candidates</h2>
        <div className="space-y-3 text-sm text-slate-600">
          {jobs.flatMap((job) =>
            job.applications.map((app) => (
              <div key={app.id} className="flex justify-between">
                <span>
                  {app.candidate.user.name ?? "Candidate"} · {job.title}
                </span>
                <span>{app.stage}</span>
              </div>
            ))
          )}
          {!jobs.flatMap((job) => job.applications).length && (
            <p>No candidates submitted yet.</p>
          )}
        </div>
      </Card>
    </div>
  );
}
