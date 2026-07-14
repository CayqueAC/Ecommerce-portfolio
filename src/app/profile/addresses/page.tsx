import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";
import { revalidatePath } from "next/cache";

async function addAddress(formData: FormData) {
  "use server";
  const session = await getServerSession(authOptions);
  if (!session) return;

  await prisma.address.create({
    data: {
      userId: session.user.id,
      street: formData.get("street") as string,
      city: formData.get("city") as string,
      state: formData.get("state") as string,
      zipCode: formData.get("zipCode") as string,
    }
  });

  revalidatePath("/profile/addresses");
}

export default async function AddressesPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const addresses = await prisma.address.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className={styles.container}>
      <Link href="/profile" className={styles.backLink}>&larr; Voltar ao Perfil</Link>
      <h1 className={styles.title}>Meus Endereços</h1>

      <div className={styles.grid}>
        <div className={styles.listSection}>
          {addresses.length === 0 ? (
            <p className={styles.empty}>Você não tem nenhum endereço salvo.</p>
          ) : (
            addresses.map(addr => (
              <div key={addr.id} className={`${styles.card} glass`}>
                <h3>{addr.street}</h3>
                <p>{addr.city}, {addr.state}</p>
                <p>CEP: {addr.zipCode}</p>
                <p>{addr.country}</p>
              </div>
            ))
          )}
        </div>

        <div className={styles.formSection}>
          <div className={`${styles.card} glass`}>
            <h3>Adicionar Novo Endereço</h3>
            <form action={addAddress} className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Rua e Número</label>
                <input type="text" name="street" required className={styles.input} />
              </div>
              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label>Cidade</label>
                  <input type="text" name="city" required className={styles.input} />
                </div>
                <div className={styles.inputGroup}>
                  <label>Estado</label>
                  <input type="text" name="state" required className={styles.input} />
                </div>
              </div>
              <div className={styles.inputGroup}>
                <label>CEP</label>
                <input type="text" name="zipCode" required className={styles.input} />
              </div>
              <button type="submit" className={styles.btnPrimary}>Salvar Endereço</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
