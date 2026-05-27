// TODO: substituir por depoimentos reais. Placeholders plausíveis para pet
// shop, clínica veterinária, hospedagem, banho e tosa.
export const testimonials = [
  {
    id: 'amanda-petshop',
    quote:
      'Banho e tosa marcado por aplicativo, lembrete chega pelo WhatsApp no dia anterior. O tutor confirma sem ligar e a fila do sábado deixou de virar caos.',
    name: 'Amanda Ribeiro',
    company: 'Pet Shop Amanda',
  },
  {
    id: 'rafael-vet',
    quote:
      'Prontuário do pet com foto do antes e depois de cada tratamento. Voltas de checkup ficam visuais — eu mostro evolução pro tutor sem precisar lembrar de cabeça.',
    name: 'Dr. Rafael Tonelli',
    company: 'Clínica Vet Forneria',
  },
  {
    id: 'patricia-hospedagem',
    quote:
      'Hospedagem com check-in pelo sistema. Cada pet tem observação de alimentação, medicação e brincadeira. O tutor recebe foto durante a estadia.',
    name: 'Patrícia Vellozo',
    company: 'Hotel Pet Bella',
  },
  {
    id: 'marcio-banho',
    quote:
      'Tags na comanda — "tosa", "banho", "tartárico" — eu busco todos os pets em tratamento de uma vez. Em pet shop com 12 funcionários, isso vale ouro.',
    name: 'Márcio Aguiar',
    company: 'Pet & Cia',
  },
  {
    id: 'lara-internacao',
    quote:
      'Veterinária 24h, internação contínua. A prescrição de medicação fica no prontuário do pet, todo plantonista lê o mesmo histórico. Erro de dose zerou.',
    name: 'Dra. Lara Mendonça',
    company: 'Vet 24h Mendonça',
  },
  {
    id: 'gustavo-racao',
    quote:
      'Loja virtual de ração com entrega. O painel do entregador mostra rota do dia. Cliente recebe ração mensal por assinatura — contrato automático faturado.',
    name: 'Gustavo Falcão',
    company: 'Ração Direta',
  },
  {
    id: 'beatriz-vacina',
    quote:
      'Pet shop com vacinação móvel — vans com vet em bairros. O cadastro de raça/peso/protocolo do pet sincroniza com a unidade fixa, sem digitar duas vezes.',
    name: 'Beatriz Lima',
    company: 'Vacina Pet Móvel',
  },
  {
    id: 'ricardo-tosa',
    quote:
      'Tosa criativa com foto enviada pelo WhatsApp pro tutor antes da publicação. Cliente aprova ou pede ajuste antes do animal sair pelado da casinha.',
    name: 'Ricardo Brito',
    company: 'Tosa Brito',
  },
  {
    id: 'yuki-exoticos',
    quote:
      'Atendimento de exóticos: aves, répteis, roedores. Cada espécie tem ficha de anamnese diferente. O sistema separa por espécie sem misturar protocolo.',
    name: 'Dr. Yuki Tanaka',
    company: 'Vet Exóticos Tanaka',
  },
  {
    id: 'paulo-aquario',
    quote:
      'Pet shop com aquariofilia. Cadastro de peixe ornamental, controle de estoque por kit e venda casada de ração + equipamento. Margem aumentou 22%.',
    name: 'Paulo Henrique Caetano',
    company: 'Aquário Pão Quente',
  },
  {
    id: 'sandra-rural',
    quote:
      'Atendimento veterinário rural — gado, equinos. NFSe pra serviço, NFe pra venda de medicamento. Tudo na mesma plataforma, mesmo CNPJ.',
    name: 'Dra. Sandra Bertoletti',
    company: 'Vet Rural Sandra',
  },
  {
    id: 'thiago-adestrador',
    quote:
      'Adestramento com pacote de 10 aulas. Contrato gera a NFSe recorrente, agenda emite lembrete e cliente recebe relatório de evolução por sessão.',
    name: 'Thiago Reis',
    company: 'Adestra Reis',
  },
  {
    id: 'eduarda-cremacao',
    quote:
      'Cremação pet com humanidade. Cada animal tem ficha, cliente recebe nota fiscal e certificado. Momento delicado tratado com sistema delicado.',
    name: 'Eduarda Salles',
    company: 'Pet Eternidade',
  },
  {
    id: 'wagner-bem-estar',
    quote:
      'Hospedagem com piscina, área externa, banho e tosa. Cada serviço extra entra na comanda do pet. Fechamento de conta na saída sem surpresa.',
    name: 'Wagner Andrade',
    company: 'Hotel Pet Bem-Estar',
  },
  {
    id: 'mirela-castracao',
    quote:
      'Castração com pacote pós-op: consulta de retorno, medicação, retirada de pontos. Tudo agendado de uma vez, tutor não esquece, recuperação não falha.',
    name: 'Dra. Mirela Caldas',
    company: 'Clínica Castra Pet',
  },
] as const;

export type GintePetTestimonial = (typeof testimonials)[number];
