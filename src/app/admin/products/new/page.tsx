"use client";

import { createProduct } from "./actions";
import styles from "./page.module.css";
import Link from "next/link";
import { useTransition } from "react";

export default function NewProductPage() {
  const [isPending, startTransition] = useTransition();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Adicionar Novo Produto</h1>
        <Link href="/admin" className={styles.linkBack}>
          Voltar
        </Link>
      </div>

      <form 
        action={(formData) => {
          startTransition(() => {
            createProduct(formData);
          });
        }} 
        className={styles.form}
      >
        <div className={styles.inputGroup}>
          <label htmlFor="name">Nome do Produto</label>
          <input type="text" id="name" name="name" required className={styles.input} />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="description">Descrição</label>
          <textarea id="description" name="description" rows={4} required className={styles.input} />
        </div>

        <div className={styles.row}>
          <div className={styles.inputGroup}>
            <label htmlFor="price">Preço (R$)</label>
            <input type="number" id="price" name="price" step="0.01" min="0" required className={styles.input} />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="stock">Estoque</label>
            <input type="number" id="stock" name="stock" min="0" required className={styles.input} />
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="imageUrl">URL da Imagem (opcional)</label>
          <input type="url" id="imageUrl" name="imageUrl" className={styles.input} placeholder="https://images.unsplash.com/..." />
          <span className={styles.helpText}>Use imagens do Unsplash para facilitar no portfólio.</span>
        </div>

        <button type="submit" disabled={isPending} className={styles.submitBtn}>
          {isPending ? "Salvando..." : "Salvar Produto"}
        </button>
      </form>
    </div>
  );
}
