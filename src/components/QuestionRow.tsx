import React from 'react';
import { ExternalLink, Lock } from 'lucide-react';
import { Question, Status } from '@/data/dsaData';
import { DifficultyBadge } from './DifficultyBadge';
import { StatusSelect } from './StatusSelect';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface QuestionRowProps {
  question: Question;
  status: Status;
  onStatusChange: (status: Status) => void;
  index: number;
}

export const QuestionRow: React.FC<QuestionRowProps> = ({
  question,
  status,
  onStatusChange,
  index,
}) => {
  const { toast } = useToast();
  
  const statusStyles = {
    unsolved: '',
    solved: 'status-solved',
    revise: 'status-revise',
    stuck: 'status-stuck',
  };

  const handleUnavailableQuestion = () => {
    toast({
      title: "Coming Soon",
      description: "This question is under development and will be added soon.",
      duration: 3000,
    });
  };

  return (
    <div
      className={cn(
        'group flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-all duration-200 animate-fade-in',
        statusStyles[status]
      )}
      style={{ animationDelay: `${index * 30}ms` }}
    >
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <span className="text-muted-foreground text-sm font-mono w-8">
          {String(index + 1).padStart(2, '0')}
        </span>
        
        {question.url ? (
          <a
            href={question.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors min-w-0 flex-1"
          >
            <span className="font-medium truncate">{question.title}</span>
            <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
          </a>
        ) : (
          <button
            onClick={handleUnavailableQuestion}
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors min-w-0 flex-1 text-left"
          >
            <span className="font-medium truncate">{question.title}</span>
            <Lock className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
          </button>
        )}
        
        <DifficultyBadge difficulty={question.difficulty} />
      </div>
      
      <div className="ml-4">
        <StatusSelect value={status} onChange={onStatusChange} />
      </div>
    </div>
  );
};
