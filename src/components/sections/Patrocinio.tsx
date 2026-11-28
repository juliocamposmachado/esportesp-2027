import { Crown, Target, Flag, Handshake, ArrowRight, Building2 } from 'lucide-react';
import { Section, SectionHeading, GlassCard, Badge, Button } from '@/components/ui';
import { SPONSOR_MODALITIES, SPONSOR_SECTORS } from '@/data';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  crown: Crown,
  target: Target,
  flag: Flag,
  handshake: Handshake,
};

export function Patrocinio() {
  return (
    <Section id="patrocinio" className="border-t border-white/5 bg-navy-900/40">
      <SectionHeading
        eyebrow="Captação de Patrocínios"
        title={
          <>
            Sua empresa pode fazer parte dessa <span className="gold-text">transformação</span>
          </>
        }
        description="Quatro modalidades de parceria, adaptadas a diferentes objetivos e portes de empresa. Nenhuma empresa é apresentada como patrocinadora confirmada."
      />

      {/* Modalities */}
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SPONSOR_MODALITIES.map((mod, i) => {
          const Icon = ICON_MAP[mod.icon] ?? Target;
          return (
            <GlassCard key={mod.title} hover className="group relative flex flex-col p-6">
              <span className="absolute right-5 top-5 font-display text-3xl font-700 text-white/5">
                0{i + 1}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-gold-500/20 to-navy-800 text-gold-300 transition-all duration-500 group-hover:from-gold-500/30 group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-base font-600 text-white">{mod.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-royal-200/70">{mod.desc}</p>
            </GlassCard>
          );
        })}
      </div>

      {/* Sectors */}
      <div className="mt-12">
        <p className="text-center text-sm font-medium uppercase tracking-[0.2em] text-royal-200/50">
          Setores potenciais de atuação
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          {SPONSOR_SECTORS.map((sector) => (
            <span
              key={sector}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-royal-200/80 transition-all duration-300 hover:border-gold-500/30 hover:bg-gold-500/5 hover:text-white"
            >
              <Building2 className="h-3.5 w-3.5 text-gold-400/70" />
              {sector}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12">
        <GlassCard className="relative overflow-hidden p-8 text-center sm:p-12">
          <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 via-transparent to-royal-500/10" />
          <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-gold-500/10 blur-[80px]" />
          <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-royal-500/15 blur-[80px]" />
          <div className="relative">
            <Badge variant="gold" className="mb-4">Parceria empresarial</Badge>
            <h3 className="mx-auto max-w-2xl font-display text-2xl font-700 leading-tight text-white sm:text-3xl">
              Quero ser um parceiro da EsporteSP
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-royal-200/70">
              Vamos conversar sobre como sua empresa pode apoiar o desenvolvimento esportivo e o
              impacto social em São Paulo.
            </p>
            <div className="mt-6 flex justify-center">
              <Button href="#contato" variant="gold" size="lg">
                Quero ser um parceiro da EsporteSP
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </GlassCard>
      </div>
    </Section>
  );
}
