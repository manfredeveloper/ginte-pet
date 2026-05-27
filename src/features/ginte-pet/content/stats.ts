export const stats = [
  { value: 'Vacinas', label: 'Protocolos automáticos' },
  { value: 'Banho', label: 'Hospedagem e tosa controladas' },
  { value: 'Delivery', label: 'Loja virtual integrada' },
  { value: 'BR', label: 'Suporte em português' },
] as const;

export type GintePetStat = (typeof stats)[number];
