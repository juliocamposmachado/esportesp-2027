import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/sections/Hero';
import { Fundo } from '@/components/sections/Fundo';
import { Projetos } from '@/components/sections/Projetos';
import { Cenarios } from '@/components/sections/Cenarios';
import { Simulador } from '@/components/sections/Simulador';
import { CEUs } from '@/components/sections/CEUs';
import { Patrocinio } from '@/components/sections/Patrocinio';
import { Governanca } from '@/components/sections/Governanca';
import { Planejamento } from '@/components/sections/Planejamento';
import { Capacidade } from '@/components/sections/Capacidade';
import { Contato } from '@/components/sections/Contato';

export default function App() {
  return (
    <div className="min-h-screen bg-navy-950">
      <Navbar />
      <main>
        <Hero />
        <Fundo />
        <Projetos />
        <Cenarios />
        <Simulador />
        <CEUs />
        <Patrocinio />
        <Governanca />
        <Planejamento />
        <Capacidade />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}
