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
            + New Product
          </Link>
          <Link href="/admin/products/import" className={`${styles.btnPrimary} ${styles.btnSecondary}`}>
            Import via CSV
          </Link>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Total Products</h3>
          <p className={styles.statValue}>{products.length}</p>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <h2>Your Products</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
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
                <td>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price)}</td>
                <td>{product.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
