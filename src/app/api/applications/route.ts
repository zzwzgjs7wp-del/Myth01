import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { applySchema } from "@/lib/validators";
import { renderTemplate, sendEmail } from "@/lib/email";
import { logAudit } from "@/lib/audit";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "CANDIDATE") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = applySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid application" }, { status: 400 });
  }

  const candidate = await prisma.candidateProfile.findUnique({
    where: { userId: session.user.id }
  });
  if (!candidate) {
    return NextResponse.json({ error: "Profile missing" }, { status: 400 });
  }

  const application = await prisma.application.create({
    data: {
      jobId: parsed.data.jobId,
      candidateId: candidate.id,
      coverLetter: parsed.data.coverLetter,
      answersJson: parsed.data.answersJson,
      referralCode: parsed.data.referralCode
    }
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

  await logAudit("application.create", session.user.id, "Application", application.id);
  return NextResponse.json(application);
}
