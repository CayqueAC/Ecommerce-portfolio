"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function deleteProduct(productId: string) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") {
    return { success: false, error: "Não autorizado" };
  }

  try {
    await prisma.$transaction([
      prisma.productVariation.deleteMany({ where: { productId } }),
      prisma.orderItem.deleteMany({ where: { productId } }),
      prisma.review.deleteMany({ where: { productId } }),
      prisma.wishlist.deleteMany({ where: { productId } }),
      prisma.product.delete({ where: { id: productId } })
    ]);

    revalidatePath("/admin/products");
    revalidatePath("/");
    
    return { success: true };
  } catch (error: any) {
    console.error("Erro ao deletar produto:", error);
    return { success: false, error: "Falha ao deletar produto do banco de dados" };
  }
}
