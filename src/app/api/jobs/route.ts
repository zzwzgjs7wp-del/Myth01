import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { jobSchema } from "@/lib/validators";
import { z } from "zod";
import { slugify } from "@/lib/slug";
import { logAudit } from "@/lib/audit";
import { Role } from "@prisma/client";

function canManage(role?: Role) {
  return role === "ADMIN" || role === "RECRUITER" || role === "EMPLOYER";
}

export async function POST(req: Request) {
  const session = await auth();
  if (!canManage(session?.user?.role as Role | undefined)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = jobSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid job data" }, { status: 400 });
  }

  const slug = slugify(parsed.data.slug ?? parsed.data.title);
  const companyId =
    session?.user?.role === "EMPLOYER"
      ? (
          await prisma.employerProfile.findUnique({
            where: { userId: session.user.id as string }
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

  await logAudit("job.create", session?.user?.id, "Job", job.id);
  return NextResponse.json(job);
}

export async function PUT(req: Request) {
  const session = await auth();
  if (!canManage(session?.user?.role as Role | undefined)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = z.object({ id: z.string() }).and(jobSchema).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid job data" }, { status: 400 });
  }

  const { id, ...payload } = parsed.data;
  const job = await prisma.job.update({
    where: { id },
    data: {
      ...payload,
      slug: slugify(payload.slug ?? payload.title)
    }
  });

  await logAudit("job.update", session?.user?.id, "Job", job.id);
  return NextResponse.json(job);
}
