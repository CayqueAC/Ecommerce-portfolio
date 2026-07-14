import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');

  if (!q || q.length < 2) {
    return NextResponse.json([]);
  }

  const products = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: q } }, // No SQLite case-insensitive é default se pragma ativado, mas o contains já ajuda
        { description: { contains: q } }
      ]
    },
    take: 5,
    select: {
      id: true,
      name: true,
      price: true,
      imageUrl: true
    }
  });

  return NextResponse.json(products);
}
