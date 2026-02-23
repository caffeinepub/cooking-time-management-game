import React from 'react';
import { DishType } from '../../types/game';

interface DishVisualProps {
  dishType: DishType;
  progress: number; // 0 to 1
  status: 'cooking' | 'action-needed' | 'ready' | 'burned';
}

export function DishVisual({ dishType, progress, status }: DishVisualProps) {
  const getImagePath = () => {
    switch (dishType) {
      case 'steak':
        return '/assets/generated/steak.dim_128x128.png';
      case 'pasta':
        return '/assets/generated/pasta.dim_128x128.png';
      case 'soup':
        return '/assets/generated/soup.dim_128x128.png';
    }
  };

  const getAnimationClass = () => {
    if (status === 'action-needed') return 'animate-bounce';
    if (status === 'burned') return 'animate-pulse opacity-50';
    return '';
  };

  const getFilterClass = () => {
    if (status === 'burned') return 'grayscale';
    if (progress > 0.8) return 'brightness-110';
    return '';
  };

  return (
    <div className={`relative ${getAnimationClass()}`}>
      <img
        src={getImagePath()}
        alt={dishType}
        className={`w-24 h-24 object-contain transition-all duration-300 ${getFilterClass()}`}
        style={{
          transform: `scale(${0.8 + progress * 0.2})`,
          filter: status === 'action-needed' ? 'drop-shadow(0 0 8px rgba(255, 165, 0, 0.8))' : 'none'
        }}
      />
      {status === 'action-needed' && (
        <div className="absolute inset-0 rounded-full border-4 border-warning animate-ping" />
      )}
    </div>
  );
}
