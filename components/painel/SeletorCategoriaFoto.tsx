"use client";

import { useState, useTransition } from "react";
import { definirCategoriaFoto } from "@/app/painel/(protegido)/obra/midia-actions";
import { CATEGORIAS_FOTO } from "@/lib/categoriasFoto";

/** Troca a categoria direto na lista de fotos, salvando na hora. */
export function SeletorCategoriaFoto({
  id,
  titulo,
  inicial,
}: {
  id: string;
  titulo: string;
  inicial: string;
}) {
  const [valor, setValor] = useState(inicial);
  const [aviso, setAviso] = useState<{ ok: boolean; mensagem: string } | null>(null);
  const [salvando, iniciar] = useTransition();

  function mudar(novo: string) {
    const anterior = valor;
    setValor(novo);
    setAviso(null);
    iniciar(async () => {
      try {
        const resultado = await definirCategoriaFoto(id, novo);
        setAviso(resultado);
        if (!resultado.ok) setValor(anterior);
      } catch {
        setValor(anterior);
        setAviso({ ok: false, mensagem: "Erro ao salvar." });
      }
    });
  }

  return (
    <div className="flex items-center gap-3">
      <select
        aria-label={`Categoria de ${titulo}`}
        value={valor}
        disabled={salvando}
        onChange={(e) => mudar(e.target.value)}
        className="border border-borda bg-paper px-3 py-2 text-ink focus:border-lacre focus:outline-none disabled:opacity-50"
      >
        <option value="">Sem categoria</option>
        {CATEGORIAS_FOTO.map((c) => (
          <option key={c.id} value={c.id}>
            {c.label}
          </option>
        ))}
      </select>
      <span
        role="status"
        className={`meta ${aviso && !aviso.ok ? "text-lacre" : "text-chumbo-lt"}`}
      >
        {salvando ? "Salvando…" : aviso?.mensagem}
      </span>
    </div>
  );
}
