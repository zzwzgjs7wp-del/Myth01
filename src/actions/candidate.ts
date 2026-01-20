"use server";

import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/rbac";
import { profileSchema } from "@/lib/validators";
import { logAudit } from "@/lib/audit";
import { Role } from "@prisma/client";

export async function updateCandidateProfileAction(formData: FormData) {
  const session = await requireRole([Role.CANDIDATE]);

  const raw = Object.fromEntries(formData.entries());
  const parsed = profileSchema.safeParse({
    ...raw,
    consentRecruit: raw.consentRecruit === "on",
    consentEmail: raw.consentEmail === "on",
    salaryMin: raw.salaryMin ? Number(raw.salaryMin) : undefined,
    salaryMax: raw.salaryMax ? Number(raw.salaryMax) : undefined
  });
  if (!parsed.success) throw new Error("Invalid profile data");

  const skills = parsed.data.skills
    ? parsed.data.skills.split(",").map((s) => s.trim()).filter(Boolean)
    : [];
  const tags = parsed.data.tags
    ? parsed.data.tags.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  const workHistory = parsed.data.workHistory
    ? { narrative: parsed.data.workHistory }
    : undefined;

  const profile = await prisma.candidateProfile.upsert({
    where: { userId: session.user.id },
    update: { ...parsed.data, skills, tags, workHistory },
    create: { userId: session.user.id, ...parsed.data, skills, tags, workHistory }
  });

  await prisma.consentRecord.createMany({
    data: [
      {
        candidateId: profile.id,
        type: "RECRUITING",
        granted: Boolean(parsed.data.consentRecruit)
      },
      {
        candidateId: profile.id,
        type: "MARKETING",
        granted: Boolean(parsed.data.consentEmail)
      }
    ]
  });

  await logAudit("candidate.profile.update", session.user.id, "CandidateProfile", profile.id);
  return profile;
}

export async function deleteCandidateDataAction() {
  const session = await requireRole([Role.CANDIDATE]);

  await prisma.user.delete({
    where: { id: session.user.id }
  });

  await logAudit("candidate.delete", session.user.id, "User", session.user.id);
  return { ok: true };
}
