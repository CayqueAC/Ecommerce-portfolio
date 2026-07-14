"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProduct(formData: FormData) {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const stock = parseInt(formData.get("stock") as string, 10);
  const imageUrl = formData.get("imageUrl") as string;

  await prisma.product.create({
    data: {
      name,
      description,
      price,
      stock,
      imageUrl,
    }
  });

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}
