import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendEmail, renderTemplate } from "@/lib/email";
import { logInfo } from "@/lib/logger";

export async function POST(req: Request) {
  const url = new URL(req.url);
  const secret = req.headers.get("x-cron-secret") ?? url.searchParams.get("secret");
  if (process.env.CRON_SECRET && secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const alerts = await prisma.jobAlert.findMany({
    where: { isActive: true },
    include: {
      candidate: {
        include: {
          user: true
        }
      }
    }
  });

  for (const alert of alerts) {
    const jobs = await prisma.job.findMany({
      where: {
        isActive: true,
        postedAt: { gte: since },
        ...(alert.keyword
          ? {
              OR: [
                { title: { contains: alert.keyword, mode: "insensitive" } },
                { description: { contains: alert.keyword, mode: "insensitive" } }
              ]
            }
          : {}),
        ...(alert.location
          ? { location: { contains: alert.location, mode: "insensitive" } }
          : {}),
        ...(alert.workMode ? { workMode: alert.workMode } : {}),
        ...(alert.jobType ? { jobType: alert.jobType } : {}),
        ...(alert.industry
          ? { industry: { contains: alert.industry, mode: "insensitive" } }
          : {}),
        ...(alert.minSalary ? { salaryMin: { gte: alert.minSalary } } : {})
      },
      take: 10
    });

    if (!jobs.length || !alert.candidate.user.email) continue;

    const template = renderTemplate("alert", { count: String(jobs.length) });
    await sendEmail({
      to: alert.candidate.user.email,
      subject: template.subject,
      html: template.html
    });

    logInfo("Job alert sent", { alertId: alert.id, jobs: jobs.length });
  }

  return NextResponse.json({ ok: true, sent: alerts.length });
}
