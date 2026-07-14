"use client";

import { useCart } from "@/context/CartContext";
import { useState } from "react";
import styles from "./page.module.css";

export default function AddToCartButton({ product }: { product: any }) {
  const { addItem } = useCart();
  const [selectedVariation, setSelectedVariation] = useState<any>(
    product.variations && product.variations.length > 0 ? product.variations[0] : null
  );

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: selectedVariation ? `${product.name} (${selectedVariation.color} - ${selectedVariation.size})` : product.name,
      price: product.price,
      quantity: 1,
      imageUrl: product.imageUrl,
      variationId: selectedVariation ? selectedVariation.id : null,
    });
    alert(`${product.name} adicionado ao carrinho!`);
  };

  return (
    <div style={{ width: '100%' }}>
      {product.variations && product.variations.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-main)' }}>Escolha a variação:</h4>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {product.variations.map((v: any) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariation(v)}
                style={{
                  padding: '0.5rem 1rem',
                  border: selectedVariation?.id === v.id ? '2px solid var(--primary)' : '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: selectedVariation?.id === v.id ? 'rgba(59, 130, 246, 0.1)' : 'var(--surface)',
                  color: 'var(--text-main)',
                  cursor: 'pointer',
                  fontWeight: selectedVariation?.id === v.id ? '600' : '400'
                }}
              >
                {v.color} - {v.size}
              </button>
            ))}
          </div>
        </div>
      )}

      <button 
        onClick={handleAdd} 
        disabled={selectedVariation ? selectedVariation.stock <= 0 : product.stock <= 0}
      style={{
        backgroundColor: product.stock > 0 ? "var(--primary)" : "var(--surface-hover)",
        color: product.stock > 0 ? "white" : "var(--text-muted)",
        padding: "1rem 2rem",
        borderRadius: "var(--radius-md)",
        fontWeight: "600",
        fontSize: "1.1rem",
        width: "100%",
        border: "none",
        cursor: (selectedVariation ? selectedVariation.stock > 0 : product.stock > 0) ? "pointer" : "not-allowed",
        transition: "background-color 0.2s ease, transform 0.1s ease",
      }}
    >
      {(selectedVariation ? selectedVariation.stock > 0 : product.stock > 0) ? "Adicionar ao Carrinho" : "Indisponível"}
    </button>
    </div>
  );
}
