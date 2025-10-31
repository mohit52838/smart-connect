import { Users, BookOpen, Award, Building } from 'lucide-react';
import StatsCard from '../StatsCard';

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8">
      <StatsCard
        icon={Users}
        value="50K+"
        label="Citizens Helped"
        trend={{ value: '12% this month', positive: true }}
      />
      <StatsCard
        icon={BookOpen}
        value="200+"
        label="Free Tutorials"
        trend={{ value: '8 new', positive: true }}
      />
      <StatsCard
        icon={Award}
        value="1,500+"
        label="Success Stories"
        trend={{ value: '45 this week', positive: true }}
      />
      <StatsCard
        icon={Building}
        value="150+"
        label="Active Schemes"
      />
    </div>
  );
}
