import { Calendar, Info } from 'lucide-react';
import { Section, SectionHeading, GlassCard, Badge } from '@/components/ui';
import { TIMELINE } from '@/data';

export function Planejamento() {
  return (
    <Section id="planejamento" className="border-t border-white/5 bg-navy-900/40">
      <SectionHeading
        eyebrow="Planejamento de Implantação"
        title={
          <>
            Cronograma <span className="gold-text">2027</span>
          </>
        }
        description="Cronograma proposto, sujeito à aprovação e à disponibilidade de recursos."
      />

      <div className="mt-14">
        {/* Desktop horizontal timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            <div className="absolute left-0 right-0 top-7 h-px bg-gradient-to-r from-transparent via-royal-300/30 to-transparent" />
            <div className="grid grid-cols-8 gap-3">
              {TIMELINE.map((item, i) => (
                <div key={item.month} className="relative flex flex-col items-center">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-royal-300/30 bg-navy-900 shadow-[0_8px_30px_-12px_rgba(37,99,235,0.5)]">
                    <Calendar className="h-5 w-5 text-gold-400" />
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-gold-500 to-gold-400 text-[10px] font-bold text-navy-950">
                      {i + 1}
                    </span>
                  </div>
                  <Badge variant="blue" className="mt-3">{item.month}</Badge>
                  <p className="mt-2 text-center text-xs leading-relaxed text-royal-200/70">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden">
          <div className="relative space-y-4 pl-8">
            <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-royal-300/30 via-royal-300/20 to-transparent" />
            {TIMELINE.map((item, i) => (
              <div key={item.month} className="relative">
                <div className="absolute -left-8 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-royal-300/30 bg-navy-900">
                  <span className="text-[10px] font-bold text-gold-400">{i + 1}</span>
                </div>
                <GlassCard className="p-4">
                  <Badge variant="blue">{item.month}</Badge>
                  <p className="mt-2 text-sm leading-relaxed text-royal-200/80">{item.title}</p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 flex items-start gap-3 rounded-xl border border-gold-500/20 bg-gold-500/[0.04] p-5">
        <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-400" />
        <p className="text-sm leading-relaxed text-royal-200/80">
          Cronograma proposto, sujeito à aprovação e à disponibilidade de recursos.
        </p>
      </div>
    </Section>
  );
}
