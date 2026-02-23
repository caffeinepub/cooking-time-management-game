import { useState, useCallback, useRef, useEffect } from 'react';
import { GameState, ActiveDish, Recipe, RECIPES } from '../types/game';

const INITIAL_LIVES = 3;
const MAX_STATIONS = 4;
const ACTION_GRACE_PERIOD = 1.5; // seconds grace period for actions

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    lives: INITIAL_LIVES,
    level: 1,
    activeDishes: [],
    gameStatus: 'menu',
    difficulty: 1
  });

  const gameStateRef = useRef(gameState);
  const animationFrameRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(Date.now());

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  const startGame = useCallback(() => {
    setGameState({
      score: 0,
      lives: INITIAL_LIVES,
      level: 1,
      activeDishes: [],
      gameStatus: 'playing',
      difficulty: 1
    });
    lastUpdateRef.current = Date.now();
  }, []);

  const startCooking = useCallback((recipe: Recipe, stationId: number) => {
    const state = gameStateRef.current;
    if (state.gameStatus !== 'playing') return;
    
    const existingDish = state.activeDishes.find(d => d.stationId === stationId);
    if (existingDish) return;

    const newDish: ActiveDish = {
      id: `${recipe.id}-${Date.now()}`,
      recipe,
      stationId,
      startTime: Date.now(),
      currentTime: 0,
      status: 'cooking',
      nextAction: recipe.actions[0],
      completedActions: []
    };

    setGameState(prev => ({
      ...prev,
      activeDishes: [...prev.activeDishes, newDish]
    }));
  }, []);

  const performAction = useCallback((dishId: string, actionType: string) => {
    setGameState(prev => {
      const dishIndex = prev.activeDishes.findIndex(d => d.id === dishId);
      if (dishIndex === -1) return prev;

      const dish = prev.activeDishes[dishIndex];
      const currentAction = dish.nextAction;

      if (!currentAction || currentAction.type !== actionType) return prev;

      const timeDiff = Math.abs(dish.currentTime - currentAction.timeWindow);
      if (timeDiff > ACTION_GRACE_PERIOD) {
        // Missed the action window - dish burns
        return {
          ...prev,
          lives: prev.lives - 1,
          activeDishes: prev.activeDishes.filter(d => d.id !== dishId),
          gameStatus: prev.lives - 1 <= 0 ? 'gameover' : prev.gameStatus
        };
      }

      const updatedDish = { ...dish };
      updatedDish.completedActions = [...dish.completedActions, actionType];

      // Find next action
      const nextActionIndex = dish.recipe.actions.findIndex(
        a => !updatedDish.completedActions.includes(`${a.type}-${a.timeWindow}`)
      );

      if (actionType === 'serve') {
        // Dish completed successfully
        return {
          ...prev,
          score: prev.score + dish.recipe.points,
          activeDishes: prev.activeDishes.filter(d => d.id !== dishId)
        };
      }

      updatedDish.nextAction = nextActionIndex >= 0 ? dish.recipe.actions[nextActionIndex] : undefined;
      updatedDish.status = updatedDish.nextAction ? 'cooking' : 'ready';

      const newActiveDishes = [...prev.activeDishes];
      newActiveDishes[dishIndex] = updatedDish;

      return {
        ...prev,
        activeDishes: newActiveDishes
      };
    });
  }, []);

  const updateDishes = useCallback(() => {
    const now = Date.now();
    const deltaTime = (now - lastUpdateRef.current) / 1000;
    lastUpdateRef.current = now;

    setGameState(prev => {
      if (prev.gameStatus !== 'playing') return prev;

      let newLives = prev.lives;
      const updatedDishes = prev.activeDishes
        .map(dish => {
          const elapsed = (now - dish.startTime) / 1000;
          const updatedDish = { ...dish, currentTime: elapsed };

          // Check if dish is burned
          if (elapsed > dish.recipe.cookTime + ACTION_GRACE_PERIOD) {
            newLives--;
            return null;
          }

          // Check if action is needed
          if (dish.nextAction) {
            const timeToAction = Math.abs(elapsed - dish.nextAction.timeWindow);
            if (timeToAction <= ACTION_GRACE_PERIOD && dish.status !== 'action-needed') {
              updatedDish.status = 'action-needed';
            }
          }

          return updatedDish;
        })
        .filter((d): d is ActiveDish => d !== null);

      return {
        ...prev,
        lives: newLives,
        activeDishes: updatedDishes,
        gameStatus: newLives <= 0 ? 'gameover' : prev.gameStatus
      };
    });
  }, []);

  useEffect(() => {
    if (gameState.gameStatus === 'playing') {
      const gameLoop = () => {
        updateDishes();
        animationFrameRef.current = requestAnimationFrame(gameLoop);
      };
      animationFrameRef.current = requestAnimationFrame(gameLoop);

      return () => {
        if (animationFrameRef.current !== null) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }
  }, [gameState.gameStatus, updateDishes]);

  const getAvailableStations = useCallback(() => {
    const occupiedStations = gameStateRef.current.activeDishes.map(d => d.stationId);
    return Array.from({ length: MAX_STATIONS }, (_, i) => i).filter(
      id => !occupiedStations.includes(id)
    );
  }, []);

  return {
    gameState,
    startGame,
    startCooking,
    performAction,
    getAvailableStations
  };
}
