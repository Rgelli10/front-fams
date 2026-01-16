import { api } from "../api/api";

export type CriarItemRequest = {
  tipo: string;
  genero: string;
  sinopse: string;
  avaliacao: number;
  descricao: string;
};

export function criarItem(data: CriarItemRequest) {
  return api.post("/listas", data);
}

export function buscarMinhaLista() {
  return api.get("/listas/minha");
}
