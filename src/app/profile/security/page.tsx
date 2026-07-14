"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function SecurityPage() {
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");
  const [isEnabled, setIsEnabled] = useState(false); // Deveria vir do banco, simulado para UI

  const handleGenerate = async () => {
    const res = await fetch("/api/auth/2fa/generate", { method: "POST" });
    const data = await res.json();
    if (data.qrCodeUrl) {
      setQrCodeUrl(data.qrCodeUrl);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/2fa/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token })
    });
    
    const data = await res.json();
    if (data.success) {
      setIsEnabled(true);
      setMessage("Autenticação de 2 Fatores habilitada com sucesso!");
    } else {
      setMessage(data.error || "Código inválido.");
    }
  };

  return (
    <div className={styles.container}>
      <Link href="/profile" className={styles.backLink}>&larr; Voltar ao Perfil</Link>
      
      <h1 className={styles.title}>Segurança da Conta</h1>
      
      <div className={`${styles.card} glass`}>
        <h2>Autenticação de Dois Fatores (2FA)</h2>
        <p className={styles.desc}>
          Adicione uma camada extra de segurança à sua conta exigindo um código de verificação sempre que fizer login.
        </p>

        {isEnabled ? (
          <div className={styles.success}>
            Seu 2FA já está ativado e protegendo sua conta!
          </div>
        ) : (
          <div className={styles.setup}>
            {!qrCodeUrl ? (
              <button onClick={handleGenerate} className={styles.btnPrimary}>
                Configurar 2FA (Gerar QR Code)
              </button>
            ) : (
              <div className={styles.verifyStep}>
                <p>1. Escaneie o QR Code abaixo com o Google Authenticator ou Authy:</p>
                <div className={styles.qrContainer}>
                  <Image src={qrCodeUrl} alt="QR Code" width={200} height={200} />
                </div>
                
                <p>2. Digite o código de 6 dígitos gerado pelo aplicativo:</p>
                <form onSubmit={handleVerify} className={styles.form}>
                  <input
                    type="text"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="000000"
                    maxLength={6}
                    className={styles.input}
                  />
                  <button type="submit" className={styles.btnPrimary}>Verificar e Ativar</button>
                </form>
              </div>
            )}
            
            {message && (
              <div className={styles.message}>
                {message}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
