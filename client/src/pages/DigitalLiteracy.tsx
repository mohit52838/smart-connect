import { useState } from 'react';
import { BookOpen, Smartphone, Monitor, Wifi, Lock, Mail, ShoppingCart, Video, FileText } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SearchBar from '@/components/SearchBar';
import TutorialCard from '@/components/TutorialCard';
import { useLanguage } from '@/contexts/LanguageContext';

export default function DigitalLiteracy() {
  const { language } = useLanguage();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const content = {
    en: {
      title: 'Digital Literacy',
      description: 'Learn essential digital skills to navigate the online world safely and confidently. Free tutorials in English and Marathi.',
      searchPlaceholder: 'Search tutorials...',
      categories: ['All', 'Basics', 'Smartphone', 'Internet', 'Security', 'Communication', 'Shopping'],
      tutorials: [
        {
          icon: Smartphone,
          title: 'Getting Started with Smartphone',
          description: 'Learn the basics of using a smartphone - making calls, sending messages, and using apps',
          difficulty: 'beginner' as const,
          duration: '15 min',
          category: 'Basics',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: Wifi,
          title: 'Connecting to Wi-Fi and Mobile Data',
          description: 'Understand how to connect to internet using Wi-Fi and mobile data safely',
          difficulty: 'beginner' as const,
          duration: '10 min',
          category: 'Internet',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: Mail,
          title: 'Creating and Using Email',
          description: 'Set up your first email account and learn to send and receive emails',
          difficulty: 'beginner' as const,
          duration: '20 min',
          category: 'Communication',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: Lock,
          title: 'Password Security Basics',
          description: 'Create strong passwords and keep your accounts secure',
          difficulty: 'intermediate' as const,
          duration: '12 min',
          category: 'Security',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: Video,
          title: 'Video Calling with WhatsApp',
          description: 'Connect with family and friends through video calls',
          difficulty: 'beginner' as const,
          duration: '15 min',
          category: 'Communication',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: ShoppingCart,
          title: 'Safe Online Shopping',
          description: 'Learn how to shop online safely and avoid scams',
          difficulty: 'intermediate' as const,
          duration: '25 min',
          category: 'Shopping',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: FileText,
          title: 'Downloading and Filling Forms',
          description: 'Download government forms and fill them digitally',
          difficulty: 'intermediate' as const,
          duration: '18 min',
          category: 'Basics',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: Monitor,
          title: 'Using Government Portals',
          description: 'Navigate government websites and access services online',
          difficulty: 'advanced' as const,
          duration: '30 min',
          category: 'Internet',
          videoUrl: 'https://youtube.com'
        }
      ]
    },
    mr: {
      title: 'डिजिटल साक्षरता',
      description: 'सुरक्षित आणि आत्मविश्वासाने ऑनलाइन जग नेव्हिगेट करण्यासाठी आवश्यक डिजिटल कौशल्ये शिका. इंग्रजी आणि मराठीत मोफत ट्यूटोरियल.',
      searchPlaceholder: 'ट्यूटोरियल शोधा...',
      categories: ['सर्व', 'मूलभूत', 'स्मार्टफोन', 'इंटरनेट', 'सुरक्षा', 'संवाद', 'खरेदी'],
      tutorials: [
        {
          icon: Smartphone,
          title: 'स्मार्टफोन सुरू करणे',
          description: 'स्मार्टफोन वापरण्याची मूलभूत माहिती - कॉल करणे, मेसेज पाठवणे आणि अॅप्स वापरणे',
          difficulty: 'beginner' as const,
          duration: '15 मिनिटे',
          category: 'मूलभूत',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: Wifi,
          title: 'वाय-फाय आणि मोबाइल डेटा कनेक्ट करणे',
          description: 'वाय-फाय आणि मोबाइल डेटा वापरून इंटरनेटशी सुरक्षितपणे कसे कनेक्ट करावे ते समजून घ्या',
          difficulty: 'beginner' as const,
          duration: '10 मिनिटे',
          category: 'इंटरनेट',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: Mail,
          title: 'ईमेल तयार करणे आणि वापरणे',
          description: 'तुमचे पहिले ईमेल खाते सेट करा आणि ईमेल पाठवणे आणि प्राप्त करणे शिका',
          difficulty: 'beginner' as const,
          duration: '20 मिनिटे',
          category: 'संवाद',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: Lock,
          title: 'पासवर्ड सुरक्षा मूलभूत',
          description: 'मजबूत पासवर्ड तयार करा आणि तुमची खाती सुरक्षित ठेवा',
          difficulty: 'intermediate' as const,
          duration: '12 मिनिटे',
          category: 'सुरक्षा',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: Video,
          title: 'व्हॉट्सअॅपवर व्हिडिओ कॉलिंग',
          description: 'कुटुंब आणि मित्रांशी व्हिडिओ कॉलद्वारे संपर्क साधा',
          difficulty: 'beginner' as const,
          duration: '15 मिनिटे',
          category: 'संवाद',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: ShoppingCart,
          title: 'सुरक्षित ऑनलाइन खरेदी',
          description: 'ऑनलाइन सुरक्षितपणे खरेदी कशी करावी आणि फसवणूक कशी टाळावी ते शिका',
          difficulty: 'intermediate' as const,
          duration: '25 मिनिटे',
          category: 'खरेदी',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: FileText,
          title: 'फॉर्म डाउनलोड आणि भरणे',
          description: 'सरकारी फॉर्म डाउनलोड करा आणि ते डिजिटली भरा',
          difficulty: 'intermediate' as const,
          duration: '18 मिनिटे',
          category: 'मूलभूत',
          videoUrl: 'https://youtube.com'
        },
        {
          icon: Monitor,
          title: 'सरकारी पोर्टल वापरणे',
          description: 'सरकारी वेबसाइट्स नेव्हिगेट करा आणि ऑनलाइन सेवांमध्ये प्रवेश मिळवा',
          difficulty: 'advanced' as const,
          duration: '30 मिनिटे',
          category: 'इंटरनेट',
          videoUrl: 'https://youtube.com'
        }
      ]
    }
  };

  const t = content[language];

  const filteredTutorials = t.tutorials.filter((tutorial) => {
    const matchesSearch = tutorial.title.toLowerCase().includes(search.toLowerCase()) ||
                         tutorial.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           tutorial.category?.toLowerCase() === selectedCategory.toLowerCase() ||
                           t.categories[0].toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      <PageHeader
        icon={BookOpen}
        title={t.title}
        description={t.description}
        gradient="from-blue-600 to-indigo-600"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <SearchBar
            placeholder={t.searchPlaceholder}
            value={search}
            onChange={setSearch}
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {t.categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setSelectedCategory(index === 0 ? 'all' : category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all hover-elevate active-elevate-2 ${
                (index === 0 && selectedCategory === 'all') || category === selectedCategory
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}
              data-testid={`button-category-${category.toLowerCase()}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutorials.map((tutorial, index) => (
            <div key={index} style={{ animationDelay: `${index * 0.05}s` }}>
              <TutorialCard
                {...tutorial}
                language={language}
                onClick={() => console.log('Open tutorial:', tutorial.title)}
              />
            </div>
          ))}
        </div>

        {filteredTutorials.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {language === 'en' ? 'No tutorials found matching your search.' : 'तुमच्या शोधाशी जुळणारे कोणतेही ट्यूटोरियल सापडले नाहीत.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
