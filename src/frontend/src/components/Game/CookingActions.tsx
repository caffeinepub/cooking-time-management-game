import React from 'react';
import { CookingAction } from '../../types/game';
import { Flame, Soup, UtensilsCrossed } from 'lucide-react';

interface CookingActionsProps {
  action: CookingAction;
  onAction: () => void;
  disabled?: boolean;
}

export function CookingActions({ action, onAction, disabled }: CookingActionsProps) {
  const getIcon = () => {
    switch (action.type) {
      case 'flip':
        return <UtensilsCrossed className="w-5 h-5" />;
      case 'stir':
        return <Soup className="w-5 h-5" />;
      case 'serve':
        return <Flame className="w-5 h-5" />;
    }
  };

  const getButtonStyle = () => {
    if (action.type === 'serve') {
      return 'bg-success hover:bg-success/90 text-white';
    }
    return 'bg-warning hover:bg-warning/90 text-white';
  };

  return (
    <button
      onClick={onAction}
      disabled={disabled}
      className={`
        px-6 py-3 rounded-lg font-bold text-lg
        transition-all duration-200 transform
        hover:scale-105 active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
        shadow-lg hover:shadow-xl
        flex items-center gap-2
        ${getButtonStyle()}
      `}
    >
      {getIcon()}
      {action.label}
    </button>
  );
}
