"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [show2fa, setShow2fa] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const res = await signIn("credentials", {
      email,
      password,
      token: show2fa ? token : undefined,
      redirect: false,
    });

    if (res?.error) {
      if (res.error === "2FA_REQUIRED") {
        setShow2fa(true);
        setError("Two-Factor Authentication required. Enter the code from your app.");
      } else if (res.error === "Invalid 2FA token") {
        setError("Invalid 2FA code.");
      } else {
        setError("Invalid credentials.");
      }
    } else {
      router.push("/admin");
    }
  };

  return (
    <div className={styles.container}>
      <div className={`${styles.card} glass`}>
        <h1 className={styles.title}>Welcome back</h1>
        <p className={styles.subtitle}>Sign in to your account to continue</p>
        
        {error && <div className={styles.error}>{error}</div>}
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={styles.input}
              placeholder="seu@email.com"
            />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={styles.input}
              placeholder="••••••••"
            />
          </div>
          
          {show2fa && (
            <div className={styles.inputGroup} style={{ animation: "slideUp 0.3s ease" }}>
              <label htmlFor="token">2FA Code (Google Authenticator)</label>
              <input
                type="text"
                id="token"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                required
                maxLength={6}
                className={styles.input}
                placeholder="000000"
              />
            </div>
          )}
          
          <button type="submit" className={styles.submitBtn}>
            Sign In
          </button>
        </form>
        
        <div className={styles.footer}>
          Don't have an account? <Link href="/register">Register</Link>
        </div>
      </div>
    </div>
  );
}
