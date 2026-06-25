import { useState } from "react";
import { agendamentos as dadosIniciais } from "../data/dados";

const labelStatus = {
    "aguardando": "Aguardando",
    "em-atendimento": "Em atendimento",
    "finalizado": "Finalizado",
};

const proximoStatus = {
    "aguardando": "em-atendimento",
    "em-atendimento": "finalizado",
    "finalizado": "finalizado",
};

export default function Agendamentos() {
    const [lista, setLista] = useState(dadosIniciais);

    function avancarStatus(id) {
        setLista((prev) =>
            prev.map((a) =>
                a.id === id ? { ...a, status: proximoStatus[a.status] } : a
            )
        );
    }

    return (
        <div className="secao">
            <div className="secao__cabecalho">
                <h2 className="secao__titulo">Todos os agendamentos</h2>
                <span style={{ fontSize: "0.78rem", color: "var(--cor-texto-suave)" }}>
                    {lista.length} agendamentos hoje
                </span>
            </div>
            <table className="tabela">
                <thead>
                    <tr>
                        <th>Cliente</th>
                        <th>Serviço</th>
                        <th>Horário</th>
                        <th>Status</th>
                        <th>Ação</th>
                    </tr>
                </thead>
                <tbody>
                    {lista.map((a) => (
                        <tr key={a.id}>
                            <td>{a.cliente}</td>
                            <td>{a.servico}</td>
                            <td>{a.horario}</td>
                            <td>
                                <span className={`status status--${a.status}`}>
                                    {labelStatus[a.status]}
                                </span>
                            </td>
                            <td>
                                {a.status !== "finalizado" && (
                                    <button
                                        className="btn btn--ghost"
                                        style={{ padding: "6px 14px", fontSize: "0.72rem" }}
                                        onClick={() => avancarStatus(a.id)}
                                    >
                                        {a.status === "aguardando" ? "Iniciar" : "Finalizar"}
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}