"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function validateCoupon(code: string) {
  const coupon = await prisma.coupon.findUnique({
    where: { code }
  });

  if (!coupon) return { valid: false, error: "Cupom inválido ou não existe." };
  if (!coupon.active) return { valid: false, error: "Este cupom foi desativado." };
  if (coupon.expiresAt && new Date() > coupon.expiresAt) return { valid: false, error: "Este cupom expirou." };

  return { valid: true, coupon };
}

export async function processCheckout(cartItems: any[], total: number, couponCode?: string) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return { success: false, error: "Você precisa estar logado para finalizar a compra." };
  }

  try {
    let finalTotal = total;

    if (couponCode) {
      const couponVal = await validateCoupon(couponCode);
      if (couponVal.valid && couponVal.coupon) {
        if (couponVal.coupon.discountType === 'PERCENTAGE') {
          finalTotal = finalTotal - (finalTotal * (couponVal.coupon.discountValue / 100));
        } else {
          finalTotal = Math.max(0, finalTotal - couponVal.coupon.discountValue);
        }
      }
    }

    // Create the order in a transaction
    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        total: finalTotal,
        status: "PAID", // Simulando pagamento aprovado automático
        orderItems: {
          create: cartItems.map(item => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
            variationId: item.variationId || null
          }))
        }
      }
    });

    // Update stock
    for (const item of cartItems) {
      await prisma.product.update({
        where: { id: item.id },
        data: { stock: { decrement: item.quantity } }
      });

      if (item.variationId) {
        await prisma.productVariation.update({
          where: { id: item.variationId },
          data: { stock: { decrement: item.quantity } }
        });
      }
    }

    return { success: true, orderId: order.id };
  } catch (error) {
    console.error("Checkout error:", error);
    return { success: false, error: "Erro ao processar o checkout." };
  }
}
