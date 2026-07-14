"use client";

import { useState } from "react";
import { submitReview } from "./actions";

export default function ReviewForm({ productId, existingReview }: { productId: string, existingReview?: { rating: number, comment: string | null } }) {
  const [rating, setRating] = useState(existingReview?.rating || 5);
  const [comment, setComment] = useState(existingReview?.comment || "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const result = await submitReview(productId, rating, comment);
    
    if (result.error) {
      setMessage(result.error);
    } else {
      setMessage("Review saved successfully! Thank you for the feedback.");
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
      <h3 style={{ marginBottom: '1rem', color: 'var(--text-main)' }}>Leave your Review</h3>
      
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Rating (1 to 5 Stars)</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: star <= rating ? '#fbbf24' : 'var(--border)',
              }}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Comment (optional)</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontFamily: 'inherit' }}
          placeholder="What did you think of this product?"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        style={{
          backgroundColor: 'var(--primary)',
          color: 'white',
          padding: '0.75rem 1.5rem',
          border: 'none',
          borderRadius: 'var(--radius-md)',
          fontWeight: 600,
          cursor: loading ? 'not-allowed' : 'pointer',
          opacity: loading ? 0.7 : 1
        }}
      >
        {loading ? "Saving..." : "Submit Review"}
      </button>

      {message && (
        <p style={{ marginTop: '1rem', color: message.includes("success") ? 'green' : 'red', fontSize: '0.9rem' }}>
          {message}
        </p>
      )}
    </form>
  );
}
