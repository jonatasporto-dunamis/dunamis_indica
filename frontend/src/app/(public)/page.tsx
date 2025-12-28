import Link from "next/link";

const steps = [
  {
    title: "Cadastre-se",
    description: "Entre no programa em poucos cliques e aceite o regulamento.",
  },
  {
    title: "Envie indicações",
    description: "Registre empresas qualificadas com o contato direto do responsável.",
  },
  {
    title: "Ganhe até 20%",
    description: "Acompanhe o status, feche negócios e receba suas comissões.",
  },
];

const levels = [
  {
    name: "Bronze",
    detail: "Entrada no programa",
    highlight: "10% da primeira mensalidade + bônus único de R$100 na primeira indicação fechada",
  },
  {
    name: "Prata",
    detail: "Consistência em indicações",
    highlight: "15% da primeira mensalidade + bônus único de R$100 na primeira indicação fechada",
  },
  {
    name: "Ouro",
    detail: "Top partners",
    highlight: "20% da primeira mensalidade + bônus único de R$100 na primeira indicação fechada",
  },
];

const rules = [
  "Somente indicações com contato direto do responsável.",
  "Status inicial recebido, análise rápida pela equipe.",
  "Pagamentos mediante fechamento do contrato.",
  "Usuários bloqueados não podem enviar novas indicações.",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-[var(--brand-dark)]">
      <header className="fixed inset-x-0 top-0 z-20 border-b border-gray-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <div className="flex items-center gap-2 text-lg font-bold">
            <span className="h-3 w-3 rounded-full bg-[var(--brand-green)]" />
            Dunamis Indica
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
            <Link href="#como-funciona" className="hover:text-[var(--brand-green)]">
              Como funciona
            </Link>
            <Link href="#niveis" className="hover:text-[var(--brand-green)]">
              Níveis
            </Link>
            <Link href="#regras" className="hover:text-[var(--brand-green)]">
              Regras
            </Link>
            <Link href="/regulamento" className="hover:text-[var(--brand-green)]">
              Regulamento
            </Link>
            <Link href="/login" className="btn-secondary h-10 w-full px-4 text-sm sm:w-auto">
              Login
            </Link>
            <Link href="/cadastro" className="btn-primary h-10 w-full px-4 text-sm sm:w-auto">
              Quero participar
            </Link>
          </div>
        </div>
      </header>

      <main className="pt-28">
        <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#f7fff9]">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 lg:flex-row lg:items-center lg:gap-16">
            <div className="flex-1 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#e8fff1] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--brand-dark)]">
                Programa oficial Dunamis Grow
              </span>
              <h1 className="text-4xl font-bold leading-tight text-[var(--brand-dark)] sm:text-5xl">
                Indique empresas para a Dunamis Grow e receba até{" "}
                <span className="text-[var(--brand-green)]">20% da primeira mensalidade</span>
              </h1>
              <p className="max-w-xl text-lg text-gray-700">
                Um programa claro, transparente e rápido para recompensar quem traz novos clientes. Simples de participar,
                fácil de acompanhar.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/cadastro" className="btn-primary w-full sm:w-auto">
                  Quero participar agora
                </Link>
                <Link href="/login" className="btn-secondary w-full sm:w-auto">
                  Acompanhar minhas indicações
                </Link>
              </div>
              <div className="flex gap-8 text-sm text-gray-700">
                <div>
                  <div className="text-2xl font-bold text-[var(--brand-dark)]">Simples</div>
                  <div>Envie e acompanhe em minutos</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[var(--brand-dark)]">Seguro</div>
                  <div>Dados protegidos e fluxo transparente</div>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="card relative overflow-hidden p-6">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-green)]/10 via-transparent to-[var(--brand-dark)]/5" />
                <div className="relative space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-600">Painel de indicações</span>
                    <span className="rounded-full bg-[var(--brand-green)]/20 px-3 py-1 text-xs font-semibold text-[var(--brand-dark)]">
                      Preview
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Total", value: "18" },
                      { label: "Em análise", value: "6" },
                      { label: "Fechadas", value: "4" },
                    ].map((item) => (
                      <div key={item.label} className="rounded-lg bg-white p-3 shadow-sm ring-1 ring-gray-100">
                        <div className="text-xs text-gray-500">{item.label}</div>
                        <div className="text-xl font-bold text-[var(--brand-dark)]">{item.value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg bg-gray-50 p-4 text-sm text-gray-700">
                    Visualize o andamento das suas indicações em tempo real, com atualizações de status e histórico.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[var(--brand-dark)]">Como funciona</h2>
                <p className="text-gray-700">3 passos para começar a indicar</p>
              </div>
              <Link href="/cadastro" className="btn-primary">
                Começar agora
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {steps.map((step, index) => (
                <div key={step.title} className="card p-6">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-green)] text-[var(--brand-dark)] font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--brand-dark)]">{step.title}</h3>
                  <p className="text-sm text-gray-700">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="niveis" className="bg-[#f7fff9]">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[var(--brand-dark)]">Níveis do programa</h2>
              <p className="text-gray-700">Evolua conforme suas indicações avançam</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {levels.map((level) => (
                <div key={level.name} className="card p-6">
                  <div className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
                    {level.name}
                  </div>
                  <div className="text-xl font-bold text-[var(--brand-dark)]">{level.detail}</div>
                  <div className="mt-2 text-[var(--brand-green)] font-semibold">{level.highlight}</div>
                  <div className="mt-4 text-sm text-gray-700">
                    Status inicial começa em bronze. Suba de nível conforme a qualidade das indicações e contratos fechados.
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="regras" className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[var(--brand-dark)]">Regras principais</h2>
              <p className="text-gray-700">Transparência para todos os participantes</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {rules.map((rule) => (
                <div key={rule} className="card flex items-start gap-3 p-5">
                  <span className="mt-1 h-3 w-3 rounded-full bg-[var(--brand-green)]" />
                  <p className="text-sm text-gray-800">{rule}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/regulamento" className="btn-secondary">
                Ler regulamento completo
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[var(--brand-dark)]">
          <div className="mx-auto max-w-6xl px-6 py-14 text-white">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h3 className="text-2xl font-bold">Pronto para indicar?</h3>
                <p className="text-gray-200">
                  Crie sua conta e acompanhe cada etapa diretamente do painel.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link href="/cadastro" className="btn-primary w-full sm:w-auto">
                  Quero participar
                </Link>
                <Link
                  href="/login"
                  className="btn-secondary w-full border-white text-white hover:bg-white hover:text-[var(--brand-dark)] sm:w-auto"
                >
                  Já sou participante
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-100 bg-white py-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 text-sm text-gray-600">
          <span>Dunamis Grow · Programa de Indicações</span>
          <span>indica.dunamisgrow.com.br</span>
        </div>
      </footer>
    </div>
  );
}
