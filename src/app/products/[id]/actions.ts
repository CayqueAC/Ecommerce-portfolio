"use server";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function submitReview(productId: string, rating: number, comment: string) {
  const session = await getServerSession(authOptions);
  if (!session) return { error: "Você precisa estar logado para avaliar." };

  if (rating < 1 || rating > 5) return { error: "Avaliação deve ser entre 1 e 5 estrelas." };

  try {
    await prisma.review.upsert({
      where: {
        userId_productId: {
          userId: session.user.id,
          productId,
        }
      },
      update: {
        rating,
        comment
      },
      create: {
        userId: session.user.id,
        productId,
        rating,
        comment
      }
    });

    revalidatePath(`/products/${productId}`);
    return { success: true };
  } catch (error) {
    return { error: "Erro ao salvar a avaliação." };
  }
}
