export type TimelineCategory =
  | 'formacao'
  | 'politica'
  | 'comunidade'
  | 'profissional'
  | 'conquista';

export interface TimelineEntry {
  id: number;
  year: string;
  title: string;
  description: string;
  category: TimelineCategory;
  icon: string;
}

export const categoryLabels: Record<TimelineCategory, string> = {
  formacao: 'Formação',
  politica: 'Política',
  comunidade: 'Comunidade',
  profissional: 'Profissional',
  conquista: 'Conquista',
};

export const categoryColors: Record<TimelineCategory, string> = {
  formacao: '#1a4fd4',
  politica: '#c9a84c',
  comunidade: '#2d7a3a',
  profissional: '#2b5fd9',
  conquista: '#d4a017',
};

/**
 * ATENÇÃO: Os dados abaixo são provisórios/ilustrativos.
 * Substituir pelo conteúdo real aprovado pela equipe de Élcio Ajuda.
 * Não publicar informações sem confirmação.
 */
export const timelineEntries: TimelineEntry[] = [
  {
    id: 1,
    year: '—',
    title: 'Início da trajetória',
    description:
      'O começo de uma caminhada marcada pela proximidade com as pessoas e pelo compromisso com a comunidade. [Conteúdo a ser detalhado pela equipe]',
    category: 'comunidade',
    icon: 'Users',
  },
  {
    id: 2,
    year: '—',
    title: 'Formação acadêmica',
    description:
      'Busca por conhecimento e capacitação para atuar com responsabilidade e competência em prol de Roraima. [Conteúdo a ser detalhado pela equipe]',
    category: 'formacao',
    icon: 'GraduationCap',
  },
  {
    id: 3,
    year: '—',
    title: 'Atuação profissional',
    description:
      'Experiência profissional construída com dedicação, ética e resultados concretos. [Conteúdo a ser detalhado pela equipe]',
    category: 'profissional',
    icon: 'Briefcase',
  },
  {
    id: 4,
    year: '—',
    title: 'Trabalho comunitário',
    description:
      'Projetos e ações junto às comunidades de Roraima, ouvindo demandas e construindo soluções coletivas. [Conteúdo a ser detalhado pela equipe]',
    category: 'conquista',
    icon: 'Building2',
  },
  {
    id: 5,
    year: '—',
    title: 'Projetos realizados',
    description:
      'Iniciativas concretas que impactaram positivamente a vida de famílias em diferentes municípios do estado. [Conteúdo a ser detalhado pela equipe]',
    category: 'conquista',
    icon: 'Star',
  },
  {
    id: 6,
    year: '2026',
    title: 'Pré-candidatura a Deputado Estadual',
    description:
      'Decisão de representar o povo de Roraima na Assembleia Legislativa, levando as demandas reais de cada município e comunidade do estado.',
    category: 'politica',
    icon: 'Flag',
  },
];
