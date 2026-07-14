import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@portfolio.com' },
    update: {},
    create: {
      email: 'admin@portfolio.com',
      name: 'Admin',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  const store = await prisma.store.create({
    data: {
      name: 'Minha Loja Principal',
      description: 'A loja oficial do marketplace',
      ownerId: admin.id
    }
  });

  const catTech = await prisma.category.create({
    data: { name: 'Tecnologia', slug: 'tecnologia' }
  });

  const catFashion = await prisma.category.create({
    data: { name: 'Moda', slug: 'moda' }
  });

  await prisma.product.create({
    data: {
      name: 'Sistema de Gestão (SaaS)',
      description: 'Um ERP completo para pequenas empresas.',
      price: 999.00,
      stock: 10,
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070',
      storeId: store.id,
      categoryId: catTech.id
    }
  });

  const tshirt = await prisma.product.create({
    data: {
      name: 'Camisa Básica Premium',
      description: 'Camiseta 100% algodão egípcio.',
      price: 89.90,
      stock: 50,
      imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=2080',
      storeId: store.id,
      categoryId: catFashion.id
    }
  });

  await prisma.productVariation.createMany({
    data: [
      { productId: tshirt.id, color: 'Preto', size: 'M', stock: 25 },
      { productId: tshirt.id, color: 'Preto', size: 'G', stock: 25 }
    ]
  });

  await prisma.coupon.create({
    data: {
      code: 'PORTFOLIO20',
      discountType: 'PERCENTAGE',
      discountValue: 20
    }
  });

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
