export const faq = [
  {
    id: 'q1',
    question: 'Como funciona o cadastro do pet?',
    answer:
      'Cada pet tem perfil completo com raça, espécie, ração preferida, alergias, peso, aniversário, vacinas e fotos. Cada visita acumula no histórico, e o sistema mantém vínculo com o tutor para comunicação automática.',
  },
  {
    id: 'q2',
    question: 'O sistema controla vacinas e protocolos?',
    answer:
      'Sim. Você define os protocolos de vacinação e o sistema mostra as próximas aplicações de cada pet automaticamente, com lembrete pro tutor via WhatsApp. Nada esquecido, nada duplicado.',
  },
  {
    id: 'q3',
    question: 'Posso registrar internações no sistema?',
    answer:
      'Sim. Coleta e registro de informações sobre animais internados: histórico de atendimento, exames, prescrição de medicamentos. A equipe acompanha em tempo real, sem perder dado.',
  },
  {
    id: 'q4',
    question: 'Como funciona a hospedagem do pet?',
    answer:
      'Todas as reservas ficam registradas, com check-in, check-out, observações da estadia e atendimentos realizados. O tutor recebe atualizações pelo WhatsApp se quiser.',
  },
  {
    id: 'q5',
    question: 'O sistema atende clínica veterinária?',
    answer:
      'Sim. Inclui prontuário veterinário, anamnese, vacinas, internações e prescrição. Para o veterinário-clínico, você ainda tem agendamento, controle financeiro e fiscal integrado.',
  },
  {
    id: 'q6',
    question: 'Tem controle de delivery de ração e produtos?',
    answer:
      'Sim. Loja virtual integrada com painel do entregador, controle de entregas, taxas e resumo dos pedidos. Ideal para pet shop que vende ração online ou faz entrega de produtos a domicílio.',
  },
] as const;

export type GintePetFaqItem = (typeof faq)[number];
