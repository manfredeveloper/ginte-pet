export const features = [
  {
    number: '01',
    title: 'Internações',
    description:
      'Coleta e registro de informações sobre animais internados: histórico, exames e prescrição de medicamentos com acompanhamento pela equipe.',
  },
  {
    number: '02',
    title: 'Tags e anamnese',
    description:
      'Tags otimizam a busca na comanda (ex: "tosa"). Anamnese completa: idade, patologia, peso, alergias — tudo que o veterinário precisa.',
  },
  {
    number: '03',
    title: 'Controle de delivery',
    description:
      'Loja virtual para ração, acessórios e produtos. Painel do entregador, controle de entregas, taxas e resumo dos pedidos.',
  },
  {
    number: '04',
    title: 'Documentos fiscais',
    description:
      'NFe, NFCe e NFSe integradas com Receita Federal e prefeituras de todo o Brasil. Entrada automática de notas via XML.',
  },
  {
    number: '05',
    title: 'Vendas e ordens de serviço',
    description:
      'Pedido de venda, OS, orçamento e condicional. Cotações para fornecedores e envio pelo WhatsApp direto pelo sistema.',
  },
  {
    number: '06',
    title: 'Painel do Contador',
    description:
      'Seu contador recebe todos os documentos do pet shop de forma imediata e gratuita, direto pela plataforma. Fechamento em horas.',
  },
] as const;

export type GintePetFeature = (typeof features)[number];
export type GintePetFeatureNumber = GintePetFeature['number'];
