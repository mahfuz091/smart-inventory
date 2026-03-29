import { cookies } from "next/headers";

import { verifyToken } from "../jwt/jwt";
import { prisma } from "../client/prisma";

export async function getAuthedUser(): Promise<{ id: string; email: string } | null> {
  const cookiesStore = await cookies();
  const token = cookiesStore.get("auth_token")?.value;
  if (!token) return null;

  const payload = await verifyToken(token);
  if (!payload?.id || typeof payload.id !== "string") return null;

  const user = await prisma.user.findUnique({
    where: { id: payload.id },
    select: { id: true, email: true },
  });

  return user;
}