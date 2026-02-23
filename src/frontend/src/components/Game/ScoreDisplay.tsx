import React from 'react';
import { Heart, Trophy, Star } from 'lucide-react';

interface ScoreDisplayProps {
  score: number;
  highScore: number;
  lives: number;
  level: number;
}

export function ScoreDisplay({ score, highScore, lives, level }: ScoreDisplayProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 bg-card/90 backdrop-blur-sm rounded-2xl p-4 border-2 border-border shadow-lg">
      <div className="flex items-center gap-2">
        <Star className="w-6 h-6 text-warning fill-warning" />
        <div>
          <p className="text-xs text-muted-foreground">Score</p>
          <p className="text-2xl font-bold text-foreground tabular-nums">{score}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Trophy className="w-6 h-6 text-primary" />
        <div>
          <p className="text-xs text-muted-foreground">High Score</p>
          <p className="text-2xl font-bold text-primary tabular-nums">{highScore}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {Array.from({ length: 3 }).map((_, i) => (
            <Heart
              key={i}
              className={`w-6 h-6 ${
                i < lives 
                  ? 'text-destructive fill-destructive' 
                  : 'text-muted-foreground/30'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full">
        <p className="text-sm font-bold">Level {level}</p>
      </div>
    </div>
  );
}
