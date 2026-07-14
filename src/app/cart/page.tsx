"use client";

import { useCart } from "@/context/CartContext";
import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image";
import { processCheckout, validateCoupon } from "./actions";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CartPage() {
  const { items, removeItem, clearCart, total } = useCart();
  const router = useRouter();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    const res = await validateCoupon(couponCode);
    if (res.valid && res.coupon) {
      let discountAmount = 0;
      if (res.coupon.discountType === 'PERCENTAGE') {
        discountAmount = total * (res.coupon.discountValue / 100);
      } else {
        discountAmount = res.coupon.discountValue;
      }
      setDiscount(discountAmount);
      setCouponMessage(`Cupom aplicado! Desconto de ${res.coupon.discountType === 'PERCENTAGE' ? res.coupon.discountValue + '%' : 'R$ ' + res.coupon.discountValue}`);
    } else {
      setDiscount(0);
      setCouponMessage(res.error || "Erro no cupom");
    }
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    const result = await processCheckout(items, total, couponCode);
    
    setIsCheckingOut(false);
    
    if (result.success) {
      clearCart();
      alert("Compra realizada com sucesso!");
      router.push("/profile");
    } else {
      alert(result.error || "Ocorreu um erro no checkout.");
      if (result.error === "Você precisa estar logado para finalizar a compra.") {
        router.push("/login");
      }
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Seu Carrinho</h1>

      {items.length === 0 ? (
        <div className={styles.empty}>
          <p>Seu carrinho está vazio.</p>
          <Link href="/#produtos" className={styles.btnPrimary}>Explorar Produtos</Link>
        </div>
      ) : (
        <div className={styles.content}>
          <div className={styles.itemsList}>
            {items.map(item => (
              <div key={item.id} className={`${styles.cartItem} glass`}>
                <div className={styles.itemImage}>
                  {item.imageUrl ? (
                    <Image src={item.imageUrl} alt={item.name} fill className={styles.image} />
                  ) : (
                    <div className={styles.placeholderImage}>Sem img</div>
                  )}
                </div>
                <div className={styles.itemDetails}>
                  <h3>{item.name}</h3>
                  <p>Qtd: {item.quantity}</p>
                </div>
                <div className={styles.itemPrice}>
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price * item.quantity)}
                </div>
                <button onClick={() => removeItem(item.id, item.variationId)} className={styles.btnRemove}>
                  Remover
                </button>
              </div>
            ))}
          </div>

          <div className={styles.summary}>
            <h3>Resumo da Compra</h3>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}</span>
            </div>
            
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              <input 
                type="text" 
                value={couponCode} 
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())} 
                placeholder="Código de desconto" 
                style={{ flex: 1, padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}
              />
              <button onClick={handleApplyCoupon} style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--surface-hover)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', cursor: 'pointer' }}>
                Aplicar
              </button>
            </div>
            {couponMessage && <div style={{ fontSize: '0.85rem', color: discount > 0 ? 'green' : 'red', marginBottom: '1rem' }}>{couponMessage}</div>}

            <div className={styles.summaryRow}>
              <span>Desconto</span>
              <span style={{ color: discount > 0 ? 'green' : 'inherit' }}>
                - {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(discount)}
              </span>
            </div>
            <hr className={styles.divider} />
            <div className={`${styles.summaryRow} ${styles.total}`}>
              <span>Total</span>
              <span>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Math.max(0, total - discount))}</span>
            </div>
            
            <button 
              className={styles.btnCheckout} 
              onClick={handleCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? "Processando..." : "Finalizar Compra"}
            </button>
            <button className={styles.btnClear} onClick={clearCart}>
              Esvaziar Carrinho
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
