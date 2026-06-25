export const agendamentos = [
  { id: 1, cliente: "Ana Paula Souza",    servico: "Limpeza de Pele",      horario: "09:00", status: "finalizado" },
  { id: 2, cliente: "Beatriz Lima",       servico: "Design de Sobrancelha", horario: "10:00", status: "em-atendimento" },
  { id: 3, cliente: "Carla Mendes",       servico: "Botox",                horario: "11:00", status: "aguardando" },
  { id: 4, cliente: "Daniela Rocha",      servico: "Peeling Químico",      horario: "13:00", status: "aguardando" },
  { id: 5, cliente: "Fernanda Costa",     servico: "Microagulhamento",     horario: "14:00", status: "aguardando" },
  { id: 6, cliente: "Gabriela Martins",   servico: "Hidratação Profunda",  horario: "15:00", status: "aguardando" },
  { id: 7, cliente: "Helena Ferreira",    servico: "Limpeza de Pele",      horario: "16:00", status: "aguardando" },
];

export const clientes = [
  { id: 1, nome: "Ana Paula Souza",   telefone: "(11) 98765-4321", ultimaVisita: "25/06/2025", servicos: 8  },
  { id: 2, nome: "Beatriz Lima",      telefone: "(11) 91234-5678", ultimaVisita: "20/06/2025", servicos: 3  },
  { id: 3, nome: "Carla Mendes",      telefone: "(11) 99876-5432", ultimaVisita: "15/06/2025", servicos: 12 },
  { id: 4, nome: "Daniela Rocha",     telefone: "(11) 97654-3210", ultimaVisita: "10/06/2025", servicos: 5  },
  { id: 5, nome: "Fernanda Costa",    telefone: "(11) 96543-2109", ultimaVisita: "05/06/2025", servicos: 1  },
  { id: 6, nome: "Gabriela Martins",  telefone: "(11) 95432-1098", ultimaVisita: "01/06/2025", servicos: 7  },
  { id: 7, nome: "Helena Ferreira",   telefone: "(11) 94321-0987", ultimaVisita: "28/05/2025", servicos: 2  },
];

export const resumoDia = {
  agendamentosHoje: 7,
  finalizados: 1,
  emAtendimento: 1,
  faturamentoEstimado: "R$ 1.240,00",
};