export default function Sidebar({ paginaAtiva, setPagina }) {
    const itens = [
        { id: "dashboard", icone: "◈", label: "Dashboard" },
        { id: "agendamentos", icone: "◷", label: "Agendamentos" },
        { id: "clientes", icone: "◎", label: "Clientes" },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar__marca">
                <div className="sidebar__logo">Lumina</div>
                <div className="sidebar__subtitulo">Painel Admin</div>
            </div>

            <nav className="sidebar__nav">
                {itens.map((item) => (
                    <button
                        key={item.id}
                        className={`sidebar__item ${paginaAtiva === item.id ? "sidebar__item--ativo" : ""}`}
                        onClick={() => setPagina(item.id)}
                    >
                        <span className="sidebar__icone">{item.icone}</span>
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="sidebar__rodape">
                Lumina Estética © 2025
            </div>
        </aside>
    );
}