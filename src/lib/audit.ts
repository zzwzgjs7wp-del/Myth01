import { prisma } from "@/lib/prisma";

export async function logAudit(
  action: string,
  actorId?: string,
  targetType?: string,
  targetId?: string,
  meta?: Record<string, unknown>
) {
  await prisma.auditLog.create({
    data: {
      action,
      actorId,
      targetType,
      targetId,
      meta: meta ?? {}
    }
  });
}
