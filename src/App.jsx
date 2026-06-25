import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Agendamentos from "./pages/Agendamentos";
import Clientes from "./pages/Clientes";

function Login({ onLogin }) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (usuario === "admin" && senha === "lumina123") {
      onLogin();
    } else {
      setErro("Usuário ou senha incorretos.");
    }
  }

  return (
    <div className="login-tela">
      <div className="login-card">
        <div className="login-logo">Lumina</div>
        <div className="login-subtitulo">Painel Administrativo</div>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-grupo">
            <label className="form-label">Usuário</label>
            <input
              className="form-input"
              placeholder="admin"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
            />
          </div>
          <div className="form-grupo">
            <label className="form-label">Senha</label>
            <input
              className="form-input"
              type="password"
              placeholder="••••••••"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
          </div>
          {erro && (
            <p style={{ fontSize: "0.78rem", color: "#E53E3E" }}>{erro}</p>
          )}
          <button type="submit" className="login-btn">Entrar</button>
        </form>
        <p className="login-dica">usuário: admin · senha: lumina123</p>
      </div>
    </div>
  );
}

export default function App() {
  const [logado, setLogado] = useState(false);
  const [pagina, setPagina] = useState("dashboard");

  if (!logado) return <Login onLogin={() => setLogado(true)} />;

  const paginas = {
    dashboard:    <Dashboard setPagina={setPagina} />,
    agendamentos: <Agendamentos />,
    clientes:     <Clientes />,
  };

  return (
    <div className="layout">
      <Sidebar paginaAtiva={pagina} setPagina={setPagina} />
      <div className="conteudo-principal">
        <Header pagina={pagina} />
        <main className="pagina">{paginas[pagina]}</main>
      </div>
    </div>
  );
}