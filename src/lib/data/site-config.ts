export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  label: string;
}

export interface SiteConfig {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  tagline: string;
  phrases: string[];
  mode: 'pre-campanha' | 'campanha';
  social: SocialLink[];
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
    city: string;
    state: string;
  };
  whatsappMessage: string;
  whatsappUrl: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
    url: string;
    locale: string;
  };
}

export const siteConfig: SiteConfig = {
  name: 'Élcio Ajuda',
  firstName: 'Élcio',
  lastName: 'Ajuda',
  role: 'Pré-candidato a Deputado Estadual por Roraima',
  tagline: 'Quem conhece as pessoas, entende o que precisa mudar.',
  phrases: [
    'Roraima precisa de presença, diálogo e atitude.',
    'Uma história construída perto das pessoas.',
    'Ouvir, compreender e trabalhar.',
    'Ideias que nascem da realidade de quem vive Roraima.',
    'Política se faz com presença.',
    'Um novo caminho para representar nossa gente.',
  ],
  mode: 'pre-campanha',
  social: [
    {
      platform: 'Instagram',
      url: 'https://www.instagram.com/elcioajuda',
      icon: 'instagram',
      label: '@elcioajuda',
    },
    {
      platform: 'Facebook',
      url: 'https://facebook.com/elcioajuda',
      icon: 'facebook',
      label: 'Élcio Ajuda',
    },
    {
      platform: 'YouTube',
      url: 'https://youtube.com/@elcioajuda',
      icon: 'youtube',
      label: 'Canal Élcio Ajuda',
    },
    {
      platform: 'WhatsApp',
      url: 'https://wa.me/5595999999999',
      icon: 'message-circle',
      label: 'WhatsApp',
    },
  ],
  contact: {
    email: 'contato@elcioajuda.com.br',
    phone: '+55 95 99999-9999',
    whatsapp: '5595999999999',
    address: '[Endereço a definir]',
    city: 'Boa Vista',
    state: 'Roraima',
  },
  whatsappMessage:
    'Olá! Vim pelo site do Élcio Ajuda e gostaria de conversar com a equipe.',
  whatsappUrl:
    'https://wa.me/5595999999999?text=Ol%C3%A1!%20Vim%20pelo%20site%20do%20%C3%89lcio%20Ajuda%20e%20gostaria%20de%20conversar%20com%20a%20equipe.',
  seo: {
    title: 'Élcio Ajuda — Pré-candidato a Deputado Estadual por Roraima',
    description:
      'Site oficial de Élcio Ajuda, pré-candidato a Deputado Estadual por Roraima. Conheça sua trajetória, causas, projetos e ideias para transformar Roraima com presença, diálogo e compromisso.',
    keywords: [
      'Élcio Ajuda',
      'Elcio Ajuda',
      'Élcio Ajuda Roraima',
      'Deputado Estadual Roraima',
      'pré-candidato Roraima',
      'política Roraima',
      'projetos Roraima',
      'Boa Vista',
      'saúde',
      'educação',
      'segurança',
      'emprego',
    ],
    ogImage: '/images/og-image.jpg',
    url: 'https://elcioajuda.com.br',
    locale: 'pt_BR',
  },
};
