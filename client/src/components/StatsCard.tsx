import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface StatsCardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  trend?: {
    value: string;
    positive: boolean;
  };
}

export default function StatsCard({ icon: Icon, value, label, trend }: StatsCardProps) {
  return (
    <Card className="p-6 hover:shadow-lg transition-all animate-scale-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
            {value}
          </p>
          {trend && (
            <p className={`text-xs mt-2 font-medium ${trend.positive ? 'text-green-600' : 'text-red-600'}`}>
              {trend.positive ? '↑' : '↓'} {trend.value}
            </p>
          )}
        </div>
        <div className="size-12 rounded-lg bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center">
          <Icon className="size-6 text-white" />
        </div>
      </div>
    </Card>
  );
}
