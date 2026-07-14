import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./page.module.css";
import AddToCartButton from "./AddToCartButton";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import WishlistButton from "@/components/ui/WishlistButton";
import ReviewForm from "./ReviewForm";

export default async function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
      variations: true,
      store: true,
      reviews: {
        include: { user: { select: { name: true } } },
        orderBy: { createdAt: 'desc' }
      }
    }
  });

  if (!product) {
    notFound();
  }

  // Incrementar contador de visualizações
  await prisma.product.update({
    where: { id },
    data: { views: { increment: 1 } }
  }).catch(e => console.error("Erro ao incrementar views:", e));

  const breadcrumbItems = [
    ...(product.category ? [{ label: product.category.name, href: `/?category=${product.category.slug}` }] : []),
    { label: product.name }
  ];

  const session = await getServerSession(authOptions);
  let isWishlisted = false;
  let userExistingReview = undefined;

  if (session) {
    const existingWishlist = await prisma.wishlist.findUnique({
      where: { userId_productId: { userId: session.user.id, productId: product.id } }
    });
    isWishlisted = !!existingWishlist;

    const existingReview = product.reviews.find(r => r.userId === session.user.id);
    if (existingReview) {
      userExistingReview = { rating: existingReview.rating, comment: existingReview.comment };
    }
  }

  const averageRating = product.reviews.length > 0
    ? (product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length).toFixed(1)
    : null;

  return (
    <div className={styles.container}>
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className={styles.productGrid}>
        <div className={styles.imageSection}>
          <div className={styles.imageContainer}>
            {product.imageUrl ? (
              <Image 
                src={product.imageUrl} 
                alt={product.name} 
                fill 
                className={styles.image}
                priority
              />
            ) : (
              <div className={styles.placeholderImage}>Sem Imagem</div>
            )}
          </div>
        </div>
        
        <div className={styles.infoSection}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <h1 className={styles.title}>{product.name}</h1>
            <div style={{ background: 'var(--surface)', borderRadius: '50%', border: '1px solid var(--border)' }}>
              <WishlistButton productId={product.id} initialIsWishlisted={isWishlisted} />
            </div>
          </div>
          
          <p className={styles.price}>
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
          </p>

          {averageRating && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <span style={{ color: '#fbbf24', fontSize: '1.2rem' }}>★</span>
              <span style={{ fontWeight: 600 }}>{averageRating}</span>
              <span style={{ color: 'var(--text-muted)' }}>({product.reviews.length} avaliações)</span>
            </div>
          )}
          
          <div className={styles.description}>
            <h3>Sobre este projeto</h3>
            <p>{product.description}</p>
          </div>
          
          <div className={styles.stock}>
            Disponibilidade: <strong>{product.stock > 0 ? `${product.stock} em estoque` : 'Esgotado'}</strong>
          </div>
          
          <div className={styles.actions}>
            <AddToCartButton product={product} />
          
            {session ? (
              <ReviewForm productId={product.id} existingReview={userExistingReview} />
            ) : (
              <div style={{ marginTop: '2rem', padding: '1rem', background: 'var(--surface-hover)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                <p style={{ color: 'var(--text-muted)' }}>Faça login para deixar uma avaliação.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {product.reviews.length > 0 && (
        <div style={{ marginTop: '4rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Avaliações dos Clientes</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {product.reviews.map(review => (
              <div key={review.id} style={{ padding: '1.5rem', background: 'var(--surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 600 }}>{review.user.name || 'Cliente'}</span>
                  <span style={{ color: '#fbbf24' }}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
                </div>
                <p style={{ color: 'var(--text-muted)' }}>{review.comment || 'Sem comentário.'}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
