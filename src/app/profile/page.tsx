import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      orderItems: {
        include: {
          product: true
        }
      }
    }
  });

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.avatar}>
          {session.user.name?.charAt(0).toUpperCase() || "U"}
        </div>
        <div>
          <h1 className={styles.name}>{session.user.name}</h1>
          <p className={styles.email}>{session.user.email}</p>
          <div className={styles.badges}>
            <span className={styles.badge}>{session.user.role}</span>
            <Link href="/profile/addresses" className={styles.navLink}>Meus Endereços</Link>
            <Link href="/profile/wishlist" className={styles.navLink}>Lista de Desejos</Link>
            <Link href="/profile/security" className={styles.securityLink}>Configurar 2FA</Link>
          </div>
        </div>
      </div>

      <div className={styles.ordersSection}>
        <h2>Meus Pedidos</h2>
        
        {orders.length === 0 ? (
          <div className={styles.emptyOrders}>
            <p>Você ainda não realizou nenhum pedido.</p>
            <Link href="/#produtos" className={styles.btnPrimary}>Ir às Compras</Link>
          </div>
        ) : (
          <div className={styles.ordersList}>
            {orders.map(order => (
              <div key={order.id} className={styles.orderCard}>
                <div className={styles.orderHeader}>
                  <div>
                    <span className={styles.orderDate}>
                      {new Intl.DateTimeFormat('pt-BR').format(order.createdAt)}
                    </span>
                    <span className={styles.orderId}># {order.id.slice(-8).toUpperCase()}</span>
                  </div>
                  <div className={styles.orderStatus}>
                    <span className={`${styles.statusBadge} ${styles[order.status.toLowerCase()]}`}>
                      {order.status}
                    </span>
                    <span className={styles.orderTotal}>
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(order.total)}
                    </span>
                  </div>
                </div>

                <div className={styles.orderItems}>
                  {order.orderItems.map(item => (
                    <div key={item.id} className={styles.orderItem}>
                      <div className={styles.itemImageContainer}>
                        {item.product.imageUrl ? (
                          <Image src={item.product.imageUrl} alt={item.product.name} fill className={styles.itemImage} />
                        ) : (
                          <div className={styles.itemPlaceholder}>Sem img</div>
                        )}
                      </div>
                      <div className={styles.itemInfo}>
                        <h4>{item.product.name}</h4>
                        <p>Qtd: {item.quantity}</p>
                      </div>
                      <div className={styles.itemPrice}>
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
