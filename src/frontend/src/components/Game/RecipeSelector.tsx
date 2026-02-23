import React from 'react';
import { Recipe, RECIPES } from '../../types/game';

interface RecipeSelectorProps {
  availableStations: number[];
  onSelectRecipe: (recipe: Recipe, stationId: number) => void;
}

export function RecipeSelector({ availableStations, onSelectRecipe }: RecipeSelectorProps) {
  if (availableStations.length === 0) {
    return null;
  }

  return (
    <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 border-2 border-border shadow-xl">
      <h2 className="text-2xl font-bold text-foreground mb-4 text-center">
        Start Cooking
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {RECIPES.map(recipe => (
          <button
            key={recipe.id}
            onClick={() => onSelectRecipe(recipe, availableStations[0])}
            className="flex flex-col items-center gap-3 p-4 bg-secondary hover:bg-secondary/80 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 border-2 border-transparent hover:border-primary"
          >
            <img 
              src={recipe.image} 
              alt={recipe.name}
              className="w-20 h-20 object-contain"
            />
            <div className="text-center">
              <h3 className="font-bold text-foreground">{recipe.name}</h3>
              <p className="text-sm text-muted-foreground">{recipe.cookTime}s</p>
              <p className="text-xs text-primary font-bold">{recipe.points} pts</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
