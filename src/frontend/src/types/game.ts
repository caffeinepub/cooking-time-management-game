export type DishType = 'steak' | 'pasta' | 'soup';

export interface Recipe {
  id: DishType;
  name: string;
  cookTime: number; // in seconds
  actions: CookingAction[];
  points: number;
  image: string;
}

export interface CookingAction {
  type: 'flip' | 'stir' | 'serve';
  timeWindow: number; // seconds from start when action is needed
  label: string;
}

export interface ActiveDish {
  id: string;
  recipe: Recipe;
  stationId: number;
  startTime: number;
  currentTime: number;
  status: 'cooking' | 'action-needed' | 'ready' | 'burned';
  nextAction?: CookingAction;
  completedActions: string[];
}

export interface GameState {
  score: number;
  lives: number;
  level: number;
  activeDishes: ActiveDish[];
  gameStatus: 'menu' | 'playing' | 'paused' | 'gameover';
  difficulty: number;
}

export const RECIPES: Recipe[] = [
  {
    id: 'steak',
    name: 'Grilled Steak',
    cookTime: 12,
    actions: [
      { type: 'flip', timeWindow: 6, label: 'Flip!' },
      { type: 'serve', timeWindow: 12, label: 'Serve!' }
    ],
    points: 100,
    image: '/assets/generated/steak.dim_128x128.png'
  },
  {
    id: 'pasta',
    name: 'Fresh Pasta',
    cookTime: 15,
    actions: [
      { type: 'stir', timeWindow: 5, label: 'Stir!' },
      { type: 'stir', timeWindow: 10, label: 'Stir!' },
      { type: 'serve', timeWindow: 15, label: 'Serve!' }
    ],
    points: 150,
    image: '/assets/generated/pasta.dim_128x128.png'
  },
  {
    id: 'soup',
    name: 'Hot Soup',
    cookTime: 10,
    actions: [
      { type: 'stir', timeWindow: 5, label: 'Stir!' },
      { type: 'serve', timeWindow: 10, label: 'Serve!' }
    ],
    points: 80,
    image: '/assets/generated/soup.dim_128x128.png'
  }
];
