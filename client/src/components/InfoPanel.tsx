import { LucideIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface InfoPanelProps {
  icon: LucideIcon;
  title: string;
  message: string;
  type?: 'info' | 'warning' | 'success';
  action?: {
    label: string;
    onClick: () => void;
  };
  dismissible?: boolean;
}

export default function InfoPanel({ 
  icon: Icon, 
  title, 
  message, 
  type = 'info',
  action,
  dismissible = true
}: InfoPanelProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const styles = {
    info: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900',
    warning: 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900',
    success: 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900'
  };

  const iconStyles = {
    info: 'text-blue-600 dark:text-blue-400',
    warning: 'text-amber-600 dark:text-amber-400',
    success: 'text-green-600 dark:text-green-400'
  };

  return (
    <div 
      className={`border rounded-xl p-4 md:p-6 ${styles[type]} animate-slide-down`}
      data-testid={`panel-${type}-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-start gap-4">
        <div className={`${iconStyles[type]} flex-shrink-0`}>
          <Icon className="size-6" strokeWidth={2} />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{message}</p>

          {action && (
            <Button
              size="sm"
              className="mt-4"
              onClick={action.onClick}
              data-testid="button-panel-action"
            >
              {action.label}
            </Button>
          )}
        </div>

        {dismissible && (
          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0"
            onClick={() => setDismissed(true)}
            data-testid="button-dismiss-panel"
          >
            <X className="size-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
