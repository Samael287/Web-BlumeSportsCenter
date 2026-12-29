import { Activity } from '../models/gym.models';

export const FITNESS_ACTIVITIES: Activity[] = [
  {
    name: 'Sala fitness',
    category: 'sala',
    tag: 'FUERZA',
    desc: 'Musculación, peso libre y máquinas para llevar tu entrenamiento al siguiente nivel.',
    detail:
      'Entrenamiento de fuerza para todos los niveles. Descubre una zona de peso libre, máquinas de musculación y espacios para trabajar tu técnica y progresar a tu ritmo.',
    image: 0,
  },
  {
    name: 'Sala cardio',
    category: 'sala',
    tag: 'RESISTENCIA',
    desc: 'Activa tu energía y mejora tu resistencia a tu propio ritmo.',
    detail:
      'Elige entre cintas, bicicletas y otros equipos cardiovasculares. Una sesión adaptable a tu nivel, ya sea como entrenamiento principal o complemento a la fuerza.',
    image: 1,
  },
  {
    name: 'CrossTraining',
    category: 'clase',
    tag: 'ALTA ENERGÍA',
    desc: 'Entrenamiento funcional dinámico con retos que te hacen crecer.',
    detail:
      'Combina fuerza, coordinación y resistencia mediante circuitos y movimientos funcionales, con variantes adaptables a tu experiencia.',
    image: 2,
  },
  {
    name: 'Yoga',
    category: 'clase',
    tag: 'CUERPO Y MENTE',
    desc: 'Movilidad, equilibrio y respiración en un espacio de bienestar.',
    detail:
      'Trabaja la movilidad, el equilibrio y la respiración con una práctica guiada que puedes adaptar a tu nivel.',
    image: 3,
  },
  {
    name: 'Pilates',
    category: 'clase',
    tag: 'CONTROL',
    desc: 'Refuerza tu centro, mejora la postura y conecta con tu movimiento.',
    detail:
      'Ejercicios controlados para trabajar estabilidad, movilidad y conciencia corporal en clases guiadas.',
    image: 4,
  },
  {
    name: 'Entrenamiento funcional',
    category: 'clase',
    tag: 'MOVIMIENTO',
    desc: 'Gana fuerza y agilidad con ejercicios variados y adaptables.',
    detail:
      'Sesiones grupales que combinan patrones de movimiento cotidianos, equilibrio, fuerza y acondicionamiento.',
    image: 5,
  },
];

export const COMBAT_ACTIVITIES: Activity[] = [
  {
    name: 'Muay Thai',
    tag: 'NUESTRA ESENCIA',
    desc: 'El arte de las ocho extremidades. Técnica, respeto y tradición tailandesa.',
    detail:
      'Aprende golpes, desplazamientos, defensa y trabajo de paos en un entorno de entrenamiento progresivo. Desde iniciación hasta técnica avanzada.',
    main: true,
    category: 'combat',
    image: 0,
  },
  {
    name: 'Boxeo',
    tag: 'PRECISIÓN',
    desc: 'Técnica de puños, desplazamientos y defensa.',
    detail:
      'Entrena coordinación, guardia, desplazamientos y combinaciones con ejercicios guiados y trabajo de saco o manoplas.',
    category: 'combat',
    image: 1,
  },
  {
    name: 'MMA',
    tag: 'VERSATILIDAD',
    desc: 'Integra striking, derribos y trabajo de suelo.',
    detail:
      'Práctica guiada de diferentes rangos del combate deportivo: distancia, clinch y suelo, con énfasis en técnica y control.',
    category: 'combat',
    image: 2,
  },
  {
    name: 'Jiu-jitsu',
    tag: 'TÉCNICA',
    desc: 'Control, posiciones y estrategia en el suelo.',
    detail:
      'Entrenamiento de posiciones, transiciones y grappling con progresión por nivel y respeto al compañero.',
    category: 'combat',
    image: 3,
  },
  {
    name: 'K-1',
    tag: 'INTENSIDAD',
    desc: 'Combina puños y patadas con ritmo y potencia.',
    detail:
      'Trabaja combinaciones de golpeo, desplazamientos y acondicionamiento específico con ejercicios adaptados.',
    category: 'combat',
    image: 4,
  },
];

export const ACTIVITY_ATTRIBUTES: Record<string, string[]> = {
  'Sala fitness': ['Entrena a tu ritmo', 'Fuerza y musculación', 'Trabajo individual'],
  'Sala cardio': ['Entrena a tu ritmo', 'Resistencia cardiovascular', 'Trabajo individual'],
  CrossTraining: ['Clase dirigida', 'Fuerza y resistencia', 'Todos los niveles'],
  Yoga: ['Clase dirigida', 'Movilidad y equilibrio', 'Todos los niveles'],
  Pilates: ['Clase dirigida', 'Control y movilidad', 'Todos los niveles'],
  'Entrenamiento funcional': ['Clase dirigida', 'Coordinación y fuerza', 'Todos los niveles'],
  'Muay Thai': ['Deporte de combate', 'Golpeo y técnica', 'Iniciación y avanzado'],
  Boxeo: ['Deporte de combate', 'Puños y desplazamientos', 'Todos los niveles'],
  MMA: ['Deporte de combate', 'Striking y suelo', 'Todos los niveles'],
  'Jiu-jitsu': ['Deporte de combate', 'Grappling y control', 'Todos los niveles'],
  'K-1': ['Deporte de combate', 'Puños y patadas', 'Todos los niveles'],
};
export const ACTIVITY_COLORS: Record<string, string> = {
  'Sala fitness': 'cyan',
  'Sala cardio': 'cyan',
  CrossTraining: 'orange',
  Yoga: 'violet',
  Pilates: 'mint',
  'Entrenamiento funcional': 'blue',
  'Muay Thai': 'red',
  Boxeo: 'amber',
  MMA: 'purple',
  'Jiu-jitsu': 'rose',
  'K-1': 'coral',
};

export function photoClass(activity: Activity): string {
  return activity.category === 'combat'
    ? 'fight-photo fight-' + activity.image
    : 'activity-photo photo-' + activity.image;
}
