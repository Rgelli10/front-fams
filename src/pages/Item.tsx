import { useEffect, useState } from "react";
import { api } from "../api/Api";
import type { ItemResponse } from "../types/ItemResponse";

export default function Item({ id }: { id: number }) {
  const [item, setItem] = useState<ItemResponse | null>(null);

  useEffect(() => {
    api.get(`/items/${id}`).then(res => setItem(res.data));
  }, [id]);

  if (!item) return <p>Carregando...</p>;

  return (
    <div>
      <h1>{item.nome}</h1>
      <p>{item.descricaoGeral}</p>
      <p>Nota geral: {item.classificacaoGeral}</p>

      {item.temporadas && (
        <p>Temporadas: {item.temporadas}</p>
      )}
    </div>
  );
}

