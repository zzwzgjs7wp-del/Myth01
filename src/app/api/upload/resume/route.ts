import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { allowedResumeTypes, maxResumeBytes, saveUpload } from "@/lib/storage";
import { logAudit } from "@/lib/audit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "CANDIDATE") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const formData = await req.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file" }, { status: 400 });
  }

  if (!allowedResumeTypes.includes(file.type)) {
    return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
  }

  if (file.size > maxResumeBytes) {
    return NextResponse.json({ error: "File too large" }, { status: 400 });
  }

  const candidate = await prisma.candidateProfile.findUnique({
    where: { userId: session.user.id }
  });
  if (!candidate) {
    return NextResponse.json({ error: "Profile missing" }, { status: 400 });
  }

  const { fileName, storagePath } = await saveUpload(file);

  const resume = await prisma.resume.create({
    data: {
      candidateId: candidate.id,
      fileName,
      mimeType: file.type,
      sizeBytes: file.size,
      storagePath
    }
  });

  await logAudit("resume.upload", session.user.id, "Resume", resume.id);
  return NextResponse.json(resume);
}
