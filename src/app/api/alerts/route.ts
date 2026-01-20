import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { jobAlertSchema } from "@/lib/validators";
import { logAudit } from "@/lib/audit";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "CANDIDATE") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = jobAlertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid alert" }, { status: 400 });
  }

  const candidate = await prisma.candidateProfile.findUnique({
    where: { userId: session.user.id }
  });
  if (!candidate) {
    return NextResponse.json({ error: "Profile missing" }, { status: 400 });
  }

  const alert = await prisma.jobAlert.create({
    data: {
      candidateId: candidate.id,
      ...parsed.data
    }
  });

  await logAudit("alert.create", session.user.id, "JobAlert", alert.id);
  return NextResponse.json(alert);
}
