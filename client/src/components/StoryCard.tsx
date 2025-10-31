import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, TrendingUp } from 'lucide-react';
import type { Story } from '@shared/schema';

interface StoryCardProps {
  story: Story;
}

export default function StoryCard({ story }: StoryCardProps) {
  return (
    <Card className="p-6 hover:shadow-lg transition-all animate-fade-up" data-testid={`card-story-${story.id}`}>
      <div className="mb-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-semibold mb-1">{story.name}</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4" />
              {story.location}
            </div>
          </div>
          <Badge variant="secondary">{story.category}</Badge>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {story.story}
        </p>

        <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900">
          <div className="flex items-start gap-2">
            <TrendingUp className="size-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-green-900 dark:text-green-100 mb-1">Impact</p>
              <p className="text-sm text-green-700 dark:text-green-300">{story.impact}</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
