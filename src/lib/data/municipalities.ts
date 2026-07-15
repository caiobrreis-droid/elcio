export interface Municipality {
  id: number;
  name: string;
  slug: string;
  x: number;
  y: number;
  population: number;
  description?: string;
}

export const municipalities: Municipality[] = [
  {
    id: 1,
    name: 'Boa Vista',
    slug: 'boa-vista',
    x: 0.52,
    y: 0.55,
    population: 436_514,
  },
  {
    id: 2,
    name: 'Rorainópolis',
    slug: 'rorainopolis',
    x: 0.48,
    y: 0.88,
    population: 32_898,
  },
  {
    id: 3,
    name: 'Caracaraí',
    slug: 'caracarai',
    x: 0.50,
    y: 0.72,
    population: 22_544,
  },
  {
    id: 4,
    name: 'Alto Alegre',
    slug: 'alto-alegre',
    x: 0.38,
    y: 0.45,
    population: 17_424,
  },
  {
    id: 5,
    name: 'Pacaraima',
    slug: 'pacaraima',
    x: 0.42,
    y: 0.12,
    population: 18_895,
  },
  {
    id: 6,
    name: 'Cantá',
    slug: 'canta',
    x: 0.58,
    y: 0.58,
    population: 19_865,
  },
  {
    id: 7,
    name: 'Bonfim',
    slug: 'bonfim',
    x: 0.68,
    y: 0.50,
    population: 12_596,
  },
  {
    id: 8,
    name: 'Normandia',
    slug: 'normandia',
    x: 0.72,
    y: 0.32,
    population: 12_218,
  },
  {
    id: 9,
    name: 'Uiramutã',
    slug: 'uiramuta',
    x: 0.65,
    y: 0.15,
    population: 13_218,
  },
  {
    id: 10,
    name: 'Amajari',
    slug: 'amajari',
    x: 0.35,
    y: 0.22,
    population: 12_915,
  },
  {
    id: 11,
    name: 'Iracema',
    slug: 'iracema',
    x: 0.42,
    y: 0.65,
    population: 10_820,
  },
  {
    id: 12,
    name: 'Caroebe',
    slug: 'caroebe',
    x: 0.55,
    y: 0.82,
    population: 10_769,
  },
  {
    id: 13,
    name: 'São João da Baliza',
    slug: 'sao-joao-da-baliza',
    x: 0.50,
    y: 0.85,
    population: 8_855,
  },
  {
    id: 14,
    name: 'São Luiz',
    slug: 'sao-luiz',
    x: 0.45,
    y: 0.80,
    population: 8_444,
  },
  {
    id: 15,
    name: 'Mucajaí',
    slug: 'mucajai',
    x: 0.42,
    y: 0.58,
    population: 17_832,
  },
];

export const totalPopulation = municipalities.reduce(
  (sum, m) => sum + m.population,
  0
);

export const getMunicipalityBySlug = (slug: string): Municipality | undefined =>
  municipalities.find((m) => m.slug === slug);

export const getMunicipalityById = (id: number): Municipality | undefined =>
  municipalities.find((m) => m.id === id);
