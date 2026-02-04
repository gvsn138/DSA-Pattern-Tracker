import React from 'react';
import { LogOut, Code2, Search } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useProgress } from '@/hooks/useProgress';
import { dsaData } from '@/data/dsaData';
import { StatsCard } from './StatsCard';
import { PatternCard } from './PatternCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { progress, loading, updateStatus, getStats } = useProgress();
  const [searchQuery, setSearchQuery] = React.useState('');

  const stats = getStats();

  const filteredPatterns = dsaData.map(pattern => ({
    ...pattern,
    questions: pattern.questions.filter(q =>
      q.title.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(pattern => pattern.questions.length > 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <Skeleton className="h-48 w-full rounded-2xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-primary/5 via-background to-solved/5 pointer-events-none" />
      
      <div className="relative max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Code2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gradient">DSA Pattern Tracker</h1>
              <p className="text-sm text-muted-foreground">
                Welcome, {user?.email?.split('@')[0]}
              </p>
            </div>
          </div>
          
          <Button
            variant="outline"
            onClick={logout}
            className="bg-secondary/50 border-border/50 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-colors"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </header>

        {/* Stats Card */}
        <section className="mb-8">
          <StatsCard stats={stats} />
        </section>

        {/* Search */}
        <section className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary/50 border-border/50 focus:border-primary"
            />
          </div>
        </section>

        {/* Pattern Cards */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Patterns ({filteredPatterns.length})
          </h2>
          
          {filteredPatterns.map((pattern, index) => (
            <PatternCard
              key={pattern.id}
              pattern={pattern}
              progress={progress}
              onStatusChange={updateStatus}
              defaultOpen={index === 0}
            />
          ))}

          {filteredPatterns.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <p>No questions found matching "{searchQuery}"</p>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>Made with ❤️ for aspiring developers</p>
        </footer>
      </div>
    </div>
  );
};
