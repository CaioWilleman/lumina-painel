import { agendamentos, resumoDia } from "../data/dados";

const labelStatus = {
    "aguardando": "Aguardando",
    "em-atendimento": "Em atendimento",
    "finalizado": "Finalizado",
};

export default function Dashboard({ setPagina }) {
    const proximos = agendamentos.slice(0, 5);

    return (
        <div>
            <div className="resumo-grid">
                <div className="card-resumo">
                    <div className="card-resumo__label">Agendamentos hoje</div>
                    <div className="card-resumo__valor">{resumoDia.agendamentosHoje}</div>
                </div>
                <div className="card-resumo">
                    <div className="card-resumo__label">Finalizados</div>
                    <div className="card-resumo__valor">{resumoDia.finalizados}</div>
                </div>
                <div className="card-resumo">
                    <div className="card-resumo__label">Em atendimento</div>
                    <div className="card-resumo__valor">{resumoDia.emAtendimento}</div>
                </div>
                <div className="card-resumo">
                    <div className="card-resumo__label">Faturamento estimado</div>
                    <div className="card-resumo__valor card-resumo__valor--acento">
                        {resumoDia.faturamentoEstimado}
                    </div>
                </div>
            </div>

            <div className="secao">
                <div className="secao__cabecalho">
                    <h2 className="secao__titulo">Próximos agendamentos</h2>
                    <button className="btn btn--ghost" onClick={() => setPagina("agendamentos")}>
                        Ver todos
                    </button>
                </div>
                <table className="tabela">
                    <thead>
                        <tr>
                            <th>Cliente</th>
                            <th>Serviço</th>
                            <th>Horário</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {proximos.map((a) => (
                            <tr key={a.id}>
                                <td>{a.cliente}</td>
                                <td>{a.servico}</td>
                                <td>{a.horario}</td>
                                <td>
                                    <span className={`status status--${a.status}`}>
                                        {labelStatus[a.status]}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}