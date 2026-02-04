import React from 'react';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import { Pattern, Status } from '@/data/dsaData';
import { QuestionRow } from './QuestionRow';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

interface PatternCardProps {
  pattern: Pattern;
  progress: { [questionId: string]: Status };
  onStatusChange: (questionId: string, status: Status) => void;
  defaultOpen?: boolean;
}

export const PatternCard: React.FC<PatternCardProps> = ({
  pattern,
  progress,
  onStatusChange,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  
  const solvedCount = pattern.questions.filter(
    q => progress[q.id] === 'solved'
  ).length;
  const totalCount = pattern.questions.length;
  const progressPercent = Math.round((solvedCount / totalCount) * 100);
  const isComplete = solvedCount === totalCount;

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <div className="glass-card rounded-xl overflow-hidden transition-all duration-300 hover:border-primary/30">
        <CollapsibleTrigger className="w-full">
          <div className="flex items-center justify-between p-5 cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className={cn(
                'h-10 w-10 rounded-lg flex items-center justify-center transition-colors',
                isComplete ? 'bg-solved/20' : 'bg-secondary'
              )}>
                {isComplete ? (
                  <CheckCircle2 className="h-5 w-5 text-solved" />
                ) : (
                  <span className="text-sm font-bold text-muted-foreground">
                    {pattern.questions.length}
                  </span>
                )}
              </div>
              
              <div className="text-left">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {pattern.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {solvedCount} / {totalCount} solved
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Mini progress bar */}
              <div className="hidden sm:block w-32 h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-solved rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              
              <span className="text-sm font-medium text-muted-foreground">
                {progressPercent}%
              </span>
              
              <ChevronDown className={cn(
                'h-5 w-5 text-muted-foreground transition-transform duration-200',
                isOpen && 'rotate-180'
              )} />
            </div>
          </div>
        </CollapsibleTrigger>
        
        <CollapsibleContent>
          <div className="px-5 pb-5 space-y-2 border-t border-border/50 pt-4">
            {pattern.questions.map((question, index) => (
              <QuestionRow
                key={question.id}
                question={question}
                status={progress[question.id] || 'unsolved'}
                onStatusChange={(status) => onStatusChange(question.id, status)}
                index={index}
              />
            ))}
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
};
