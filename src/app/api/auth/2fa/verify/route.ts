import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import speakeasy from "speakeasy";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { token } = await req.json();

  const user = await prisma.user.findUnique({
    where: { id: session.user.id }
  });

  if (!user || !user.twoFactorSecret) {
    return NextResponse.json({ error: "2FA not initiated" }, { status: 400 });
  }

  // Verify the token
  const verified = speakeasy.totp.verify({
    secret: user.twoFactorSecret,
    encoding: 'base32',
    token: token
  });

  if (verified) {
    await prisma.user.update({
      where: { id: user.id },
      data: { twoFactorEnabled: true }
    });
    return NextResponse.json({ success: true });
  } else {
    return NextResponse.json({ success: false, error: "Código inválido" }, { status: 400 });
  }
}
