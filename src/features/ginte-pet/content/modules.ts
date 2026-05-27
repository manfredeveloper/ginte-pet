export const modules = [
  {
    number: '01',
    title: 'Agenda inteligente',
    description:
      'Agendamento de banho, tosa, consulta e procedimentos. Registro de faltas e comunicação automática com o tutor via WhatsApp.',
  },
  {
    number: '02',
    title: 'Prontuário do pet',
    description:
      'Registre informações, imagens e exames para acompanhar todo o histórico do animal. Compartilhe entre profissionais do pet shop.',
  },
  {
    number: '03',
    title: 'Hospedagem do pet',
    description:
      'Reservas registradas no sistema, com controle de check-in, check-out, observações e atendimentos durante a estadia.',
  },
  {
    number: '04',
    title: 'Controle de atendimento',
    description:
      'Registro completo de vacinações, exames, cirurgias, banho e tosa. Lembretes via WhatsApp evitam esquecimentos e faltas.',
  },
  {
    number: '05',
    title: 'Cadastro de pet, raça e espécie',
    description:
      'Perfil completo: ração preferida, alergias, peso, aniversário, vacinas e fotos. Cada visita acumula no histórico do animal.',
  },
  {
    number: '06',
    title: 'Vacinas e protocolos',
    description:
      'Configure protocolos de vacinação e o sistema mostra as próximas aplicações de cada pet automaticamente. Nada esquecido.',
  },
] as const;

export type GintePetModule = (typeof modules)[number];
export type GintePetModuleNumber = GintePetModule['number'];
