import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="navbar-logo">FAMS</div>

      <div className="navbar-links">
        <Link to="/listas/Filmes">Filmes</Link>
        <Link to="/listas/Animes">Animes</Link>
        <Link to="/listas/Mangas">Mangas</Link>
        <Link to="/listas/Series">Series</Link>
        <Link to="/listas/Games"> + Games</Link>
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        Sair
      </button>
    </nav>
  );
}
