import { useState } from "react";
import { clientes as dadosIniciais } from "../data/dados";

export default function Clientes() {
    const [clientes, setClientes] = useState(dadosIniciais);
    const [mostrarForm, setMostrarForm] = useState(false);
    const [form, setForm] = useState({ nome: "", telefone: "" });

    function handleSubmit(e) {
        e.preventDefault();
        if (!form.nome || !form.telefone) return;
        const novo = {
            id: clientes.length + 1,
            nome: form.nome,
            telefone: form.telefone,
            ultimaVisita: "—",
            servicos: 0,
        };
        setClientes((prev) => [novo, ...prev]);
        setForm({ nome: "", telefone: "" });
        setMostrarForm(false);
    }

    return (
        <div className="secao">
            <div className="secao__cabecalho">
                <h2 className="secao__titulo">Clientes cadastrados</h2>
                <button
                    className="btn btn--primario"
                    onClick={() => setMostrarForm((v) => !v)}
                >
                    {mostrarForm ? "Cancelar" : "+ Novo cliente"}
                </button>
            </div>

            {mostrarForm && (
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-grupo">
                            <label className="form-label">Nome completo</label>
                            <input
                                className="form-input"
                                placeholder="Ex: Maria Silva"
                                value={form.nome}
                                onChange={(e) => setForm({ ...form, nome: e.target.value })}
                            />
                        </div>
                        <div className="form-grupo">
                            <label className="form-label">Telefone</label>
                            <input
                                className="form-input"
                                placeholder="(11) 99999-9999"
                                value={form.telefone}
                                onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="form-rodape">
                        <button type="submit" className="btn btn--primario">
                            Salvar cliente
                        </button>
                    </div>
                </form>
            )}

            <table className="tabela">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Telefone</th>
                        <th>Última visita</th>
                        <th>Serviços realizados</th>
                    </tr>
                </thead>
                <tbody>
                    {clientes.map((c) => (
                        <tr key={c.id}>
                            <td>{c.nome}</td>
                            <td>{c.telefone}</td>
                            <td>{c.ultimaVisita}</td>
                            <td>{c.servicos}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}