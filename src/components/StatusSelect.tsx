import React from 'react';
import { Check, Clock, X, Circle } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Status } from '@/data/dsaData';
import { cn } from '@/lib/utils';

interface StatusSelectProps {
  value: Status;
  onChange: (value: Status) => void;
}

const statusConfig = {
  unsolved: {
    label: 'Unsolved',
    icon: Circle,
    className: 'text-muted-foreground',
  },
  solved: {
    label: 'Solved',
    icon: Check,
    className: 'text-solved',
  },
  revise: {
    label: 'Revise',
    icon: Clock,
    className: 'text-revise',
  },
  stuck: {
    label: 'Stuck',
    icon: X,
    className: 'text-stuck',
  },
};

export const StatusSelect: React.FC<StatusSelectProps> = ({ value, onChange }) => {
  const currentStatus = statusConfig[value];
  const Icon = currentStatus.icon;

  return (
    <Select value={value} onValueChange={(v) => onChange(v as Status)}>
      <SelectTrigger className={cn(
        'w-[130px] bg-secondary/50 border-border/50 hover:bg-secondary transition-colors',
        currentStatus.className
      )}>
        <SelectValue>
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4" />
            <span className="text-sm font-medium">{currentStatus.label}</span>
          </div>
        </SelectValue>
      </SelectTrigger>
      <SelectContent className="bg-card border-border">
        {Object.entries(statusConfig).map(([key, config]) => {
          const ItemIcon = config.icon;
          return (
            <SelectItem
              key={key}
              value={key}
              className={cn('cursor-pointer', config.className)}
            >
              <div className="flex items-center gap-2">
                <ItemIcon className="h-4 w-4" />
                <span>{config.label}</span>
              </div>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
};
