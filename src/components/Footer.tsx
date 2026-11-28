import { ArrowUpRight, ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-navy-950 px-5 py-14 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center">
                <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-royal-500/40 to-navy-800" />
                <span className="absolute inset-0 rounded-lg border border-royal-300/30" />
                <svg viewBox="0 0 32 32" className="relative h-5 w-5">
                  <path d="M16 4 L26 10 V22 L16 28 L6 22 V10 Z" fill="none" stroke="#60a5fa" strokeWidth="1.5" />
                  <circle cx="16" cy="16" r="3" fill="#d4a73c" />
                </svg>
              </span>
              <div className="leading-none">
                <p className="font-display text-lg font-700 text-white">ESPORTESP</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-400">
                  2027
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-royal-200/70">
              Esporte, inclusão, cidadania e transformação social. Planejamento estratégico,
              captação de patrocínios e desenvolvimento de projetos esportivos e sociais.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              <a
                href="https://esportesp.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-royal-200 transition-colors hover:text-gold-300"
              >
                Site institucional
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://esportesp.com.br/projetos/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-royal-200 transition-colors hover:text-gold-300"
              >
                Projetos
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
              Navegação
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="#fundo" className="text-royal-200/70 transition-colors hover:text-white">O Fundo</a></li>
              <li><a href="#projetos" className="text-royal-200/70 transition-colors hover:text-white">Projetos</a></li>
              <li><a href="#cenarios" className="text-royal-200/70 transition-colors hover:text-white">Cenários financeiros</a></li>
              <li><a href="#simulador" className="text-royal-200/70 transition-colors hover:text-white">Simulador</a></li>
              <li><a href="#patrocinio" className="text-royal-200/70 transition-colors hover:text-white">Patrocínio</a></li>
              <li><a href="#contato" className="text-royal-200/70 transition-colors hover:text-white">Contato</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
              Planejamento 2027
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="#ceus" className="text-royal-200/70 transition-colors hover:text-white">Rede dos 63 CEUs</a></li>
              <li><a href="#governanca" className="text-royal-200/70 transition-colors hover:text-white">Governança e transparência</a></li>
              <li><a href="#planejamento" className="text-royal-200/70 transition-colors hover:text-white">Cronograma de implantação</a></li>
              <li><a href="#capacidade" className="text-royal-200/70 transition-colors hover:text-white">Capacidade operacional</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4">
          <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-400" />
          <p className="text-xs leading-relaxed text-royal-200/60">
            Material de planejamento e apresentação institucional. Cenários financeiros, metas e
            projetos estão sujeitos à validação da Direção Executiva, à formalização das parcerias e
            à disponibilidade de recursos.
          </p>
        </div>

        <div className="mt-8 border-t border-white/5 pt-6 text-center">
          <p className="text-sm font-medium text-white">
            ESPORTESP 2027

Desenvolvendo o esporte, conectando instituições e empresas e transformando oportunidades em desenvolvimento humano e impacto social.

Uma iniciativa estratégica para fortalecer projetos esportivos, ampliar oportunidades, mobilizar parcerias e construir caminhos sustentáveis de transformação por meio do esporte.

Concepção e desenvolvimento estratégico:
Julio Cesar Campos Machado
          </p>
          <p className="mt-2 text-xs text-royal-200/40">
            © {new Date().getFullYear()} EsporteSP · Material institucional de planejamento
          </p>
        </div>
      </div>
    </footer>
  );
}
