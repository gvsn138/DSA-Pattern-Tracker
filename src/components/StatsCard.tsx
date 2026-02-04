import React from 'react';
import { ProgressRing } from './ProgressRing';
import { CheckCircle2, Clock, XCircle, Circle, Target } from 'lucide-react';

interface StatsCardProps {
  stats: {
    total: number;
    solved: number;
    revise: number;
    stuck: number;
    unsolved: number;
    percentage: number;
  };
}

export const StatsCard: React.FC<StatsCardProps> = ({ stats }) => {
  const statItems = [
    { 
      label: 'Solved', 
      value: stats.solved, 
      icon: CheckCircle2, 
      color: 'text-solved',
      bgColor: 'bg-solved/10',
    },
    { 
      label: 'To Revise', 
      value: stats.revise, 
      icon: Clock, 
      color: 'text-revise',
      bgColor: 'bg-revise/10',
    },
    { 
      label: 'Stuck', 
      value: stats.stuck, 
      icon: XCircle, 
      color: 'text-stuck',
      bgColor: 'bg-stuck/10',
    },
    { 
      label: 'Remaining', 
      value: stats.unsolved, 
      icon: Circle, 
      color: 'text-muted-foreground',
      bgColor: 'bg-secondary',
    },
  ];

  return (
    <div className="glass-card rounded-2xl p-6 glow-primary">
      <div className="flex flex-col lg:flex-row items-center gap-8">
        {/* Progress Ring */}
        <div className="flex flex-col items-center gap-3">
          <ProgressRing percentage={stats.percentage} size={140} strokeWidth={10} />
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Total Progress</p>
            <p className="text-lg font-semibold">
              <span className="text-solved">{stats.solved}</span>
              <span className="text-muted-foreground"> / {stats.total}</span>
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
          {statItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`${item.bgColor} rounded-xl p-4 transition-transform hover:scale-105`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Icon className={`h-5 w-5 ${item.color}`} />
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                </div>
                <p className={`text-3xl font-bold ${item.color}`}>
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Motivational message */}
      <div className="mt-6 pt-6 border-t border-border/50 flex items-center justify-center gap-2 text-muted-foreground">
        <Target className="h-4 w-4" />
        <span className="text-sm">
          {stats.percentage < 25 && "Great start! Keep building momentum 🚀"}
          {stats.percentage >= 25 && stats.percentage < 50 && "You're making solid progress! 💪"}
          {stats.percentage >= 50 && stats.percentage < 75 && "Halfway there! You're doing amazing! 🔥"}
          {stats.percentage >= 75 && stats.percentage < 100 && "Almost there! The finish line is in sight! 🏆"}
          {stats.percentage === 100 && "🎉 Congratulations! You've mastered all patterns!"}
        </span>
      </div>
    </div>
  );
};
