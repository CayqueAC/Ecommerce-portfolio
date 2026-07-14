"use client";

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import SearchBar from '@/components/ui/SearchBar';
import styles from './Header.module.css';
import { useSession, signOut } from 'next-auth/react';
import { useState, useRef, useEffect } from 'react';

export default function Header() {
  const { items } = useCart();
  const { data: session } = useSession();
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const user = session?.user;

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

          {user ? (
            <div className={styles.profileContainer} ref={dropdownRef}>
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)} 
                className={styles.avatarBtn}
                aria-label="Menu do Usuário"
              >
                {user.name?.charAt(0).toUpperCase() || "U"}
              </button>
              
              {dropdownOpen && (
                <div className={`${styles.dropdown} glass fade-in`}>
                  <div className={styles.dropdownHeader}>
                    <p className={styles.dropdownName}>{user.name}</p>
                    <p className={styles.dropdownEmail}>{user.email}</p>
                  </div>
                  <div className={styles.dropdownDivider} />
                  
                  {user.role === 'ADMIN' && (
                    <Link 
                      href="/admin" 
                      onClick={() => setDropdownOpen(false)}
                      className={styles.dropdownItem}
                    >
                      Painel Admin
                    </Link>
                  )}
                  
                  <Link 
                    href="/profile" 
                    onClick={() => setDropdownOpen(false)}
                    className={styles.dropdownItem}
                  >
                    Minha Conta
                  </Link>
                  
                  <div className={styles.dropdownDivider} />
                  
                  <button 
                    onClick={() => {
                      setDropdownOpen(false);
                      signOut();
                    }}
                    className={`${styles.dropdownItem} ${styles.signOutBtn}`}
                  >
                    Sair
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login" className={styles.btnPrimary}>Entrar</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
