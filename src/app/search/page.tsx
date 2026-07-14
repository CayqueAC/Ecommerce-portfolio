import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const params = await searchParams;
  const query = params.q || "";

  const products = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: query } },
        { description: { contains: query } }
      ]
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        Resultados para: <span>"{query}"</span>
      </h1>

      <div className={styles.productGrid}>
        {products.length === 0 ? (
          <p className={styles.empty}>Nenhum produto encontrado com este termo.</p>
        ) : (
          products.map(product => (
            <Link href={`/products/${product.id}`} key={product.id} className={`${styles.productCard} glass`}>
              <div className={styles.imageContainer}>
                {product.imageUrl ? (
                  <Image src={product.imageUrl} alt={product.name} fill className={styles.image} />
                ) : (
                  <div className={styles.placeholderImage}>Sem Imagem</div>
                )}
              </div>
              <div className={styles.productInfo}>
                <h3>{product.name}</h3>
                <p className={styles.description}>{product.description}</p>
                <div className={styles.productFooter}>
                  <span className={styles.price}>
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                  </span>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
