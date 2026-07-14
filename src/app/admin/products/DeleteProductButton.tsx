"use client";

import { useTransition } from "react";
import { deleteProduct } from "./actions";

export default function DeleteProductButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => {
        if (confirm("Tem certeza que deseja excluir este produto? Esta ação não pode ser desfeita.")) {
          startTransition(async () => {
            const res = await deleteProduct(id);
            if (res && res.error) {
              alert(res.error);
            }
          });
        }
      }}
      disabled={isPending}
      style={{
        color: "#ef4444",
        backgroundColor: "transparent",
        border: "none",
        fontWeight: "600",
        cursor: isPending ? "not-allowed" : "pointer",
        padding: "0.25rem 0.5rem"
      }}
    >
      {isPending ? "Excluindo..." : "Excluir"}
    </button>
  );
}
