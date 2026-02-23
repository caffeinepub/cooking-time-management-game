import React, { useEffect } from 'react';
import { Trophy, RotateCcw } from 'lucide-react';

interface GameOverProps {
  score: number;
  highScore: number;
  onRestart: () => void;
  onUpdateHighScore: (score: number) => void;
}

export function GameOver({ score, highScore, onRestart, onUpdateHighScore }: GameOverProps) {
  const isNewHighScore = score > highScore;

  useEffect(() => {
    if (isNewHighScore) {
      onUpdateHighScore(score);
    }
  }, [isNewHighScore, score, onUpdateHighScore]);

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-3xl p-8 max-w-md w-full border-4 border-border shadow-2xl text-center space-y-6 animate-in fade-in zoom-in duration-300">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground">Game Over!</h1>
          {isNewHighScore && (
            <div className="flex items-center justify-center gap-2 text-warning animate-bounce">
              <Trophy className="w-6 h-6 fill-warning" />
              <p className="text-xl font-bold">New High Score!</p>
              <Trophy className="w-6 h-6 fill-warning" />
            </div>
          )}
        </div>

        <div className="space-y-4 py-6">
          <div className="bg-secondary rounded-2xl p-6">
            <p className="text-sm text-muted-foreground mb-2">Your Score</p>
            <p className="text-5xl font-bold text-foreground tabular-nums">{score}</p>
          </div>

          <div className="bg-primary/10 rounded-2xl p-4">
            <p className="text-sm text-muted-foreground mb-1">High Score</p>
            <p className="text-3xl font-bold text-primary tabular-nums">{isNewHighScore ? score : highScore}</p>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xl py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
        >
          <RotateCcw className="w-6 h-6" />
          Play Again
        </button>
      </div>
    </div>
  );
}
