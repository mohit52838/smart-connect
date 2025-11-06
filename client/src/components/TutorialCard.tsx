import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LucideIcon, Play } from 'lucide-react';

interface TutorialCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration?: string;
  category?: string;
  videoUrl?: string;
  onClick?: () => void;
  language?: 'en' | 'mr';
}

export default function TutorialCard({
  icon: Icon,
  title,
  description,
  difficulty,
  duration,
  category,
  videoUrl,
  onClick,
  language = 'en'
}: TutorialCardProps) {
  const difficultyLabels = {
    en: {
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
      watch: 'Watch'
    },
    mr: {
      beginner: 'नवशिक्या',
      intermediate: 'मध्यम',
      advanced: 'प्रगत',
      watch: 'पहा'
    }
  };

  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    advanced: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
  };

  return (
    <Card 
      className="p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer animate-fade-up"
      onClick={onClick}
      data-testid={`card-tutorial-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="size-12 rounded-lg bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center flex-shrink-0">
          <Icon className="size-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold mb-1 line-clamp-2">{title}</h3>
          <div className="flex flex-wrap gap-2 mb-2">
            <Badge className={difficultyColors[difficulty]} variant="secondary">
              {difficultyLabels[language][difficulty]}
            </Badge>
            {category && <Badge variant="outline">{category}</Badge>}
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>

      <div className="flex items-center justify-between">
        {duration && (
          <span className="text-xs text-muted-foreground">{duration}</span>
        )}
       {videoUrl && (
  <Button 
    size="sm" 
    variant="outline" 
    className="gap-2"
    onClick={(e) => {
      e.stopPropagation(); // stops card click event
      window.open(videoUrl, "_blank");
    }}
  >
    <Play className="size-4" />
    {difficultyLabels[language].watch}
  </Button>
)}

      </div>
    </Card>
  );
}
