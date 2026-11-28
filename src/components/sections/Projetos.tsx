import {
  Users, LayoutGrid, Trophy, Medal, Swords, Sparkles, ArrowUpRight, Info,
} from 'lucide-react';
import { Section, SectionHeading, GlassCard, Badge } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';
import { PROJECTS, PROJECT_CATEGORIES, OTHER_REFERENCES } from '@/data';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users,
  'layout-grid': LayoutGrid,
  trophy: Trophy,
  medal: Medal,
  swords: Swords,
  sparkles: Sparkles,
};

export function Projetos() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <Section id="projetos" className="border-t border-white/5 bg-navy-900/40">
      <SectionHeading
        eyebrow="Experiência e Referências"
        title={
          <>
            Projetos que servem de <span className="gold-text">referência institucional</span>
          </>
        }
        description="Galeria de projetos desenvolvidos pela EsporteSP, organizados por categoria. Diferenciamos experiências anteriores, propostas para 2027 e metas ainda não confirmadas."
      />

      {/* Category chips */}
      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {PROJECT_CATEGORIES.map((cat) => (
          <Badge key={cat} variant="blue">{cat}</Badge>
        ))}
      </div>

      {/* Project cards */}
      <div ref={ref} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, i) => {
          const Icon = ICON_MAP[project.icon] ?? Trophy;
          return (
            <GlassCard
              key={project.id}
              hover
              className={`group relative flex flex-col overflow-hidden p-6 ${visible ? 'animate-fade-up' : 'opacity-0'}`}
            >
              <div
                className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              {/* Visual header */}
              <div className="relative mb-5 flex h-32 items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-gradient-to-br from-navy-800 to-navy-900">
                <div className="absolute inset-0 bg-grid opacity-40" />
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-royal-500/15 blur-2xl transition-all duration-500 group-hover:bg-gold-500/15" />
                <Icon className="relative h-12 w-12 text-royal-300 transition-all duration-500 group-hover:text-gold-300 group-hover:scale-110" />
              </div>

              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-lg font-600 leading-tight text-white">
                  {project.name}
                </h3>
                <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-royal-300/40 transition-all duration-300 group-hover:text-gold-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>

              <Badge variant="default" className="mt-2 self-start">{project.category}</Badge>

              <p className="mt-3 text-sm leading-relaxed text-royal-200/70">
                {project.description}
              </p>

              {project.highlights && (
                <div className="mt-4 rounded-lg border border-gold-500/20 bg-gold-500/[0.04] px-3 py-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-400">
                    Números informados
                  </p>
                  <p className="mt-1 text-sm font-600 text-white">{project.highlights}</p>
                </div>
              )}

              {project.note && (
                <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-royal-200/50">
                  <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
                  {project.note}
                </p>
              )}
            </GlassCard>
          );
        })}
      </div>

      {/* Other references */}
      <div className="mt-12">
        <p className="text-center text-sm font-medium uppercase tracking-[0.2em] text-royal-200/50">
          Outras referências institucionais
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          {OTHER_REFERENCES.map((ref) => (
            <span
              key={ref}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-royal-200/80 transition-colors hover:border-gold-500/30 hover:text-white"
            >
              {ref}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
