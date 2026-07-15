export interface Cause {
  id: number;
  slug: string;
  title: string;
  icon: string;
  shortDescription: string;
  color: string;
}

export const causes: Cause[] = [
  {
    id: 1,
    slug: 'saude',
    title: 'Saúde',
    icon: 'Heart',
    shortDescription:
      'Acesso universal à saúde de qualidade, com investimento em postos de saúde, hospitais regionais e atendimento humanizado para todas as famílias de Roraima.',
    color: '#e74c3c',
  },
  {
    id: 2,
    slug: 'educacao',
    title: 'Educação',
    icon: 'GraduationCap',
    shortDescription:
      'Educação transformadora com escolas equipadas, valorização dos professores, acesso à tecnologia e programas de formação técnica e superior.',
    color: '#1a4fd4',
  },
  {
    id: 3,
    slug: 'seguranca',
    title: 'Segurança',
    icon: 'Shield',
    shortDescription:
      'Segurança pública eficiente com policiamento inteligente, fortalecimento das fronteiras e políticas de prevenção à criminalidade.',
    color: '#2c3e50',
  },
  {
    id: 4,
    slug: 'emprego-e-renda',
    title: 'Emprego e Renda',
    icon: 'Briefcase',
    shortDescription:
      'Geração de emprego e renda com incentivos à indústria local, qualificação profissional e atração de investimentos para o estado.',
    color: '#27ae60',
  },
  {
    id: 5,
    slug: 'empreendedorismo',
    title: 'Empreendedorismo',
    icon: 'Rocket',
    shortDescription:
      'Apoio ao empreendedor roraimense com desburocratização, acesso a crédito, capacitação e incentivos fiscais para micro e pequenas empresas.',
    color: '#f39c12',
  },
  {
    id: 6,
    slug: 'agricultura',
    title: 'Agricultura',
    icon: 'Wheat',
    shortDescription:
      'Fortalecimento da agricultura familiar e do agronegócio sustentável, com assistência técnica, infraestrutura rural e acesso a mercados.',
    color: '#2d7a3a',
  },
  {
    id: 7,
    slug: 'infraestrutura',
    title: 'Infraestrutura',
    icon: 'Building2',
    shortDescription:
      'Investimento em rodovias, saneamento básico, energia elétrica e conectividade para integrar Roraima ao restante do Brasil.',
    color: '#7f8c8d',
  },
  {
    id: 8,
    slug: 'juventude',
    title: 'Juventude',
    icon: 'Users',
    shortDescription:
      'Oportunidades reais para a juventude roraimense com programas de primeiro emprego, esporte, cultura e inclusão digital.',
    color: '#9b59b6',
  },
  {
    id: 9,
    slug: 'mulheres',
    title: 'Mulheres',
    icon: 'HeartHandshake',
    shortDescription:
      'Políticas públicas para a proteção, autonomia e empoderamento das mulheres, com combate à violência e incentivo à participação social.',
    color: '#e91e8c',
  },
  {
    id: 10,
    slug: 'esporte',
    title: 'Esporte',
    icon: 'Trophy',
    shortDescription:
      'Incentivo ao esporte como ferramenta de transformação social, com construção de equipamentos esportivos e apoio a atletas locais.',
    color: '#e67e22',
  },
  {
    id: 11,
    slug: 'cultura',
    title: 'Cultura',
    icon: 'Palette',
    shortDescription:
      'Valorização da identidade cultural de Roraima, com apoio a artistas, eventos culturais e preservação do patrimônio histórico e indígena.',
    color: '#c9a84c',
  },
  {
    id: 12,
    slug: 'inclusao-social',
    title: 'Inclusão Social',
    icon: 'Accessibility',
    shortDescription:
      'Garantia de direitos e acessibilidade para pessoas com deficiência, idosos e populações em situação de vulnerabilidade.',
    color: '#1abc9c',
  },
  {
    id: 13,
    slug: 'valorizacao-dos-servidores',
    title: 'Valorização dos Servidores',
    icon: 'BadgeCheck',
    shortDescription:
      'Reconhecimento e valorização dos servidores públicos com planos de carreira justos, capacitação contínua e melhores condições de trabalho.',
    color: '#3498db',
  },
  {
    id: 14,
    slug: 'desenvolvimento-dos-municipios',
    title: 'Desenvolvimento dos Municípios',
    icon: 'MapPin',
    shortDescription:
      'Emendas e recursos para o desenvolvimento dos 15 municípios de Roraima, garantindo que o progresso chegue a todas as comunidades.',
    color: '#d4a017',
  },
  {
    id: 15,
    slug: 'protecao-ao-meio-ambiente',
    title: 'Proteção ao Meio Ambiente',
    icon: 'TreePine',
    shortDescription:
      'Desenvolvimento sustentável com preservação da Amazônia, combate ao desmatamento ilegal e incentivo à bioeconomia.',
    color: '#16a085',
  },
];
