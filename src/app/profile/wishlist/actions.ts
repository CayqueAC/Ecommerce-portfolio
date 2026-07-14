"use server";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function toggleWishlist(productId: string) {
  const session = await getServerSession(authOptions);
  if (!session) return { error: "Precisa estar logado" };

  const existing = await prisma.wishlist.findUnique({
    where: {
      userId_productId: {
        userId: session.user.id,
        productId,
      }
    }
  });

  if (existing) {
    await prisma.wishlist.delete({ where: { id: existing.id } });
  } else {
    await prisma.wishlist.create({
      data: {
        userId: session.user.id,
        productId,
      }
    });
  }

  revalidatePath("/");
  revalidatePath(`/products/${productId}`);
  revalidatePath("/profile/wishlist");
  
  return { success: true, isWishlisted: !existing };
}
