import { BookOpen, Shield, Briefcase, Gift, Users, Heart, TrendingUp, Star } from 'lucide-react';
import Hero from '@/components/Hero';
import FeatureCard from '@/components/FeatureCard';
import InfoPanel from '@/components/InfoPanel';
import StatsCard from '@/components/StatsCard';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Home() {
  const { language } = useLanguage();
  const content = {
    en: {
      featuresTitle: 'How We Help You',
      featuresSubtitle: 'Everything you need for your digital journey',
      features: [
        {
          icon: BookOpen,
          title: 'Digital Literacy',
          description: 'Learn essential digital skills with easy-to-follow tutorials in your language',
          gradient: 'from-blue-500 to-indigo-500',
          href: '/digital-literacy'
        },
        {
          icon: Shield,
          title: 'Financial Safety',
          description: 'Stay safe from online fraud with UPI and digital payment security guides',
          gradient: 'from-teal-500 to-emerald-500',
          href: '/upi-finance'
        },
        {
          icon: Briefcase,
          title: 'Jobs & Skills',
          description: 'Find job opportunities and free skill development courses',
          gradient: 'from-purple-500 to-pink-500',
          href: '/jobs-skills'
        },
        {
          icon: Gift,
          title: 'Govt Schemes',
          description: 'Discover and apply for government schemes you\'re eligible for',
          gradient: 'from-orange-500 to-red-500',
          href: '/schemes'
        }
      ],
      whoWeHelp: 'Who We Help',
      helpCategories: [
        { icon: Users, title: 'Senior Citizens', desc: 'Simple tutorials for first-time smartphone users' },
        { icon: Heart, title: 'Rural Communities', desc: 'Access government schemes and digital services' },
        { icon: TrendingUp, title: 'Job Seekers', desc: 'Find employment and upskill opportunities' },
        { icon: Star, title: 'Small Business', desc: 'Digital payment and online business tools' }
      ],
      ctaTitle: 'Ready to Start Your Digital Journey?',
      ctaDesc: 'Join thousands of citizens who have empowered themselves through SmartConnect',
      ctaButton: 'Get Started Today',
      stats: {
        citizens: { label: 'Citizens Helped', value: '50K+' },
        tutorials: { label: 'Free Tutorials', value: '200+' },
        stories: { label: 'Success Stories', value: '1,500+' },
        schemes: { label: 'Active Schemes', value: '150+' }
      }
    },
    mr: {
      featuresTitle: 'आम्ही तुम्हाला कशी मदत करतो',
      featuresSubtitle: 'तुमच्या डिजिटल प्रवासासाठी आवश्यक असलेली प्रत्येक गोष्ट',
      features: [
        {
          icon: BookOpen,
          title: 'डिजिटल साक्षरता',
          description: 'तुमच्या भाषेत सोप्या ट्यूटोरियल्ससह आवश्यक डिजिटल कौशल्ये शिका',
          gradient: 'from-blue-500 to-indigo-500',
          href: '/digital-literacy'
        },
        {
          icon: Shield,
          title: 'आर्थिक सुरक्षा',
          description: 'UPI आणि डिजिटल पेमेंट सुरक्षा मार्गदर्शकांसह ऑनलाइन फसवणुकीपासून सुरक्षित रहा',
          gradient: 'from-teal-500 to-emerald-500',
          href: '/upi-finance'
        },
        {
          icon: Briefcase,
          title: 'नोकऱ्या आणि कौशल्ये',
          description: 'नोकरीच्या संधी आणि मोफत कौशल्य विकास अभ्यासक्रम शोधा',
          gradient: 'from-purple-500 to-pink-500',
          href: '/jobs-skills'
        },
        {
          icon: Gift,
          title: 'सरकारी योजना',
          description: 'तुम्ही पात्र असलेल्या सरकारी योजना शोधा आणि अर्ज करा',
          gradient: 'from-orange-500 to-red-500',
          href: '/schemes'
        }
      ],
      whoWeHelp: 'आम्ही कोणाला मदत करतो',
      helpCategories: [
        { icon: Users, title: 'ज्येष्ठ नागरिक', desc: 'प्रथमच स्मार्टफोन वापरणाऱ्यांसाठी सोपे ट्यूटोरियल' },
        { icon: Heart, title: 'ग्रामीण समुदाय', desc: 'सरकारी योजना आणि डिजिटल सेवांमध्ये प्रवेश' },
        { icon: TrendingUp, title: 'नोकरी शोधणारे', desc: 'रोजगार आणि कौशल्य वाढवण्याच्या संधी शोधा' },
        { icon: Star, title: 'लघु व्यवसाय', desc: 'डिजिटल पेमेंट आणि ऑनलाइन व्यवसाय साधने' }
      ],
      ctaTitle: 'तुमचा डिजिटल प्रवास सुरू करायला तयार आहात?',
      ctaDesc: 'SmartConnect द्वारे स्वतःला सक्षम बनवलेल्या हजारो नागरिकांमध्ये सामील व्हा',
      ctaButton: 'आज सुरुवात करा',
      stats: {
        citizens: { label: 'नागरिकांना मदत', value: '50K+' },
        tutorials: { label: 'मोफत ट्यूटोरियल', value: '200+' },
        stories: { label: 'यशोगाथा', value: '1,500+' },
        schemes: { label: 'सक्रिय योजना', value: '150+' }
      }
    }
  };

  const t = content[language];

  return (
    <div className="min-h-screen flex flex-col">
      <Hero language={language} />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6">
        <InfoPanel
          icon={Shield}
          title={language === 'en' ? 'Beware of Fraud' : 'फसवणुकीपासून सावध रहा'}
          message={language === 'en' 
            ? 'Never share your OTP, PIN, or CVV with anyone. Government officials will never ask for these details over phone or SMS.'
            : 'कधीही कोणाशीही तुमचा OTP, PIN किंवा CVV शेअर करू नका. सरकारी अधिकारी फोन किंवा SMS वर या तपशीलासाठी कधीही विचारणार नाहीत.'
          }
          type="warning"
        />
      </div>

      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              {t.featuresTitle}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.featuresSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.features.map((feature, index) => (
              <div 
                key={index}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-up">
            {t.whoWeHelp}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.helpCategories.map((category, index) => (
              <Card 
                key={index}
                className="p-6 text-center hover:shadow-lg transition-all animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="size-16 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center mx-auto mb-4">
                  <category.icon className="size-8 text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{category.title}</h3>
                <p className="text-sm text-muted-foreground">{category.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatsCard icon={Users} value={t.stats.citizens.value} label={t.stats.citizens.label} />
            <StatsCard icon={BookOpen} value={t.stats.tutorials.value} label={t.stats.tutorials.label} />
            <StatsCard icon={Star} value={t.stats.stories.value} label={t.stats.stories.label} />
            <StatsCard icon={Gift} value={t.stats.schemes.value} label={t.stats.schemes.label} />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-teal-500">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 animate-fade-up">
            {t.ctaTitle}
          </h2>
          <p className="text-lg md:text-xl text-blue-50 mb-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            {t.ctaDesc}
          </p>
          <Button 
            size="lg" 
            className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl hover:shadow-2xl hover:scale-105 transition-all animate-fade-up"
            style={{ animationDelay: '0.2s' }}
            data-testid="button-cta"
          >
            {t.ctaButton}
          </Button>
        </div>
      </section>
    </div>
  );
}
