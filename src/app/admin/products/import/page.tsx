import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";
import { revalidatePath } from "next/cache";

function parseCSVRow(row: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < row.length; i++) {
    const char = row[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim().replace(/^"|"$/g, '')); // remove quotes if any
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim().replace(/^"|"$/g, ''));
  return result;
}

async function processCSV(formData: FormData) {
  "use server";
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") return;

  const file = formData.get("csvFile") as File;
  if (!file) return;

  const text = await file.text();
  const rows = text.split("\n").map(r => r.trim()).filter(r => r.length > 0);
  
  // Assumes CSV header: name,description,price,stock,imageUrl
  const productsToCreate = [];
  
  for (let i = 1; i < rows.length; i++) { // skip header
    const cols = parseCSVRow(rows[i]);
    if (cols.length >= 4) {
      productsToCreate.push({
        name: cols[0],
        description: cols[1],
        price: parseFloat(cols[2]) || 0,
        stock: parseInt(cols[3], 10) || 0,
        imageUrl: cols[4] || null,
      });
    }
  }

  if (productsToCreate.length > 0) {
    await prisma.product.createMany({
      data: productsToCreate
    });
  }

  revalidatePath("/admin/products");
  revalidatePath("/");
  redirect("/admin");
}

export default async function ImportCSVPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") redirect("/login");

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link href="/admin" className={styles.backLink}>&larr; Voltar ao Painel</Link>
        <h1 className={styles.title}>Importação de Produtos via CSV</h1>
      </div>

      <div className={styles.card}>
        <p className={styles.description}>
          Faça o upload de uma planilha CSV para cadastrar vários produtos de uma vez.
        </p>
        
        <div className={styles.alert}>
          <strong>Formato obrigatório (cabeçalho exato):</strong><br/>
          <code style={{ background: '#e2e8f0', padding: '0.2rem 0.5rem', borderRadius: '4px', marginTop: '0.5rem', display: 'inline-block' }}>name,description,price,stock,imageUrl</code>
        </div>

        <form action={processCSV} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="csvFile">Selecione o arquivo (.csv)</label>
            <input type="file" id="csvFile" name="csvFile" accept=".csv" required className={styles.fileInput} />
          </div>

          <button type="submit" className={styles.btnPrimary}>Importar Produtos</button>
        </form>
      </div>
    </div>
  );
}
