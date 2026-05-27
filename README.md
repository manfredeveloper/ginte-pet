# Ginte Pet

Landing page do **Ginte Pet** — sistema para pet shops, clinicas veterinarias e centros de hospedagem.

## Diferenciais visuais

- **Hero com PetProfileMock** — mockup de ficha do pet com avatar, raca, tutor, proximas vacinas e ultimo atendimento
- **Secao exclusiva: Ficha do Pet** — VaccineTimelineMock com timeline de vacinacao colorida (verde=aplicada, amarelo=agendada, cinza=proxima)
- **Delivery mantido** — pet shops fazem delivery de racao e acessorios
- **Sem PDV** — secao removida

## Modulos do produto

- Agenda inteligente
- Prontuario do pet
- Hospedagem do pet
- Controle de atendimento
- Cadastro de pet, raca e especie
- Vacinas e protocolos

## Integracoes

SEUPOS, SEUPOS Hub, IMendes, WhatsApp, Boleto bancario

## Stack

Next.js 15 (App Router) | TypeScript | Tailwind CSS v4 | shadcn/ui

## Estrutura

```
src/
  app/ginte-pet/        # Rota da LP
  features/ginte-pet/   # Componentes e conteudo
    components/          # 17+ componentes (hero, mocks, secoes)
    content/             # Dados (modulos, features, FAQ, SEO, JSON-LD)
  config/ginte-pet.ts   # WhatsApp, telefone, email
```

---

Desenvolvido por [@manfredeveloper](https://github.com/manfredeveloper)
