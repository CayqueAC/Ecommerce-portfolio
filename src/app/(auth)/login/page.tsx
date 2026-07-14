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
        setError("Autenticação de Dois Fatores necessária. Digite o código do seu app.");
      } else if (res.error === "Invalid 2FA token") {
        setError("Código 2FA inválido.");
      } else {
        setError("Credenciais inválidas");
      }
    } else {
      router.refresh();
      router.push("/admin");
    }
  };

  return (
    <div className={styles.container}>
      <div className={`${styles.card} glass`}>
        <h1 className={styles.title}>Bem-vindo de volta</h1>
        <p className={styles.subtitle}>Faça login na sua conta para continuar</p>
        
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
            <label htmlFor="password">Senha</label>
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
              <label htmlFor="token">Código 2FA (Google Authenticator)</label>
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
            Entrar
          </button>
        </form>
        
        <div className={styles.footer}>
          Não tem uma conta? <Link href="/register">Cadastre-se</Link>
        </div>
      </div>
    </div>
  );
}
