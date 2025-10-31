import { LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient?: string;
}

export default function PageHeader({ 
  icon: Icon, 
  title, 
  description,
  gradient = 'from-blue-600 to-teal-500'
}: PageHeaderProps) {
  return (
    <div className={`bg-gradient-to-r ${gradient} py-16 md:py-20`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-4 animate-fade-up">
          <div className="size-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
            <Icon className="size-8 text-white" strokeWidth={2} />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            {title}
          </h1>
        </div>
        <p className="text-lg md:text-xl text-blue-50 leading-relaxed max-w-3xl animate-fade-up" style={{ animationDelay: '0.1s' }}>
          {description}
        </p>
      </div>
    </div>
  );
}
