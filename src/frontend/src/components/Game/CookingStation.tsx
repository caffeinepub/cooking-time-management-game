import React from 'react';
import { ActiveDish } from '../../types/game';
import { DishVisual } from './DishVisual';
import { DishTimer } from './DishTimer';
import { CookingActions } from './CookingActions';

interface CookingStationProps {
  stationId: number;
  dish?: ActiveDish;
  onAction: (dishId: string, actionType: string) => void;
}

export function CookingStation({ stationId, dish, onAction }: CookingStationProps) {
  const stationImage = stationId % 2 === 0 
    ? '/assets/generated/pot.dim_256x256.png'
    : '/assets/generated/pan.dim_256x256.png';

  if (!dish) {
    return (
      <div className="relative flex flex-col items-center justify-center p-6 bg-card/50 rounded-2xl border-2 border-dashed border-border min-h-[280px]">
        <img 
          src={stationImage} 
          alt="cooking station" 
          className="w-32 h-32 opacity-30 mb-4"
        />
        <p className="text-muted-foreground text-sm">Empty Station</p>
      </div>
    );
  }

  const progress = dish.currentTime / dish.recipe.cookTime;

  return (
    <div className="relative flex flex-col items-center gap-4 p-6 bg-card rounded-2xl border-2 border-border shadow-lg min-h-[280px]">
      <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold">
        Station {stationId + 1}
      </div>
      
      <img 
        src={stationImage} 
        alt="cooking station" 
        className="absolute w-32 h-32 opacity-20 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
      />

      <div className="relative z-10 flex flex-col items-center gap-4 w-full">
        <h3 className="text-lg font-bold text-foreground">{dish.recipe.name}</h3>
        
        <DishVisual 
          dishType={dish.recipe.id}
          progress={progress}
          status={dish.status}
        />

        <DishTimer
          currentTime={dish.currentTime}
          totalTime={dish.recipe.cookTime}
          status={dish.status}
        />

        {dish.nextAction && dish.status === 'action-needed' && (
          <CookingActions
            action={dish.nextAction}
            onAction={() => onAction(dish.id, dish.nextAction!.type)}
          />
        )}
      </div>
    </div>
  );
}
