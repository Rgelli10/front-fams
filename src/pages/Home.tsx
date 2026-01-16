import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1>Bem-vindo ao FAMS 🎬</h1>
      <p>Escolha um gênero para explorar:</p>

      <div style={{ display: "flex", gap: "16px", marginTop: "20px" }}>
        <Link to="/listas/Dashboard">Pagina Inicial</Link>
        <Link to="/listas/MinhaLista">Minhas Listas</Link>
        <Link to="/listas/MelhoresAvaliados">Melhores Avaliados</Link>
        <Link to="/listas/Comentarios">Comentarios</Link>
      </div>
    </div>
  );
}
