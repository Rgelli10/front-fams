import type { ItemResponse } from "../types/ItemResponse";

type ItemCardProps = {
  item: ItemResponse;
};

export default function ItemCard({ item }: ItemCardProps) {
  return (
    <div>
      <h3>{item.nome}</h3>
      <p>{item.genero}</p>
      <p>Nota: {item.classificacaoGeral}</p>
    </div>
  );
}
