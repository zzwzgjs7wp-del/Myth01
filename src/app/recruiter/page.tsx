import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";
import { Table, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default async function RecruiterDash({
  searchParams
}: {
  searchParams: { q?: string };
}) {
  const session = await auth();
  const query = searchParams.q?.trim() ?? "";
  const jobs = await prisma.job.findMany({ take: 5, orderBy: { postedAt: "desc" } });
  const candidates = await prisma.candidateProfile.findMany({
    where: query
      ? {
          OR: [
            { user: { name: { contains: query, mode: "insensitive" } } },
            { user: { email: { contains: query, mode: "insensitive" } } }
          ]
        }
      : undefined,
    include: { user: true },
    take: 5,
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="section-pad space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Recruiter Dashboard</h1>
        <p className="text-sm text-slate-600">
          {session?.user?.email} · role {(session?.user as { role?: string })?.role}
        </p>
      </div>

      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Active job pipelines</h2>
          <Button variant="outline" asChild>
            <Link href="/recruiter/jobs/new">Create job</Link>
          </Button>
        </div>
        <div className="grid gap-3">
          {jobs.map((job) => (
            <Link
              key={job.id}
              href={`/recruiter/jobs/${job.id}`}
              className="rounded-xl border border-slate-200 p-4 text-sm"
            >
              {job.title} · {job.location ?? "Flexible"}
            </Link>
          ))}
          {!jobs.length && <p className="text-sm text-slate-600">No jobs yet.</p>}
        </div>
      </Card>

      <Card className="space-y-4">
        <h2 className="text-lg font-semibold">Candidate CRM</h2>
        <form className="flex gap-2">
          <Input name="q" placeholder="Search candidates" defaultValue={query} />
          <Button type="submit" variant="outline">
            Search
          </Button>
        </form>
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Name</TableHeaderCell>
              <TableHeaderCell>Email</TableHeaderCell>
              <TableHeaderCell>Location</TableHeaderCell>
              <TableHeaderCell>Tags</TableHeaderCell>
            </TableRow>
          </TableHead>
          <tbody>
            {candidates.map((candidate) => (
              <TableRow key={candidate.id}>
                <TableCell>{candidate.user.name ?? "Candidate"}</TableCell>
                <TableCell>{candidate.user.email}</TableCell>
                <TableCell>{candidate.location ?? "—"}</TableCell>
                <TableCell>{candidate.tags?.join(", ") || "—"}</TableCell>
              </TableRow>
            ))}
            {!candidates.length && (
              <TableRow>
                <TableCell colSpan={4}>No candidates yet.</TableCell>
              </TableRow>
            )}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}
