import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { JobType, WorkMode } from "@prisma/client";

type SearchParams = Record<string, string | string[] | undefined>;

function normalizeParam(param: string | string[] | undefined) {
  return Array.isArray(param) ? param[0] : param;
}

export default async function JobsPage({ searchParams }: { searchParams: SearchParams }) {
  const keyword = normalizeParam(searchParams.keyword)?.trim() ?? "";
  const location = normalizeParam(searchParams.location)?.trim() ?? "";
  const workMode = normalizeParam(searchParams.workMode) as WorkMode | undefined;
  const jobType = normalizeParam(searchParams.jobType) as JobType | undefined;
  const industry = normalizeParam(searchParams.industry)?.trim() ?? "";
  const experience = normalizeParam(searchParams.experience)?.trim() ?? "";
  const minSalary = Number(normalizeParam(searchParams.minSalary) ?? 0) || undefined;
  const maxSalary = Number(normalizeParam(searchParams.maxSalary) ?? 0) || undefined;
  const datePosted = normalizeParam(searchParams.datePosted);

  const postedAfter =
    datePosted === "7d"
      ? new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      : datePosted === "30d"
        ? new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        : undefined;

  const jobs = await prisma.job.findMany({
    where: {
      isActive: true,
      ...(keyword
        ? {
            OR: [
              { title: { contains: keyword, mode: "insensitive" } },
              { description: { contains: keyword, mode: "insensitive" } }
            ]
          }
        : {}),
      ...(location ? { location: { contains: location, mode: "insensitive" } } : {}),
      ...(workMode ? { workMode } : {}),
      ...(jobType ? { jobType } : {}),
      ...(industry ? { industry: { contains: industry, mode: "insensitive" } } : {}),
      ...(experience ? { experience: { contains: experience, mode: "insensitive" } } : {}),
      ...(minSalary ? { salaryMin: { gte: minSalary } } : {}),
      ...(maxSalary ? { salaryMax: { lte: maxSalary } } : {}),
      ...(postedAfter ? { postedAt: { gte: postedAfter } } : {})
    },
    orderBy: { postedAt: "desc" },
    take: 50
  });

  return (
    <section className="section-pad space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold">Job Board</h1>
        <p className="text-slate-600">
          Search open roles across industries with filters for location, salary,
          and work mode.
        </p>
      </div>

      <form className="grid gap-4 rounded-2xl border border-slate-200 p-4 md:grid-cols-4">
        <Input name="keyword" placeholder="Keyword" defaultValue={keyword} />
        <Input name="location" placeholder="Location" defaultValue={location} />
        <Select name="workMode" defaultValue={workMode ?? ""}>
          <option value="">Work mode</option>
          <option value="REMOTE">Remote</option>
          <option value="HYBRID">Hybrid</option>
          <option value="ONSITE">On-site</option>
        </Select>
        <Select name="jobType" defaultValue={jobType ?? ""}>
          <option value="">Job type</option>
          <option value="FULL_TIME">Full-time</option>
          <option value="PART_TIME">Part-time</option>
          <option value="CONTRACT">Contract</option>
          <option value="TEMP">Temp</option>
          <option value="INTERN">Intern</option>
        </Select>
        <Input name="industry" placeholder="Industry" defaultValue={industry} />
        <Input name="experience" placeholder="Experience" defaultValue={experience} />
        <Input
          name="minSalary"
          placeholder="Minimum salary"
          defaultValue={minSalary?.toString() ?? ""}
        />
        <Input
          name="maxSalary"
          placeholder="Maximum salary"
          defaultValue={maxSalary?.toString() ?? ""}
        />
        <Select name="datePosted" defaultValue={datePosted ?? ""}>
          <option value="">Any time</option>
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
        </Select>
        <div className="md:col-span-4 flex flex-wrap gap-2">
          <Button type="submit">Search</Button>
          <Button variant="outline" asChild>
            <Link href="/jobs">Reset</Link>
          </Button>
        </div>
      </form>

      <div className="grid gap-4">
        {jobs.map((job) => (
          <Link
            key={job.id}
            href={`/jobs/${job.slug}`}
            className="rounded-2xl border border-slate-200 p-5 transition hover:shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold">{job.title}</h2>
              <Badge>{job.jobType.replace("_", " ")}</Badge>
            </div>
            <p className="text-sm text-slate-600">
              {job.location ?? "Location flexible"} · {job.workMode} ·{" "}
              {job.industry ?? "General"}
            </p>
            {job.salaryMin ? (
              <p className="text-sm text-slate-500">
                From ${job.salaryMin.toLocaleString()}+
              </p>
            ) : null}
          </Link>
        ))}
        {jobs.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-sm text-slate-500">
            No jobs match your filters yet. Try adjusting your search.
          </div>
        )}
      </div>
    </section>
  );
}
