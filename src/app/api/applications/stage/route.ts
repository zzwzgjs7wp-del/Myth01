import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { stageSchema } from "@/lib/validators";
import { logAudit } from "@/lib/audit";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id || !["ADMIN", "RECRUITER"].includes(session.user.role ?? "")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = stageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid stage" }, { status: 400 });
  }

  const application = await prisma.application.update({
    where: { id: parsed.data.applicationId },
    data: { stage: parsed.data.stage }
  });

  await prisma.activity.create({
    data: {
      applicationId: application.id,
      type: "STAGE_CHANGE",
      meta: { stage: parsed.data.stage, actorId: session.user.id }
    }
  });

  await logAudit("application.stage", session.user.id, "Application", application.id, {
    stage: parsed.data.stage
  });

  return NextResponse.json(application);
}
