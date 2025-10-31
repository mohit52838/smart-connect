import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
  gradient?: string;
}

export default function FeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  href,
  gradient = 'from-blue-500 to-teal-500'
}: FeatureCardProps) {
  return (
    <Card 
      className={`p-6 md:p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-t-4 border-t-primary group animate-fade-up ${href ? 'cursor-pointer' : ''}`}
      data-testid={`card-feature-${title.toLowerCase().replace(/\s+/g, '-')}`}
      onClick={() => href && console.log('Navigate to:', href)}
    >
      <div className={`size-14 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
        <Icon className="size-7 text-white" strokeWidth={2} />
      </div>
      
      <h3 className="text-xl md:text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
        {title}
      </h3>
      
      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
        {description}
      </p>

      {href && (
        <div className="mt-4 flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
          Learn more
          <ArrowRight className="size-4" />
        </div>
      )}
    </Card>
  );
}
