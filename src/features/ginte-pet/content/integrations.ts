// Integrações listadas no PDF Ginte Pet:
// Aplicativos: SEUPOS, SEUPOS Hub, CONNECT.
// Soluções Integradas (escolhidas as 3 mais visíveis): WhatsApp, Boleto, IMendes.
export const integrations = [
  {
    id: 'seupos',
    name: 'SEUPOS',
    description: 'PDV em Android, iOS e maquininhas POS.',
    status: 'active',
  },
  {
    id: 'seupos-hub',
    name: 'SEUPOS Hub',
    description: 'PDV direto nas adquirentes.',
    status: 'active',
  },
  {
    id: 'imendes',
    name: 'IMendes',
    description: 'Correção tributária automática.',
    status: 'active',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    description: 'Confirmação de banho, vacina e atendimento.',
    status: 'active',
  },
  {
    id: 'boleto',
    name: 'Boleto bancário',
    description: 'Emissão integrada com principais bancos.',
    status: 'active',
  },
] as const;

export type GintePetIntegration = (typeof integrations)[number];
export type GintePetIntegrationId = GintePetIntegration['id'];
export type GintePetIntegrationStatus = GintePetIntegration['status'];
