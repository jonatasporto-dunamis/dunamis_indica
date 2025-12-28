import Link from "next/link";

const sections = [
  {
    title: "Objetivo do programa",
    content:
      "Incentivar clientes, parceiros e profissionais a indicarem novos clientes para a Dunamis Grow, com recompensas financeiras conforme o nível do indicador.",
  },
  {
    title: "Quem pode participar",
    content:
      "Qualquer pessoa física ou jurídica que seja cliente, ex-cliente, parceiro ou profissional do mercado, esteja cadastrada no sistema de indicações e concorde integralmente com este regulamento.",
  },
  {
    title: "Níveis e comissões",
    items: [
      "Bronze: 10% da primeira mensalidade do cliente indicado + bônus único de R$100 na primeira indicação fechada.",
      "Prata: 15% da primeira mensalidade do cliente indicado + bônus único de R$100 na primeira indicação fechada.",
      "Ouro: 20% da primeira mensalidade do cliente indicado + bônus único de R$100 na primeira indicação fechada.",
      "O bônus de R$100 é concedido apenas uma vez por indicador, após a primeira indicação convertida em cliente ativo.",
    ],
  },
  {
    title: "Condições para validação da indicação",
    items: [
      "Indicação registrada previamente no sistema oficial da Dunamis Grow.",
      "Cliente indicado não pode estar em negociação ativa ou já registrado no CRM.",
      "Contrato efetivamente fechado e primeiro pagamento realizado.",
    ],
  },
  {
    title: "Pagamento das comissões",
    items: [
      "Liberado após confirmação do primeiro pagamento do cliente indicado.",
      "Pagamento via PIX ou desconto em mensalidade, quando aplicável.",
      "Prazo informado no momento da liberação da comissão.",
    ],
  },
  {
    title: "Acompanhamento",
    content:
      "O indicador acompanha indicações, status, conversões e comissões por meio do painel exclusivo da Dunamis Grow.",
  },
  {
    title: "Regras gerais",
    items: [
      "A Dunamis Grow pode auditar, validar ou recusar indicações fora do regulamento.",
      "Fraude ou tentativa de burlar o sistema resulta em cancelamento da participação.",
      "Níveis podem ser ajustados conforme critérios internos de performance, volume e parceria.",
      "O regulamento pode ser atualizado a qualquer momento, respeitando direitos já adquiridos.",
    ],
  },
  {
    title: "Vigência",
    content:
      "Válido até 31 de dezembro de 2026, podendo ser prorrogado ou encerrado a critério da Dunamis Grow.",
  },
];

export default function RegulamentoPage() {
  return (
    <div className="min-h-screen bg-white text-[var(--brand-dark)]">
      <header className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2 text-lg font-bold">
            <span className="h-3 w-3 rounded-full bg-[var(--brand-green)]" />
            Dunamis Indica
          </div>
          <Link href="/" className="btn-secondary h-10 px-4 text-sm">
            Voltar para início
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12 space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-[var(--brand-green)]">
            Regulamento do Programa de Indicações · Vigência até 31/12/2026
          </p>
          <h1 className="text-3xl font-bold text-[var(--brand-dark)]">Dunamis Indica – Dunamis Grow</h1>
          <p className="text-sm text-gray-700">
            Ao participar do Programa Dunamis Indica, o indicador declara que leu, compreendeu e concorda integralmente
            com este regulamento.
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((section) => (
            <div key={section.title} className="card p-5">
              <h2 className="text-lg font-semibold text-[var(--brand-dark)]">{section.title}</h2>
              {section.content && <p className="mt-2 text-sm text-gray-700">{section.content}</p>}
              {section.items && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
