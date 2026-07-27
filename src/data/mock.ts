export const kpis = [
  { id: 'vol', label: 'Fiches du mois', value: 148, delta: '+12%', tone: 'blue' as const },
  { id: 'marge', label: 'Marge moyenne', value: '2 840 €', delta: '+8%', tone: 'red' as const },
  { id: 'missions', label: 'Missions actives', value: 23, delta: '4 urgentes', tone: 'dark' as const },
  { id: 'ateliers', label: 'OT en atelier', value: 17, delta: '-3j délai', tone: 'gray' as const },
];

export const volumeSeries = [
  { mois: 'Jan', fiches: 98, reventes: 72 },
  { mois: 'Fév', fiches: 112, reventes: 85 },
  { mois: 'Mar', fiches: 105, reventes: 91 },
  { mois: 'Avr', fiches: 128, reventes: 102 },
  { mois: 'Mai', fiches: 141, reventes: 118 },
  { mois: 'Juin', fiches: 148, reventes: 126 },
];

export const margeSeries = [
  { name: 'Achat', value: 32 },
  { name: 'Transport', value: 14 },
  { name: 'Atelier', value: 28 },
  { name: 'Revente', value: 26 },
];

export const kanbanColumns = [
  {
    id: 'saisie',
    title: 'Saisie opérateur',
    color: '#0D47A1',
    cards: [
      { id: 'k1', plaque: 'AB-482-CD', modele: 'Peugeot 308', ville: 'Lyon', priorite: 'normale' },
      { id: 'k2', plaque: 'EF-193-GH', modele: 'Renault Clio', ville: 'Nantes', priorite: 'haute' },
    ],
  },
  {
    id: 'mission',
    title: 'Mission chauffeur',
    color: '#C62828',
    cards: [
      { id: 'k3', plaque: 'IJ-774-KL', modele: 'VW Golf VIII', ville: 'Bordeaux', priorite: 'urgente' },
      { id: 'k4', plaque: 'MN-220-OP', modele: 'Toyota Yaris', ville: 'Toulouse', priorite: 'normale' },
      { id: 'k5', plaque: 'QR-551-ST', modele: 'Citroën C3', ville: 'Lille', priorite: 'haute' },
    ],
  },
  {
    id: 'atelier',
    title: 'Ordre atelier',
    color: '#B0B0B0',
    cards: [
      { id: 'k6', plaque: 'UV-908-WX', modele: 'Audi A3', ville: 'Paris', priorite: 'haute' },
      { id: 'k7', plaque: 'YZ-334-AB', modele: 'BMW Série 1', ville: 'Marseille', priorite: 'normale' },
    ],
  },
  {
    id: 'validation',
    title: 'Validation admin',
    color: '#000000',
    cards: [
      { id: 'k8', plaque: 'CD-667-EF', modele: 'Mercedes Classe A', ville: 'Nice', priorite: 'normale' },
    ],
  },
];

export const vehicules = [
  {
    id: 'v1',
    modele: 'Peugeot 3008 GT',
    annee: 2021,
    km: '42 800 km',
    prix: '21 900 €',
    statut: 'En mission',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'v2',
    modele: 'Renault Captur',
    annee: 2020,
    km: '58 200 km',
    prix: '15 400 €',
    statut: 'Atelier',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'v3',
    modele: 'Volkswagen Tiguan',
    annee: 2019,
    km: '71 050 km',
    prix: '19 750 €',
    statut: 'Validation',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'v4',
    modele: 'Audi Q3 S-Line',
    annee: 2022,
    km: '28 400 km',
    prix: '32 600 €',
    statut: 'Saisie',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80',
  },
];

export const missions = [
  { id: 'm1', chauffeur: 'Karim B.', vehicule: 'VW Golf VIII', horaire: '09:30', etat: 'En route' },
  { id: 'm2', chauffeur: 'Sophie L.', vehicule: 'Toyota Yaris', horaire: '11:00', etat: 'Planifiée' },
  { id: 'm3', chauffeur: 'Mehdi R.', vehicule: 'Citroën C3', horaire: '14:15', etat: 'Contrôle' },
  { id: 'm4', chauffeur: 'Nina V.', vehicule: 'Peugeot 308', horaire: '16:45', etat: 'Planifiée' },
];

export const ateliers = [
  { id: 'a1', ot: 'OT-2481', modele: 'Audi A3', cout: '1 280 €', avancement: 72 },
  { id: 'a2', ot: 'OT-2487', modele: 'BMW Série 1', cout: '940 €', avancement: 45 },
  { id: 'a3', ot: 'OT-2490', modele: 'Mini Cooper', cout: '1 560 €', avancement: 88 },
];

export const navLinks = [
  { id: 'vue', label: "Vue d'ensemble" },
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'flotte', label: 'Flotte' },
  { id: 'missions', label: 'Missions' },
];
