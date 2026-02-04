import React from 'react';
import { Difficulty } from '@/data/dsaData';
import { cn } from '@/lib/utils';

interface DifficultyBadgeProps {
  difficulty: Difficulty;
}

export const DifficultyBadge: React.FC<DifficultyBadgeProps> = ({ difficulty }) => {
  const variants = {
    easy: 'difficulty-easy',
    medium: 'difficulty-medium',
    hard: 'difficulty-hard',
  };

  const labels = {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
  };

  return (
    <span className={cn(
      'px-2.5 py-1 rounded-full text-xs font-medium capitalize',
      variants[difficulty]
    )}>
      {labels[difficulty]}
    </span>
  );
};
