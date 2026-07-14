"use client";

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import SearchBar from '@/components/ui/SearchBar';
import styles from './Header.module.css';

export default function Header({ user }: { user: any }) {
  const { items } = useCart();
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className={`${styles.header} glass`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Portfolio<span>Market</span>
        </Link>
        <div className={styles.searchContainer}>
          <SearchBar />
        </div>
        <nav className={styles.nav}>
          <Link href="/#produtos" className={styles.link}>Produtos</Link>
          <Link href="/cart" className={styles.link}>
            Carrinho {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
          </Link>
          {user && user.role === 'ADMIN' && (
            <Link href="/admin" className={styles.link}>Admin</Link>
          )}
          {user ? (
            <Link href="/profile" className={styles.btnPrimary}>Minha Conta</Link>
          ) : (
            <Link href="/login" className={styles.btnPrimary}>Entrar</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
