import { BookOpen } from 'lucide-react';
import PageHeader from '../PageHeader';

export default function PageHeaderExample() {
  return (
    <PageHeader
      icon={BookOpen}
      title="Digital Literacy"
      description="Learn essential digital skills to navigate the online world safely and confidently. Free tutorials in English and Marathi."
      gradient="from-blue-600 to-indigo-600"
    />
  );
}
