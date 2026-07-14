import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
import WishlistButton from "@/components/ui/WishlistButton";

export default async function WishlistPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const wishlistItems = await prisma.wishlist.findMany({
    where: { userId: session.user.id },
    include: { product: true },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className={styles.container}>
      <Link href="/profile" className={styles.backLink}>&larr; Voltar ao Perfil</Link>
      <h1 className={styles.title}>Minha Lista de Desejos</h1>

      {wishlistItems.length === 0 ? (
        <div className={styles.empty}>
          <p>Você ainda não favoritou nenhum produto.</p>
          <Link href="/" className={styles.btnPrimary}>Explorar Produtos</Link>
        </div>
      ) : (
        <div className={styles.grid}>
          {wishlistItems.map(({ product }) => (
            <Link key={product.id} href={`/products/${product.id}`} className={`${styles.card} glass`}>
              <div className={styles.imageWrapper}>
                {product.imageUrl ? (
                  <Image src={product.imageUrl} alt={product.name} fill style={{ objectFit: 'cover' }} />
                ) : (
                  <div className={styles.placeholderImage}>Sem Imagem</div>
                )}
                <div className={styles.wishlistBadge}>
                  <WishlistButton productId={product.id} initialIsWishlisted={true} />
                </div>
              </div>
              <div className={styles.content}>
                <h3>{product.name}</h3>
                <p className={styles.price}>
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
