import { useState } from "react";
import { criarItem } from "../service/ListaService";

export default function CriarItemModal({ onSuccess }: { onSuccess: () => void }) {
  const [form, setForm] = useState({
    tipo: "",
    genero: "",
    sinopse: "",
    avaliacao: 0,
    descricao: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await criarItem(form);
    onSuccess();
  }

  return (
    <form onSubmit={handleSubmit}>
      <select onChange={e => setForm({ ...form, tipo: e.target.value })}>
        <option value="">Selecione</option>
        <option value="Filme">Filme</option>
        <option value="Anime">Anime</option>
        <option value="Manga">Manga</option>
        <option value="Serie">Serie</option>
        <option value="Game">Game</option>
      </select>

      <select onChange={e => setForm({ ...form, genero: e.target.value })}>
        <option>Ação</option>
        <option>Comédia</option>
        <option>Drama</option>
        <option>Ficção</option>
        <option>Suspense</option>
        <option>Terror</option>
      </select>

      <textarea placeholder="Sinopse" onChange={e => setForm({ ...form, sinopse: e.target.value })} />
      <input type="number" step="0.1" placeholder="Avaliação" onChange={e => setForm({ ...form, avaliacao: Number(e.target.value) })} />
      <textarea placeholder="Descrição pessoal" onChange={e => setForm({ ...form, descricao: e.target.value })} />

      <button type="submit">Salvar</button>
    </form>
  );
}
