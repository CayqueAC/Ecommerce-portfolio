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
        <h1>Add New Product</h1>
        <Link href="/admin" className={styles.linkBack}>
          Back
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
          <label htmlFor="name">Product Name</label>
          <input type="text" id="name" name="name" required className={styles.input} />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" rows={4} required className={styles.input} />
        </div>

        <div className={styles.row}>
          <div className={styles.inputGroup}>
            <label htmlFor="price">Price ($)</label>
            <input type="number" id="price" name="price" step="0.01" min="0" required className={styles.input} />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="stock">Stock</label>
            <input type="number" id="stock" name="stock" min="0" required className={styles.input} />
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="imageUrl">Image URL (optional)</label>
          <input type="url" id="imageUrl" name="imageUrl" className={styles.input} placeholder="https://images.unsplash.com/..." />
          <span className={styles.helpText}>Use Unsplash images to make the portfolio easier.</span>
        </div>

        <button type="submit" disabled={isPending} className={styles.submitBtn}>
          {isPending ? "Saving..." : "Save Product"}
        </button>
      </form>
    </div>
  );
}
