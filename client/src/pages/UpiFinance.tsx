import { useState } from 'react';
import { Shield, AlertTriangle, Lock, Smartphone, CreditCard, BadgeCheck, Phone, MessageSquare } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SearchBar from '@/components/SearchBar';
import InfoPanel from '@/components/InfoPanel';
import TutorialCard from '@/components/TutorialCard';
import { Card } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

export default function UpiFinance() {
  const { language } = useLanguage();
  const [search, setSearch] = useState('');

  const content = {
    en: {
      title: 'UPI & Finance Safety',
      description: 'Learn to use digital payments safely and protect yourself from online fraud. Essential security tips for UPI, mobile banking, and digital transactions.',
      searchPlaceholder: 'Search safety guides...',
      alertTitle: 'Important: Prevent Online Fraud',
      alertMessage: 'Never share your OTP, PIN, CVV, or password with anyone - not even bank employees or customer care. Government officials will never ask for these details.',
      safetyTips: [
        {
          icon: Lock,
          title: 'Never Share OTP or PIN',
          description: 'Your OTP, UPI PIN, ATM PIN, and CVV are confidential. No legitimate organization will ever ask for these.'
        },
        {
          icon: Phone,
          title: 'Beware of Fake Calls',
          description: 'Fraudsters pose as bank officials or customer care. Always verify by calling official numbers.'
        },
        {
          icon: BadgeCheck,
          title: 'Verify Payment Requests',
          description: 'Always double-check the recipient name and UPI ID before sending money. There is no "Undo" button.'
        },
        {
          icon: MessageSquare,
          title: 'Ignore Suspicious Links',
          description: 'Do not click on links received via SMS or WhatsApp claiming to be from banks or government.'
        }
      ],
      guides: [
        {
          icon: Smartphone,
          title: 'Setting Up UPI Payment',
          description: 'Step-by-step guide to link your bank account and create UPI PIN',
          difficulty: 'beginner' as const,
          duration: '20 min',
          category: 'UPI Basics'
        },
        {
          icon: CreditCard,
          title: 'Making Safe UPI Payments',
          description: 'How to send and receive money safely using UPI apps',
          difficulty: 'beginner' as const,
          duration: '15 min',
          category: 'UPI Basics'
        },
        {
          icon: Shield,
          title: 'Identifying Fraud Calls',
          description: 'Recognize common fraud tactics and protect yourself',
          difficulty: 'intermediate' as const,
          duration: '18 min',
          category: 'Fraud Prevention'
        },
        {
          icon: Lock,
          title: 'Securing Your Mobile Banking',
          description: 'Best practices for keeping your banking app secure',
          difficulty: 'intermediate' as const,
          duration: '22 min',
          category: 'Security'
        }
      ],
      videoTitle: 'Watch: Common UPI Scams and How to Avoid Them',
      videoDescription: 'Learn from real examples of fraud attempts and how to protect yourself'
    },
    mr: {
      title: 'UPI आणि वित्त सुरक्षा',
      description: 'डिजिटल पेमेंट सुरक्षितपणे कसे वापरावे आणि ऑनलाइन फसवणुकीपासून स्वतःचे रक्षण कसे करावे ते शिका. UPI, मोबाइल बँकिंग आणि डिजिटल व्यवहारांसाठी आवश्यक सुरक्षा टिप्स.',
      searchPlaceholder: 'सुरक्षा मार्गदर्शक शोधा...',
      alertTitle: 'महत्त्वाचे: ऑनलाइन फसवणूक टाळा',
      alertMessage: 'तुमचा OTP, PIN, CVV किंवा पासवर्ड कोणाशीही शेअर करू नका - बँक कर्मचारी किंवा कस्टमर केअरसह. सरकारी अधिकारी या तपशीलासाठी कधीही विचारणार नाहीत.',
      safetyTips: [
        {
          icon: Lock,
          title: 'OTP किंवा PIN कधीही शेअर करू नका',
          description: 'तुमचा OTP, UPI PIN, ATM PIN आणि CVV गोपनीय आहेत. कोणतीही वैध संस्था यासाठी कधीही विचारणार नाही.'
        },
        {
          icon: Phone,
          title: 'बनावट कॉलपासून सावध रहा',
          description: 'फसवणूक करणारे बँक अधिकारी किंवा कस्टमर केअर म्हणून भासवतात. नेहमी अधिकृत नंबरवर कॉल करून पडताळा.'
        },
        {
          icon: BadgeCheck,
          title: 'पेमेंट विनंत्या पडताळा',
          description: 'पैसे पाठवण्यापूर्वी नेहमी प्राप्तकर्त्याचे नाव आणि UPI ID दोनदा तपासा. "अनडू" बटण नाही.'
        },
        {
          icon: MessageSquare,
          title: 'संशयास्पद लिंक दुर्लक्ष करा',
          description: 'SMS किंवा व्हॉट्सअॅपद्वारे प्राप्त झालेल्या बँक किंवा सरकारच्या नावाच्या लिंकवर क्लिक करू नका.'
        }
      ],
      guides: [
        {
          icon: Smartphone,
          title: 'UPI पेमेंट सेट करणे',
          description: 'तुमचे बँक खाते लिंक करण्यासाठी आणि UPI PIN तयार करण्यासाठी पायरी-दर-पायरी मार्गदर्शक',
          difficulty: 'beginner' as const,
          duration: '20 मिनिटे',
          category: 'UPI मूलभूत'
        },
        {
          icon: CreditCard,
          title: 'सुरक्षित UPI पेमेंट करणे',
          description: 'UPI अॅप्स वापरून सुरक्षितपणे पैसे कसे पाठवायचे आणि प्राप्त करायचे',
          difficulty: 'beginner' as const,
          duration: '15 मिनिटे',
          category: 'UPI मूलभूत'
        },
        {
          icon: Shield,
          title: 'फसवणूक कॉल ओळखणे',
          description: 'सामान्य फसवणूक युक्त्या ओळखा आणि स्वतःचे रक्षण करा',
          difficulty: 'intermediate' as const,
          duration: '18 मिनिटे',
          category: 'फसवणूक प्रतिबंध'
        },
        {
          icon: Lock,
          title: 'तुमचे मोबाइल बँकिंग सुरक्षित करणे',
          description: 'तुमचे बँकिंग अॅप सुरक्षित ठेवण्यासाठी सर्वोत्तम पद्धती',
          difficulty: 'intermediate' as const,
          duration: '22 मिनिटे',
          category: 'सुरक्षा'
        }
      ],
      videoTitle: 'पहा: सामान्य UPI घोटाळे आणि ते कसे टाळावे',
      videoDescription: 'फसवणुकीच्या प्रयत्नांची वास्तविक उदाहरणे आणि स्वतःचे रक्षण कसे करावे ते जाणून घ्या'
    }
  };

  const t = content[language];

  const filteredGuides = t.guides.filter((guide) =>
    guide.title.toLowerCase().includes(search.toLowerCase()) ||
    guide.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <PageHeader
        icon={Shield}
        title={t.title}
        description={t.description}
        gradient="from-teal-600 to-emerald-600"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <InfoPanel
            icon={AlertTriangle}
            title={t.alertTitle}
            message={t.alertMessage}
            type="warning"
            dismissible={false}
          />
        </div>

        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            {language === 'en' ? 'Essential Safety Tips' : 'आवश्यक सुरक्षा टिप्स'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.safetyTips.map((tip, index) => (
              <Card key={index} className="p-6 animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-start gap-4">
                  <div className="size-12 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                    <tip.icon className="size-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{tip.title}</h3>
                    <p className="text-sm text-muted-foreground">{tip.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            {language === 'en' ? 'Learning Guides' : 'शिकण्याचे मार्गदर्शक'}
          </h2>
          <div className="mb-6">
            <SearchBar
              placeholder={t.searchPlaceholder}
              value={search}
              onChange={setSearch}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGuides.map((guide, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.05}s` }}>
                <TutorialCard
                  {...guide}
                  onClick={() => console.log('Open guide:', guide.title)}
                />
              </div>
            ))}
          </div>
        </div>

        <Card className="p-8 bg-gradient-to-br from-blue-50 to-teal-50 dark:from-blue-950/30 dark:to-teal-950/30 border-blue-200 dark:border-blue-900">
          <h3 className="text-xl font-semibold mb-2">{t.videoTitle}</h3>
          <p className="text-sm text-muted-foreground mb-4">{t.videoDescription}</p>
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">
              {language === 'en' ? 'Video Player (YouTube Embed)' : 'व्हिडिओ प्लेयर (YouTube एम्बेड)'}
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
