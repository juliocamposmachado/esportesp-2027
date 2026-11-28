import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { href: '#fundo', label: 'O Fundo' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#cenarios', label: 'Cenários' },
  { href: '#simulador', label: 'Simulador' },
  { href: '#ceus', label: 'CEUs' },
  { href: '#patrocinio', label: 'Patrocínio' },
  { href: '#governanca', label: 'Governança' },
  { href: '#planejamento', label: 'Planejamento' },
  { href: '#contato', label: 'Contato' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/5 bg-navy-950/85 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(0,0,0,0.7)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12">
        <a href="#topo" className="group flex items-center gap-3">
          <span className="relative flex h-9 w-9 items-center justify-center">
            <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-royal-500/40 to-navy-800" />
            <span className="absolute inset-0 rounded-lg border border-royal-300/30" />
            <svg viewBox="0 0 32 32" className="relative h-5 w-5">
              <path d="M16 4 L26 10 V22 L16 28 L6 22 V10 Z" fill="none" stroke="#60a5fa" strokeWidth="1.5" />
              <circle cx="16" cy="16" r="3" fill="#d4a73c" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-700 tracking-tight text-white">
              ESPORTESP
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-400">
              2027
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-royal-200/80 transition-colors hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-4 py-2 text-sm font-semibold text-navy-950 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_rgba(212,167,60,0.7)]"
          >
            Seja um parceiro
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white lg:hidden"
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-400 ${
          open ? 'max-h-[640px] border-t border-white/5' : 'max-h-0'
        }`}
      >
        <div className="space-y-1 bg-navy-950/95 px-5 py-4 backdrop-blur-xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-4 py-3 text-sm font-medium text-royal-200/80 transition-colors hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-4 py-3 text-sm font-semibold text-navy-950"
          >
            Seja um parceiro
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
