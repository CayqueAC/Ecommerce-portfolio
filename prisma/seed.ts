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
      name: 'Main Store',
      description: 'The official marketplace store',
      ownerId: admin.id
    }
  });

  const catTech = await prisma.category.create({
    data: { name: 'Technology', slug: 'technology' }
  });

  const catFashion = await prisma.category.create({
    data: { name: 'Fashion', slug: 'fashion' }
  });

  await prisma.product.create({
    data: {
      name: 'Management System (SaaS)',
      description: 'A complete ERP for small businesses.',
      price: 999.00,
      stock: 10,
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070',
      storeId: store.id,
      categoryId: catTech.id
    }
  });

  const tshirt = await prisma.product.create({
    data: {
      name: 'Premium Basic T-Shirt',
      description: '100% Egyptian cotton t-shirt.',
      price: 89.90,
      stock: 50,
      imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=2080',
      storeId: store.id,
      categoryId: catFashion.id
    }
  });

  await prisma.productVariation.createMany({
    data: [
      { productId: tshirt.id, color: 'Black', size: 'M', stock: 25 },
      { productId: tshirt.id, color: 'Black', size: 'L', stock: 25 }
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
