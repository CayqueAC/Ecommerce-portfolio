import { prisma } from "@/lib/prisma";
import styles from "./page.module.css";
import Link from "next/link";

export const revalidate = 0; // Live updates for dashboard

export default async function AdminDashboard() {
  // 1. Fetch all orders for metrics
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { name: true } }
    }
  });

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((acc, order) => acc + order.total, 0);
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  // 2. Fetch products views
  const products = await prisma.product.findMany({
    select: { id: true, name: true, views: true, price: true }
  });

  const totalViews = products.reduce((acc, product) => acc + product.views, 0);

  // 3. Top 5 Most Viewed Products
  const topProducts = [...products]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  // 4. Latest 5 Orders
  const latestOrders = orders.slice(0, 5);

  return (
    <div>
      <div className={styles.header}>
        <h1>Dashboard Administrativo</h1>
      </div>

      {/* Grid de Estatísticas */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Faturamento Total</h3>
          <p className={styles.statValue}>
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalRevenue)}
          </p>
        </div>
        <div className={styles.statCard}>
          <h3>Total de Pedidos</h3>
          <p className={styles.statValue}>{totalOrders}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Ticket Médio</h3>
          <p className={styles.statValue}>
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(averageOrderValue)}
          </p>
        </div>
        <div className={styles.statCard}>
          <h3>Visualizações de Produtos</h3>
          <p className={styles.statValue}>{totalViews}</p>
        </div>
      </div>

      {/* Layout de Duas Colunas para Mais Vistos e Últimas Compras */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        
        {/* Mais Vistos */}
        <div className={styles.tableContainer}>
          <h2>Produtos Mais Vistos</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Visualizações</th>
                <th>Preço</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.length === 0 ? (
                <tr>
                  <td colSpan={3} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    Nenhum produto cadastrado.
                  </td>
                </tr>
              ) : (
                topProducts.map(product => (
                  <tr key={product.id}>
                    <td>
                      <Link href={`/products/${product.id}`} style={{ color: 'var(--primary)', fontWeight: '500' }}>
                        {product.name}
                      </Link>
                    </td>
                    <td>{product.views}</td>
                    <td>
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Últimos Pedidos */}
        <div className={styles.tableContainer}>
          <h2>Últimos Pedidos</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {latestOrders.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    Nenhum pedido efetuado.
                  </td>
                </tr>
              ) : (
                latestOrders.map(order => (
                  <tr key={order.id}>
                    <td style={{ fontWeight: '500' }}>#{order.id.slice(-8).toUpperCase()}</td>
                    <td>{order.user?.name || "Cliente"}</td>
                    <td>
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(order.total)}
                    </td>
                    <td>
                      <span style={{ 
                        padding: '0.25rem 0.5rem', 
                        borderRadius: '4px', 
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        backgroundColor: order.status === 'DELIVERED' ? '#d1fae5' : '#fef3c7',
                        color: order.status === 'DELIVERED' ? '#065f46' : '#92400e'
                      }}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
