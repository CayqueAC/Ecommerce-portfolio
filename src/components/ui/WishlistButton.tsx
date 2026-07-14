"use client";

import { useState } from "react";
import { toggleWishlist } from "@/app/profile/wishlist/actions";

export default function WishlistButton({ productId, initialIsWishlisted }: { productId: string, initialIsWishlisted: boolean }) {
  const [isWishlisted, setIsWishlisted] = useState(initialIsWishlisted);
  const [loading, setLoading] = useState(false);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (loading) return;
    
    setLoading(true);
    const result = await toggleWishlist(productId);
    if (result.success) {
      setIsWishlisted(result.isWishlisted!);
    } else {
      alert("Faça login para adicionar à sua lista de desejos!");
    }
    setLoading(false);
  };

  return (
    <button 
      onClick={handleToggle}
      disabled={loading}
      style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: '1.5rem',
        color: isWishlisted ? '#ef4444' : 'var(--border)',
        transition: 'color 0.2s ease, transform 0.2s ease',
        transform: loading ? 'scale(0.9)' : 'scale(1)',
        padding: '0.5rem'
      }}
      title={isWishlisted ? "Remover dos Favoritos" : "Adicionar aos Favoritos"}
    >
      {isWishlisted ? '❤️' : '🤍'}
    </button>
  );
}
