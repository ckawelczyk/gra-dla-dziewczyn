import { UserProfile, LevelData } from './types';

// Shared base images
const IMG_MAMA = './mama.jpg';
const IMG_TATA = './tata.jpg';

// Jagódka's Set (Original)
const LEVELS_JAGODKA: LevelData[] = [
  { id: 'mama', word: 'MAMA', label: 'MAMA', imageUrl: IMG_MAMA },
  { id: 'tata', word: 'TATA', label: 'TATA', imageUrl: IMG_TATA },
  { id: 'zuza', word: 'ZUZA', label: 'ZUZA', imageUrl: './zuza.jpg' },
  { id: 'bruno', word: 'BRUNO', label: 'BRUNO', imageUrl: './bruno.jpg' },
  { id: 'baba', word: 'BABA', label: 'BABA', imageUrl: './baba.jpg' },
  { id: 'dziadzia', word: 'DZIADZIA', label: 'DZIADZIA', imageUrl: './dziadzia.jpg' },
];

// Lena's Set
const LEVELS_LENA: LevelData[] = [
  { id: 'mama', word: 'MAMA', label: 'MAMA', imageUrl: IMG_MAMA },
  { id: 'tata', word: 'TATA', label: 'TATA', imageUrl: IMG_TATA },
  { id: 'pola', word: 'POLA', label: 'POLA', imageUrl: './pola.jpg' },
  { id: 'lena', word: 'LENA', label: 'LENA', imageUrl: './lena.jpg' },
  { id: 'nela', word: 'NELA', label: 'NELA', imageUrl: './nela.jpg' },
  { id: 'gaga', word: 'GAGA', label: 'GAGA', imageUrl: './gaga.jpg' },
  { id: 'dziadziu', word: 'DZIADZIU', label: 'DZIADZIU', imageUrl: './dziadziu.jpg' },
  { id: 'babcia', word: 'BABCIA', label: 'BABCIA', imageUrl: './babcia.jpg' },
];

// Nela's Set
const LEVELS_NELA: LevelData[] = [
  { id: 'mama', word: 'MAMA', label: 'MAMA', imageUrl: IMG_MAMA },
  { id: 'tata', word: 'TATA', label: 'TATA', imageUrl: IMG_TATA },
  { id: 'pola', word: 'POLA', label: 'POLA', imageUrl: './pola.jpg' },
  { id: 'lena', word: 'LENA', label: 'LENA', imageUrl: './lena.jpg' },
  { id: 'gaga', word: 'GAGA', label: 'GAGA', imageUrl: './gaga.jpg' },
  { id: 'babcia', word: 'BABCIA', label: 'BABCIA', imageUrl: './babcia.jpg' },
  { id: 'dziadziu', word: 'DZIADZIU', label: 'DZIADZIU', imageUrl: './dziadziu.jpg' },
];

export const PROFILES: UserProfile[] = [
  {
    id: 'jagodka',
    name: 'Jagódka',
    themeColor: 'pink',
    levels: LEVELS_JAGODKA,
    avatarEmoji: '🦄',
  },
  {
    id: 'lena',
    name: 'Lena',
    themeColor: 'purple',
    levels: LEVELS_LENA,
    avatarEmoji: '🦋',
  },
  {
    id: 'nela',
    name: 'Nela',
    themeColor: 'sky',
    levels: LEVELS_NELA,
    avatarEmoji: '🐬',
  }
];

export const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
];