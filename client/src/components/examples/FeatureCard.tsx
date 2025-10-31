import { BookOpen, Shield, Briefcase, Gift } from 'lucide-react';
import FeatureCard from '../FeatureCard';

export default function FeatureCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-8">
      <FeatureCard
        icon={BookOpen}
        title="Digital Literacy"
        description="Learn essential digital skills with easy-to-follow tutorials in your language"
        href="/digital-literacy"
        gradient="from-blue-500 to-indigo-500"
      />
      <FeatureCard
        icon={Shield}
        title="Financial Safety"
        description="Stay safe from online fraud with UPI and digital payment security guides"
        href="/upi-finance"
        gradient="from-teal-500 to-emerald-500"
      />
      <FeatureCard
        icon={Briefcase}
        title="Jobs & Skills"
        description="Find job opportunities and free skill development courses"
        href="/jobs-skills"
        gradient="from-purple-500 to-pink-500"
      />
      <FeatureCard
        icon={Gift}
        title="Govt Schemes"
        description="Discover and apply for government schemes you're eligible for"
        href="/schemes"
        gradient="from-orange-500 to-red-500"
      />
    </div>
  );
}
