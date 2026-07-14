import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // Clear existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  // Create Admin User
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      name: 'Admin Cay',
      email: 'admin@portfolio.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });
  
  console.log(`Created admin user: ${admin.email}`);

  // Create some products
  const products = [
    {
      name: 'Sistema de E-commerce Completo',
      description: 'Um e-commerce construído com Next.js, Stripe e Prisma. Pronto para produção.',
      price: 2500.0,
      imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80',
      stock: 5,
    },
    {
      name: 'Dashboard Analytics Pro',
      description: 'Painel administrativo avançado com gráficos interativos e integração com APIs.',
      price: 1800.0,
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      stock: 10,
    },
    {
      name: 'Aplicativo de Delivery (React Native)',
      description: 'App mobile cross-platform para entregas, com rastreamento em tempo real.',
      price: 4500.0,
      imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80',
      stock: 2,
    },
    {
      name: 'Landing Page Premium',
      description: 'Página de alta conversão para produtos SaaS, otimizada para SEO e performance.',
      price: 800.0,
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      stock: 20,
    }
  ];

  for (const p of products) {
    await prisma.product.create({ data: p });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
