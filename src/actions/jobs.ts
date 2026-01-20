"use server";

import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/rbac";
import { jobSchema, applySchema, stageSchema, jobAlertSchema } from "@/lib/validators";
import { slugify } from "@/lib/slug";
import { logAudit } from "@/lib/audit";
import { sendEmail, renderTemplate } from "@/lib/email";
import { ApplicationStage, Role } from "@prisma/client";

export async function createJobAction(formData: FormData) {
  const session = await requireRole([Role.ADMIN, Role.RECRUITER, Role.EMPLOYER]);

  const raw = Object.fromEntries(formData.entries());
  const parsed = jobSchema.safeParse({
    ...raw,
    slug: raw.slug ? String(raw.slug) : undefined,
    salaryMin: raw.salaryMin ? Number(raw.salaryMin) : undefined,
    salaryMax: raw.salaryMax ? Number(raw.salaryMax) : undefined,
    isActive: raw.isActive !== "false"
  });
  if (!parsed.success) {
    throw new Error("Invalid job data");
  }

  const slug = parsed.data.slug ? slugify(parsed.data.slug) : slugify(parsed.data.title);

  const companyId =
    session.user.role === "EMPLOYER"
      ? (
          await prisma.employerProfile.findUnique({
            where: { userId: session.user.id }
          })
        )?.companyId ?? undefined
      : undefined;

  const job = await prisma.job.create({
    data: {
      ...parsed.data,
      slug,
      companyId
    }
  });

  await logAudit("job.create", session.user.id, "Job", job.id, { title: job.title });
  return job;
}

export async function updateJobAction(jobId: string, formData: FormData) {
  const session = await requireRole([Role.ADMIN, Role.RECRUITER, Role.EMPLOYER]);

  const raw = Object.fromEntries(formData.entries());
  const parsed = jobSchema.safeParse({
    ...raw,
    slug: raw.slug ? String(raw.slug) : undefined,
    salaryMin: raw.salaryMin ? Number(raw.salaryMin) : undefined,
    salaryMax: raw.salaryMax ? Number(raw.salaryMax) : undefined,
    isActive: raw.isActive !== "false"
  });
  if (!parsed.success) {
    throw new Error("Invalid job data");
  }

  const job = await prisma.job.update({
    where: { id: jobId },
    data: {
      ...parsed.data,
      slug: parsed.data.slug ? slugify(parsed.data.slug) : slugify(parsed.data.title)
    }
  });

  await logAudit("job.update", session.user.id, "Job", job.id, { title: job.title });
  return job;
}

export async function applyToJobAction(input: {
  jobId: string;
  coverLetter?: string;
  answersJson?: Record<string, unknown>;
  referralCode?: string;
}) {
  const session = await requireRole([Role.CANDIDATE]);

  const parsed = applySchema.safeParse(input);
  if (!parsed.success) throw new Error("Invalid application");

  const candidate = await prisma.candidateProfile.findUnique({
    where: { userId: session.user.id }
  });
  if (!candidate) throw new Error("Candidate profile missing");

  const application = await prisma.application.create({
    data: {
      jobId: parsed.data.jobId,
      candidateId: candidate.id,
      coverLetter: parsed.data.coverLetter,
      answersJson: parsed.data.answersJson,
      referralCode: parsed.data.referralCode
    }
  });

  await logAudit("application.create", session.user.id, "Application", application.id, {
    jobId: application.jobId
  });

  const job = await prisma.job.findUnique({ where: { id: parsed.data.jobId } });
  if (job && session.user.email) {
    const template = renderTemplate("application", {
      name: session.user.name ?? "Candidate",
      jobTitle: job.title
    });
    await sendEmail({
      to: session.user.email,
      subject: template.subject,
      html: template.html
    });
  }

  return application;
}

export async function changeStageAction(input: {
  applicationId: string;
  stage: ApplicationStage;
}) {
  const session = await requireRole([Role.ADMIN, Role.RECRUITER]);

  const parsed = stageSchema.safeParse(input);
  if (!parsed.success) throw new Error("Invalid stage");

  const updated = await prisma.application.update({
    where: { id: parsed.data.applicationId },
    data: { stage: parsed.data.stage }
  });

  await prisma.activity.create({
    data: {
      applicationId: updated.id,
      type: "STAGE_CHANGE",
      meta: { stage: parsed.data.stage, actorId: session.user.id }
    }
  });

  await logAudit("application.stage", session.user.id, "Application", updated.id, {
    stage: parsed.data.stage
  });

  return updated;
}

export async function createJobAlertAction(input: {
  keyword?: string;
  location?: string;
  workMode?: string;
  jobType?: string;
  industry?: string;
  minSalary?: number;
}) {
  const session = await requireRole([Role.CANDIDATE]);
  const parsed = jobAlertSchema.safeParse(input);
  if (!parsed.success) throw new Error("Invalid alert");

  const candidate = await prisma.candidateProfile.findUnique({
    where: { userId: session.user.id }
  });
  if (!candidate) throw new Error("Candidate profile missing");

  const alert = await prisma.jobAlert.create({
    data: {
      candidateId: candidate.id,
      ...parsed.data
    }
  });

  await logAudit("alert.create", session.user.id, "JobAlert", alert.id);
  return alert;
}
