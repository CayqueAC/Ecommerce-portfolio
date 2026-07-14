import { prisma } from "@/lib/prisma";
import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image";

export default async function AdminDashboard() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div>
      <div className={styles.header}>
        <h1>Dashboard</h1>
        <div className={styles.actions}>
          <Link href="/admin/products/new" className={styles.btnPrimary}>
            + Novo Produto
          </Link>
          <Link href="/admin/products/import" className={`${styles.btnPrimary} ${styles.btnSecondary}`}>
            Importar via CSV
          </Link>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Total de Produtos</h3>
          <p className={styles.statValue}>{products.length}</p>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <h2>Seus Produtos</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Imagem</th>
              <th>Nome</th>
              <th>Preço</th>
              <th>Estoque</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td>
                  <div className={styles.imgWrapper}>
                    {product.imageUrl ? (
                      <Image src={product.imageUrl} alt={product.name} fill className={styles.tableImg} />
                    ) : (
                      "-"
                    )}
                  </div>
                </td>
                <td>{product.name}</td>
                <td>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}</td>
                <td>{product.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
