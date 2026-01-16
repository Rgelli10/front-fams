import { useEffect, useState } from "react";
import { api } from "../api/Api";
import ItemCard from "../components/ItemCard";
import type { ItemResponse } from "../types/ItemResponse";

export default function Lista({ genero }: { genero: string }) {
  const [itens, setItens] = useState<ItemResponse[]>([]);

  useEffect(() => {
    api.get(`/listas/${genero}`).then(res => setItens(res.data));
  }, [genero]);

  return (
    <div>
      {itens.map(item => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
