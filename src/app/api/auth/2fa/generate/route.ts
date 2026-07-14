import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import speakeasy from "speakeasy";
import qrcode from "qrcode";

export async function POST() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 1. Generate a secret
  const secret = speakeasy.generateSecret({
    name: `PortfolioMarket (${session.user.email})`
  });

  // 2. Save secret to user in DB
  await prisma.user.update({
    where: { id: session.user.id },
    data: { twoFactorSecret: secret.base32 }
  });

  // 3. Generate QR Code
  if (secret.otpauth_url) {
    const qrCodeUrl = await qrcode.toDataURL(secret.otpauth_url);
    return NextResponse.json({ qrCodeUrl, secret: secret.base32 });
  }

  return NextResponse.json({ error: "Failed to generate QR Code" }, { status: 500 });
}
