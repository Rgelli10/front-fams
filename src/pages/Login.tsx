import { useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { cadastrarUsuario } from "../service/UsuarioService";
import "./Login.css";

export default function Login() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [mode, setMode] = useState<"login" | "register">("login");

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");

  const [rememberMe, setRememberMe] = useState(false);


  useEffect(() => {
    const savedEmail = localStorage.getItem("remember_email");
    const savedSenha = localStorage.getItem("remember_senha");

    if (savedEmail && savedSenha) {
      setEmail(savedEmail);
      setSenha(savedSenha);
      setRememberMe(true);
    }
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    if (rememberMe) {
      localStorage.setItem("remember_email", email);
      localStorage.setItem("remember_senha", senha);
    } else {
      localStorage.removeItem("remember_email");
      localStorage.removeItem("remember_senha");
    }

    try {
      await login(email, senha);
      navigate("/");

    } catch (error) {
      alert("Usuário ou senha inválidos");
    }

  }


  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();

    try {
      await cadastrarUsuario({
        nome,
        email,
        senha,
      });

      // feedback simples
      alert("Usuário cadastrado com sucesso!");

      // limpa campos
      setNome("");
      setEmail("");
      setSenha("");

      // volta para login
      setMode("login");
    } catch (error) {
      alert("Erro ao cadastrar usuário");
    }
  }


  return (
    <div className="login-container">
      <div className="card">
        <div className="card-header">
          <h3>{mode === "login" ? "Sign In" : "Cadastro"}</h3>
        </div>

        <div className="card-body">
          {mode === "login" ? (
            /* LOGIN */
            <form onSubmit={handleLogin}>
              <div className="input-group form-group">
                <div className="input-group-prepend">
                  <span className="input-group-text">
                    <i className="fas fa-user"></i>
                  </span>
                </div>
                <input
                  type="email"
                  className="form-control"
                  placeholder="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="input-group form-group">
                <div className="input-group-prepend">
                  <span className="input-group-text">
                    <i className="fas fa-key"></i>
                  </span>
                </div>
                <input
                  type="password"
                  className="form-control"
                  placeholder="senha"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  required
                />
              </div>

              {mode === "login" && (
                <div className="form-group d-flex justify-content-between align-items-center mt-3">

                  {/* LEMBRE-ME */}
                  <div className="form-check remember pl-0">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="rememberMe"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <label className="form-check-label ml-2" htmlFor="rememberMe">
                      Lembre-me
                    </label>
                  </div>

                  {/* BOTÃO LOGIN */}
                  <button type="submit" className="btn login_btn">
                    Login
                  </button>

                </div>
              )}

            </form>
          ) : (
            /* CADASTRO */
            <form onSubmit={handleRegister}>
              <div className="input-group form-group">
                <div className="input-group-prepend">
                  <span className="input-group-text">
                    <i className="fas fa-id-card"></i>
                  </span>
                </div>
                <input
                  type="text"
                  className="form-control"
                  placeholder="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                />
              </div>

              <div className="input-group form-group">
                <div className="input-group-prepend">
                  <span className="input-group-text">
                    <i className="fas fa-user"></i>
                  </span>
                </div>
                <input
                  type="email"
                  className="form-control"
                  placeholder="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="input-group form-group">
                <div className="input-group-prepend">
                  <span className="input-group-text">
                    <i className="fas fa-key"></i>
                  </span>
                </div>
                <input
                  type="password"
                  className="form-control"
                  placeholder="senha"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <button type="submit" className="btn login_btn">
                  Concluir
                </button>
              </div>
            </form>
          )}
        </div>


        <div className="card-footer">
          {mode === "login" ? (
            <div className="d-flex justify-content-center align-items-center links gap-1">
              <span>Não tem conta?</span>
              <button
                type="button"
                className="btn btn-link p-0"
                onClick={() => setMode("register")}
              >
                Cadastre-se
              </button>
            </div>
          ) : (
            <div className="d-flex justify-content-center align-items-center links gap-1">
              <span>Já tem conta?</span>
              <button
                type="button"
                className="btn btn-link p-0"
                onClick={() => setMode("login")}
              >
                Voltar para login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
