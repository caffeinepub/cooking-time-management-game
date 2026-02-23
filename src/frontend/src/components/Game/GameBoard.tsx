import React from 'react';
import { useGameState } from '../../hooks/useGameState';
import { useHighScore } from '../../hooks/useHighScore';
import { CookingStation } from './CookingStation';
import { RecipeSelector } from './RecipeSelector';
import { ScoreDisplay } from './ScoreDisplay';
import { GameOver } from './GameOver';
import { Recipe } from '../../types/game';
import { ChefHat, Play } from 'lucide-react';

export function GameBoard() {
  const { gameState, startGame, startCooking, performAction, getAvailableStations } = useGameState();
  const { highScore, updateHighScore } = useHighScore();

  const handleSelectRecipe = (recipe: Recipe, stationId: number) => {
    startCooking(recipe, stationId);
  };

  const availableStations = getAvailableStations();
  const stations = Array.from({ length: 4 }, (_, i) => i);

  if (gameState.gameStatus === 'menu') {
    return (
      <div className="min-h-screen kitchen-bg flex items-center justify-center p-4">
        <div className="bg-card/95 backdrop-blur-sm rounded-3xl p-12 max-w-2xl w-full border-4 border-border shadow-2xl text-center space-y-8">
          <div className="flex items-center justify-center gap-4">
            <ChefHat className="w-16 h-16 text-primary" />
            <h1 className="text-6xl font-bold text-foreground kitchen-title">
              Kitchen Rush
            </h1>
          </div>
          
          <p className="text-xl text-muted-foreground max-w-md mx-auto">
            Manage multiple cooking stations, complete dishes before time runs out, and become the ultimate chef!
          </p>

          <div className="bg-secondary/50 rounded-2xl p-6 space-y-3">
            <h2 className="text-2xl font-bold text-foreground">How to Play</h2>
            <ul className="text-left space-y-2 text-muted-foreground max-w-md mx-auto">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">1.</span>
                <span>Select a recipe to start cooking at an empty station</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">2.</span>
                <span>Watch the timer and perform actions when prompted</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">3.</span>
                <span>Serve dishes on time to earn points</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">4.</span>
                <span>Don't let dishes burn or you'll lose a life!</span>
              </li>
            </ul>
          </div>

          {highScore > 0 && (
            <div className="bg-primary/10 rounded-2xl p-4">
              <p className="text-sm text-muted-foreground mb-1">High Score to Beat</p>
              <p className="text-4xl font-bold text-primary tabular-nums">{highScore}</p>
            </div>
          )}

          <button
            onClick={startGame}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-2xl py-6 px-12 rounded-2xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 mx-auto"
          >
            <Play className="w-8 h-8 fill-current" />
            Start Cooking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen kitchen-bg p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <ScoreDisplay
          score={gameState.score}
          highScore={highScore}
          lives={gameState.lives}
          level={gameState.level}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stations.map(stationId => {
            const dish = gameState.activeDishes.find(d => d.stationId === stationId);
            return (
              <CookingStation
                key={stationId}
                stationId={stationId}
                dish={dish}
                onAction={performAction}
              />
            );
          })}
        </div>

        {availableStations.length > 0 && (
          <RecipeSelector
            availableStations={availableStations}
            onSelectRecipe={handleSelectRecipe}
          />
        )}
      </div>

      {gameState.gameStatus === 'gameover' && (
        <GameOver
          score={gameState.score}
          highScore={highScore}
          onRestart={startGame}
          onUpdateHighScore={updateHighScore}
        />
      )}
    </div>
  );
}
