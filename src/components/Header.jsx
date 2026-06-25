const titulos = {
    dashboard: "Dashboard",
    agendamentos: "Agendamentos",
    clientes: "Clientes",
};

export default function Header({ pagina }) {
    const hoje = new Date().toLocaleDateString("pt-BR", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
    });

    return (
        <header className="header">
            <h1 className="header__titulo">{titulos[pagina]}</h1>
            <div className="header__info">
                <span className="header__data">{hoje}</span>
                <div className="header__avatar">DR</div>
            </div>
        </header>
    );
} 