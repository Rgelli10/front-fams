import { api } from "../api/api";

export function buscarItemPorId(id: number) {
  return api.get(`/items/${id}`);
}

export function listarPorGenero(genero: string) {
  return api.get(`/listas/${genero}`);
}
