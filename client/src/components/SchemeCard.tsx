import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import type { Scheme } from '@shared/schema';

interface SchemeCardProps {
  scheme: Scheme;
  language: 'en' | 'mr';
}

export default function SchemeCard({ scheme, language }: SchemeCardProps) {
  const isActive = scheme.status === 'active';

  return (
    <Card 
      className={`p-6 hover:shadow-lg transition-all animate-fade-up ${isActive ? '' : 'opacity-60'}`}
      data-testid={`card-scheme-${scheme.id}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2">
            {language === 'en' ? scheme.name : scheme.nameMarathi}
          </h3>
          <p className="text-sm text-muted-foreground mb-2">{scheme.department}</p>
          <Badge variant={isActive ? 'default' : 'secondary'} className="mb-3">
            {isActive ? (language === 'en' ? 'Active' : 'सक्रिय') : (language === 'en' ? 'Inactive' : 'निष्क्रिय')}
          </Badge>
        </div>
        <Badge variant="outline">{scheme.category}</Badge>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <p className="text-sm font-medium mb-1">
            {language === 'en' ? 'Eligibility:' : 'पात्रता:'}
          </p>
          <p className="text-sm text-muted-foreground">{scheme.eligibility}</p>
        </div>

        <div>
          <p className="text-sm font-medium mb-1 flex items-center gap-2">
            <CheckCircle2 className="size-4 text-green-600" />
            {language === 'en' ? 'Benefits:' : 'लाभ:'}
          </p>
          <p className="text-sm text-muted-foreground">{scheme.benefit}</p>
        </div>
      </div>

      {isActive && (
        <Button 
          className="w-full gap-2" 
          onClick={() => window.open(scheme.applyLink, '_blank')}
          data-testid="button-apply-scheme"
        >
          {language === 'en' ? 'Apply Now' : 'आता अर्ज करा'}
          <ExternalLink className="size-4" />
        </Button>
      )}
    </Card>
  );
}
