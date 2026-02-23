import React from 'react';

interface DishTimerProps {
  currentTime: number;
  totalTime: number;
  status: 'cooking' | 'action-needed' | 'ready' | 'burned';
}

export function DishTimer({ currentTime, totalTime, status }: DishTimerProps) {
  const progress = Math.min((currentTime / totalTime) * 100, 100);
  const timeLeft = Math.max(totalTime - currentTime, 0);

  const getProgressColor = () => {
    if (status === 'burned') return 'bg-destructive';
    if (status === 'action-needed') return 'bg-warning';
    if (progress > 80) return 'bg-warning';
    return 'bg-success';
  };

  const getTimerColor = () => {
    if (status === 'action-needed') return 'text-warning';
    if (timeLeft < 3) return 'text-destructive';
    return 'text-foreground';
  };

  return (
    <div className="flex flex-col items-center gap-2 w-full">
      <div className="flex items-center gap-2">
        <img 
          src="/assets/generated/timer-icon.dim_64x64.png" 
          alt="timer" 
          className="w-6 h-6"
        />
        <span className={`text-2xl font-bold tabular-nums ${getTimerColor()}`}>
          {timeLeft.toFixed(1)}s
        </span>
      </div>
      <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${getProgressColor()}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
