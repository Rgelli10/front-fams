import { api } from "../api/api";

type CadastroRequest = {
  nome: string;
  email: string;
  senha: string;
};

export function cadastrarUsuario(data: CadastroRequest) {
  return api.post("/usuarios", data);
}
