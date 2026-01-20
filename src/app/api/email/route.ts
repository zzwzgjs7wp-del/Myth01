import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { sendEmail, renderTemplate } from "@/lib/email";
import { z } from "zod";

const schema = z.object({
  to: z.string().email(),
  template: z.enum(["application", "alert", "interview"]),
  data: z.record(z.string())
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id || !["ADMIN", "RECRUITER"].includes(session.user.role ?? "")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const template = renderTemplate(parsed.data.template, parsed.data.data);
  await sendEmail({
    to: parsed.data.to,
    subject: template.subject,
    html: template.html
  });

  return NextResponse.json({ ok: true });
}
