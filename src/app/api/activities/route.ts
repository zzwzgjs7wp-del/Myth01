import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({
  applicationId: z.string().min(1),
  type: z.string().min(1),
  meta: z.record(z.any()).optional()
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id || !["ADMIN", "RECRUITER"].includes(session.user.role ?? "")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid activity" }, { status: 400 });
  }

  const activity = await prisma.activity.create({
    data: {
      applicationId: parsed.data.applicationId,
      type: parsed.data.type,
      meta: parsed.data.meta ?? {}
    }
  });

  return NextResponse.json(activity);
}
