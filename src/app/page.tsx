import styles from "./page.module.css";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import WishlistButton from "@/components/ui/WishlistButton";

export const revalidate = 60; // revalidate every minute

export default async function Home({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const params = await searchParams;
  const categoryFilter = params?.category;

  const categories = await prisma.category.findMany();

  const products = await prisma.product.findMany({
    where: categoryFilter ? { category: { slug: categoryFilter } } : undefined,
    orderBy: { createdAt: 'desc' }
  });

  const session = await getServerSession(authOptions);
  let userWishlistIds: string[] = [];
  if (session) {
    const wishlists = await prisma.wishlist.findMany({
      where: { userId: session.user.id },
      select: { productId: true }
    });
    userWishlistIds = wishlists.map(w => w.productId);
  }

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Bem-vindo ao <span>PortfolioMarket</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Encontre os melhores projetos, templates e sistemas para impulsionar seu negócio.
            Feito com Next.js, Prisma e muito ❤️.
          </p>
          <div className={styles.heroActions}>
            <Link href="#produtos" className={styles.btnPrimary}>Explorar Produtos</Link>
            <Link href="/admin" className={styles.btnSecondary}>Área do Admin</Link>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="produtos" className={styles.productsSection}>
        <div className={styles.sectionHeader}>
          <h2>Nossos Produtos</h2>
        </div>

        <div className={styles.categories}>
          <Link href="/#produtos" className={`${styles.categoryPill} ${!categoryFilter ? styles.active : ''}`}>
            Todos
          </Link>
          {categories.map(cat => (
            <Link 
              key={cat.id} 
              href={`/?category=${cat.slug}#produtos`} 
              className={`${styles.categoryPill} ${categoryFilter === cat.slug ? styles.active : ''}`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
        
        <div className={styles.productGrid}>
          {products.length === 0 ? (
            <p className={styles.empty}>Nenhum produto encontrado. Adicione alguns no painel de administração.</p>
          ) : (
            products.map(product => (
              <Link href={`/products/${product.id}`} key={product.id} className={`${styles.productCard} glass`}>
                <div className={styles.imageContainer}>
                  {product.imageUrl ? (
                    <Image src={product.imageUrl} alt={product.name} fill className={styles.image} />
                  ) : (
                    <div className={styles.placeholderImage}>Sem Imagem</div>
                  )}
                  <div style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', background: 'var(--glass-bg)', borderRadius: '50%', backdropFilter: 'blur(4px)' }}>
                    <WishlistButton productId={product.id} initialIsWishlisted={userWishlistIds.includes(product.id)} />
                  </div>
                </div>
                <div className={styles.productInfo}>
                  <h3>{product.name}</h3>
                  <p className={styles.description}>{product.description}</p>
                  <div className={styles.productFooter}>
                    <span className={styles.price}>
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                    </span>
                    <button className={styles.btnAddToCart}>Adicionar</button>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
