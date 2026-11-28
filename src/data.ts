// Centralized content for the EsporteSP 2027 institutional site.
// Numbers and projects are based on publicly available institutional references.
// Anything marked as "proposed" is subject to validation and is clearly labeled in the UI.

export type BRL = number;

export const formatBRL = (value: BRL): string =>
  value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

export type Scenario = {
  id: 'A' | 'B' | 'C';
  label: string;
  total: number;
  tagline: string;
  objective: string;
  color: string;
  accent: string;
  deliverables: string[];
  ceus: string;
  entries: { label: string; value: number }[];
};

export const SCENARIOS: Scenario[] = [
  {
    id: 'A',
    label: 'PROJETO-PILOTO',
    total: 300000,
    tagline: 'Consolidar a carteira, testar a operação e iniciar a articulação territorial.',
    objective:
      'Consolidar uma carteira de projetos, testar a operação e iniciar a articulação territorial.',
    color: '#2563eb',
    accent: 'from-royal-500 to-royal-300',
    deliverables: [
      '1 edição do Mulheres que Transformam SP',
      '3 etapas do circuito esportivo',
      '1 competição ou encontro de artes marciais',
      '1 festival comunitário',
      'Piloto em até 3 CEUs, sujeito a autorização',
      'Relatório de resultados',
    ],
    ceus: 'até 3 CEUs',
    entries: [
      { label: 'Mulheres que Transformam SP', value: 55000 },
      { label: 'Universo do Esporte — 3 etapas', value: 70000 },
      { label: 'Circuito de Jiu-Jitsu / Champions Day', value: 60000 },
      { label: 'Talentos da Quebrada', value: 35000 },
      { label: 'Coordenação e gestão', value: 30000 },
      { label: 'Comunicação, acessibilidade, segurança e suporte', value: 25000 },
      { label: 'Reserva operacional', value: 25000 },
    ],
  },
  {
    id: 'B',
    label: 'EXPANSÃO INTERMEDIÁRIA',
    total: 600000,
    tagline: 'Ampliar a programação e fortalecer os projetos esportivos e sociais.',
    objective:
      'Ampliar a programação e fortalecer os projetos esportivos e sociais.',
    color: '#60a5fa',
    accent: 'from-royal-400 to-royal-200',
    deliverables: [
      '1 edição ampliada do Mulheres que Transformam SP',
      '6 etapas do circuito esportivo',
      '2 grandes eventos de competição',
      '2 festivais comunitários',
      'Atividades formativas',
      'Implantação progressiva em 6 a 8 CEUs autorizados',
      'Relatórios periódicos',
    ],
    ceus: '6 a 8 CEUs',
    entries: [
      { label: 'Mulheres que Transformam SP', value: 100000 },
      { label: 'Universo do Esporte — 6 etapas', value: 140000 },
      { label: 'Circuito de Jiu-Jitsu, Circuit Fight e Champions Day', value: 120000 },
      { label: 'Talentos da Quebrada', value: 70000 },
      { label: 'Formação e oficinas', value: 60000 },
      { label: 'Coordenação e gestão', value: 50000 },
      { label: 'Comunicação, acessibilidade, segurança e suporte', value: 30000 },
      { label: 'Reserva operacional', value: 30000 },
    ],
  },
  {
    id: 'C',
    label: 'EXPANSÃO ESTRATÉGICA',
    total: 1000000,
    tagline: 'Programação anual robusta, com capacidade ampliada de produção e articulação empresarial.',
    objective:
      'Criar uma programação anual robusta, com capacidade ampliada de produção e articulação empresarial.',
    color: '#d4a73c',
    accent: 'from-gold-500 to-gold-300',
    deliverables: [
      'Programa Mulheres que Transformam SP',
      '10 etapas do Universo do Esporte',
      'Circuito de competições e artes marciais',
      'Festival Talentos da Quebrada',
      'Oficinas e formação',
      'Expansão gradual em até 10 a 12 CEUs autorizados',
      'Indicadores de alcance e resultados',
    ],
    ceus: '10 a 12 CEUs',
    entries: [
      { label: 'Mulheres que Transformam SP', value: 150000 },
      { label: 'Universo do Esporte — 10 etapas', value: 220000 },
      { label: 'Circuito de Jiu-Jitsu, Circuit Fight e Champions Day', value: 180000 },
      { label: 'Talentos da Quebrada', value: 120000 },
      { label: 'Formação e desenvolvimento esportivo', value: 80000 },
      { label: 'Coordenação, gestão e planejamento', value: 100000 },
      { label: 'Comunicação, acessibilidade, segurança e suporte', value: 80000 },
      { label: 'Reserva operacional', value: 70000 },
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  highlights?: string;
  note?: string;
};

export const PROJECTS: Project[] = [
  {
    id: 'mulheres',
    name: 'Mulheres que Transformam SP',
    category: 'Esporte e inclusão',
    description:
      'Esporte, acolhimento, orientação, fortalecimento feminino e participação das mulheres.',
    icon: 'users',
    highlights: '4.612 participantes · 300 atletas no campeonato feminino de Jiu-Jitsu',
    note: 'Números informados pela página institucional do projeto, sujeitos a validação documental antes de uso comercial.',
  },
  {
    id: 'universo',
    name: 'Universo do Esporte',
    category: 'Esporte e comunidade',
    description:
      'Integração de modalidades esportivas, atividades educativas, experiências esportivas e inclusão.',
    icon: 'layout-grid',
  },
  {
    id: 'saopaulocup',
    name: 'São Paulo Cup',
    category: 'Esporte e competição',
    description:
      'Competições, valorização de atletas e desenvolvimento de modalidades esportivas.',
    icon: 'trophy',
  },
  {
    id: 'champions',
    name: 'Champions Day',
    category: 'Grandes eventos',
    description:
      'Eventos especializados, competições e relacionamento com o segmento esportivo.',
    icon: 'medal',
  },
  {
    id: 'circuit',
    name: 'Circuit Fight',
    category: 'Esporte e competição',
    description: 'Competições e encontros de artes marciais.',
    icon: 'swords',
  },
  {
    id: 'talentos',
    name: 'Talentos da Quebrada',
    category: 'Esporte e comunidade',
    description:
      'Participação comunitária, juventude, identificação de talentos e inclusão.',
    icon: 'sparkles',
  },
];

export const PROJECT_CATEGORIES = [
  'Esporte e competição',
  'Esporte e inclusão',
  'Esporte e comunidade',
  'Formação e desenvolvimento',
  'Grandes eventos',
];

export const OTHER_REFERENCES = [
  'Mooca Fest',
  'Copa Atlas',
  'Homenagem ao lutador Leandro Lo',
  'XTB Campeonato de Jiu-Jitsu',
  'THF21',
];

export const FLOW_STEPS = [
  'Empresas e parceiros',
  'Captação de recursos',
  'Programa EsporteSP',
  'Carteira de projetos',
  'Execução e resultados',
  'Prestação de contas e novas oportunidades',
];

export const APPROVAL_FLOW = [
  'Planejamento',
  'Captação',
  'Formalização',
  'Execução',
  'Prestação de contas',
  'Expansão',
];

export type TimelineItem = {
  month: string;
  title: string;
};

export const TIMELINE: TimelineItem[] = [
  { month: 'Janeiro', title: 'Estruturação jurídica, financeira e operacional.' },
  { month: 'Fevereiro', title: 'Preparação de projetos, orçamentos e apresentações comerciais.' },
  { month: 'Março', title: 'Prospecção de empresas e reuniões.' },
  { month: 'Abril', title: 'Formalização de patrocínios e parcerias.' },
  { month: 'Maio · Junho', title: 'Projetos-piloto e primeiras entregas.' },
  { month: 'Julho · Setembro', title: 'Expansão progressiva.' },
  { month: 'Outubro · Novembro', title: 'Grandes eventos e consolidação.' },
  { month: 'Dezembro', title: 'Avaliação, prestação de contas e planejamento 2028.' },
];

export const SPONSOR_MODALITIES = [
  {
    title: 'Patrocinador Principal',
    desc: 'Apoio à carteira anual ou a um programa estratégico.',
    icon: 'crown',
  },
  {
    title: 'Patrocinador de Programa',
    desc: 'Apoio a iniciativas específicas, como Mulheres que Transformam SP.',
    icon: 'target',
  },
  {
    title: 'Patrocinador de Etapa',
    desc: 'Apoio a campeonatos, festivais e eventos.',
    icon: 'flag',
  },
  {
    title: 'Apoiador Institucional',
    desc: 'Fornecimento de equipamentos, produtos, serviços e estrutura.',
    icon: 'handshake',
  },
];

export const SPONSOR_SECTORS = [
  'Indústrias',
  'Bancos',
  'Seguradoras',
  'Empresas de tecnologia',
  'Redes de varejo',
  'Marcas esportivas',
  'Empresas de saúde',
  'Educação',
  'Comércio e serviços',
];

export const GOVERNANCE_PRINCIPLES = [
  'Orçamento individualizado por projeto',
  'Identificação da origem dos recursos',
  'Controle de entradas e despesas',
  'Contratos formalizados',
  'Cronograma de desembolso',
  'Responsáveis por cada projeto',
  'Comprovantes e documentação',
  'Relatórios de execução',
  'Indicadores de resultados',
  'Prestação de contas',
];

export const COST_CENTERS = [
  'Mulheres que Transformam',
  'Universo do Esporte',
  'Competições',
  'Talentos da Quebrada',
  'Formação',
  'Gestão e administração',
];

// Demonstration-only data, clearly labeled as such in the UI.
export const DEMO_PANEL = [
  { center: 'Mulheres que Transformam', planned: 100000, spent: 84200, progress: 84 },
  { center: 'Universo do Esporte', planned: 140000, spent: 91500, progress: 65 },
  { center: 'Competições', planned: 120000, spent: 47800, progress: 40 },
  { center: 'Talentos da Quebrada', planned: 70000, spent: 21500, progress: 31 },
  { center: 'Formação', planned: 60000, spent: 12000, progress: 20 },
  { center: 'Gestão e administração', planned: 50000, spent: 33200, progress: 66 },
];

export const OPERATIONAL_CHECKS = [
  'Equipe disponível',
  'Fornecedores cotados',
  'Espaço autorizado',
  'Patrocínio formalizado',
  'Recursos disponíveis',
  'Cronograma',
  'Segurança',
  'Atendimento médico',
  'Acessibilidade',
  'Comunicação',
  'Licenças e seguros necessários',
];

export const CEU_PHASES = [
  {
    phase: 'Fase 1',
    range: 'até 3 CEUs',
    desc: 'Projeto-piloto',
    scenario: 'Cenário A',
  },
  {
    phase: 'Fase 2',
    range: '6 a 8 CEUs',
    desc: 'Expansão intermediária',
    scenario: 'Cenário B',
  },
  {
    phase: 'Fase 3',
    range: '10 a 12 CEUs',
    desc: 'Expansão estratégica',
    scenario: 'Cenário C',
  },
];

export const HERO_INDICATORS = [
  { value: '63', label: 'CEUs como potencial rede de articulação territorial' },
  { value: '3', label: 'Cenários financeiros de desenvolvimento' },
  { value: 'R$ 300 mil · 600 mil · 1 mi', label: 'Metas alternativas de captação' },
  { value: '4 eixos', label: 'Projetos esportivos, sociais e comunitários' },
];

export const INTEREST_OPTIONS = [
  'Patrocínio',
  'Parceria institucional',
  'Apoio técnico',
  'Apoio com produtos e serviços',
  'Projetos sociais',
  'Outras oportunidades',
];
