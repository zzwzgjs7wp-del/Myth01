import { auth } from "@/lib/auth";
import { Role } from "@prisma/client";

export type AllowedRole = Role | "ADMIN";

export async function requireAuth() {
  const session = await auth();
  if (!session?.user?.email) {
    throw new Error("Unauthorized");
  }
  return session;
}

export async function requireRole(roles: Role[]) {
  const session = await requireAuth();
  const role = session.user.role as Role | undefined;
  if (!role || !roles.includes(role)) {
    throw new Error("Forbidden");
  }
  return session;
}

export function canAccess(role: Role | undefined, allowed: Role[]) {
  return role ? allowed.includes(role) : false;
}
