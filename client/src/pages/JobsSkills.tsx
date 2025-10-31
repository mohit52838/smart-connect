import { useState } from 'react';
import { Briefcase, GraduationCap, TrendingUp, Code, Palette, Calculator, Users, Globe } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import FeatureCard from '@/components/FeatureCard';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

export default function JobsSkills() {
  const { language } = useLanguage();

  const content = {
    en: {
      title: 'Jobs & Skills Development',
      description: 'Find job opportunities, free skill development courses, and career guidance to build your future.',
      freeCoursesTitle: 'Free Skill Development Courses',
      freeCourses: [
        {
          icon: Code,
          title: 'Web Development',
          description: 'Learn HTML, CSS, JavaScript, and build websites from scratch',
          href: 'https://www.freecodecamp.org'
        },
        {
          icon: Palette,
          title: 'Graphic Design',
          description: 'Master Canva and basic design principles for social media',
          href: 'https://www.canva.com/learn'
        },
        {
          icon: Calculator,
          title: 'Digital Marketing',
          description: 'Learn SEO, social media marketing, and Google Ads basics',
          href: 'https://learndigital.withgoogle.com'
        },
        {
          icon: Users,
          title: 'Spoken English',
          description: 'Improve your English communication for professional settings',
          href: 'https://www.youtube.com/@BBCLearningEnglish'
        },
        {
          icon: GraduationCap,
          title: 'Data Entry & MS Office',
          description: 'Essential computer skills for office jobs',
          href: 'https://www.gcfglobal.org'
        },
        {
          icon: Globe,
          title: 'Freelancing Basics',
          description: 'Learn how to start freelancing and work from home',
          href: 'https://www.upwork.com/resources'
        }
      ],
      jobCategoriesTitle: 'Job Categories',
      jobCategories: [
        'IT & Software',
        'Sales & Marketing',
        'Customer Support',
        'Data Entry',
        'Teaching & Training',
        'Healthcare',
        'Banking & Finance',
        'Government Jobs'
      ],
      jobPortalsTitle: 'Popular Job Portals',
      jobPortals: [
        { name: 'Naukri.com', url: 'https://www.naukri.com' },
        { name: 'Indeed India', url: 'https://www.indeed.co.in' },
        { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs' },
        { name: 'Freshersworld', url: 'https://www.freshersworld.com' },
        { name: 'Government Jobs', url: 'https://www.sarkariresult.com' }
      ],
      tipsTitle: 'Quick Tips for Job Seekers',
      tips: [
        'Create a professional resume highlighting your skills and experience',
        'Build a LinkedIn profile to connect with recruiters',
        'Learn at least one in-demand skill through free online courses',
        'Practice common interview questions in English and Marathi',
        'Always verify job postings to avoid scams - never pay for job applications',
        'Update your skills regularly to stay competitive in the job market'
      ]
    },
    mr: {
      title: 'नोकऱ्या आणि कौशल्य विकास',
      description: 'नोकरीच्या संधी, मोफत कौशल्य विकास अभ्यासक्रम आणि तुमचे भविष्य घडवण्यासाठी करिअर मार्गदर्शन शोधा.',
      freeCoursesTitle: 'मोफत कौशल्य विकास अभ्यासक्रम',
      freeCourses: [
        {
          icon: Code,
          title: 'वेब डेव्हलपमेंट',
          description: 'HTML, CSS, JavaScript शिका आणि सुरवातीपासून वेबसाइट तयार करा',
          href: 'https://www.freecodecamp.org'
        },
        {
          icon: Palette,
          title: 'ग्राफिक डिझाइन',
          description: 'सोशल मीडियासाठी Canva आणि मूलभूत डिझाइन तत्त्वे शिका',
          href: 'https://www.canva.com/learn'
        },
        {
          icon: Calculator,
          title: 'डिजिटल मार्केटिंग',
          description: 'SEO, सोशल मीडिया मार्केटिंग आणि Google Ads मूलभूत शिका',
          href: 'https://learndigital.withgoogle.com'
        },
        {
          icon: Users,
          title: 'बोलणे इंग्रजी',
          description: 'व्यावसायिक सेटिंग्जसाठी तुमचा इंग्रजी संवाद सुधारा',
          href: 'https://www.youtube.com/@BBCLearningEnglish'
        },
        {
          icon: GraduationCap,
          title: 'डेटा एंट्री आणि MS Office',
          description: 'ऑफिस नोकऱ्यांसाठी आवश्यक संगणक कौशल्ये',
          href: 'https://www.gcfglobal.org'
        },
        {
          icon: Globe,
          title: 'फ्रीलान्सिंग मूलभूत',
          description: 'फ्रीलान्सिंग कसे सुरू करावे आणि घरून काम करावे ते शिका',
          href: 'https://www.upwork.com/resources'
        }
      ],
      jobCategoriesTitle: 'नोकरी श्रेण्या',
      jobCategories: [
        'IT आणि सॉफ्टवेअर',
        'विक्री आणि विपणन',
        'ग्राहक सहाय्य',
        'डेटा एंट्री',
        'शिकवणी आणि प्रशिक्षण',
        'आरोग्य सेवा',
        'बँकिंग आणि वित्त',
        'सरकारी नोकऱ्या'
      ],
      jobPortalsTitle: 'लोकप्रिय जॉब पोर्टल',
      jobPortals: [
        { name: 'Naukri.com', url: 'https://www.naukri.com' },
        { name: 'Indeed India', url: 'https://www.indeed.co.in' },
        { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs' },
        { name: 'Freshersworld', url: 'https://www.freshersworld.com' },
        { name: 'सरकारी नोकऱ्या', url: 'https://www.sarkariresult.com' }
      ],
      tipsTitle: 'नोकरी शोधणाऱ्यांसाठी जलद टिप्स',
      tips: [
        'तुमची कौशल्ये आणि अनुभव हायलाइट करणारा व्यावसायिक रिझ्युमे तयार करा',
        'भरतीकर्त्यांशी कनेक्ट होण्यासाठी LinkedIn प्रोफाइल तयार करा',
        'मोफत ऑनलाइन अभ्यासक्रमांद्वारे किमान एक मागणी असलेले कौशल्य शिका',
        'इंग्रजी आणि मराठीतील सामान्य मुलाखत प्रश्नांचा सराव करा',
        'घोटाळे टाळण्यासाठी नेहमी नोकरी पोस्टिंग पडताळा - नोकरी अर्जासाठी कधीही पैसे देऊ नका',
        'नोकरी बाजारात स्पर्धात्मक राहण्यासाठी तुमची कौशल्ये नियमितपणे अपडेट करा'
      ]
    }
  };

  const t = content[language];

  return (
    <div className="min-h-screen">
      <PageHeader
        icon={Briefcase}
        title={t.title}
        description={t.description}
        gradient="from-purple-600 to-pink-600"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">{t.freeCoursesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.freeCourses.map((course, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.05}s` }}>
                <FeatureCard
                  {...course}
                  gradient="from-purple-500 to-pink-500"
                />
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">{t.jobPortalsTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {t.jobPortals.map((portal, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-all animate-fade-up" style={{ animationDelay: `${index * 0.05}s` }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold mb-1">{portal.name}</h3>
                      <p className="text-xs text-muted-foreground">{portal.url}</p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => window.open(portal.url, '_blank')}
                      data-testid={`button-portal-${portal.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {language === 'en' ? 'Visit' : 'भेट द्या'}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">{t.jobCategoriesTitle}</h2>
            <Card className="p-6">
              <ul className="space-y-3">
                {t.jobCategories.map((category, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm">
                    <div className="size-2 rounded-full bg-primary" />
                    {category}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border-purple-200 dark:border-purple-900">
          <h3 className="text-xl font-semibold mb-4">{t.tipsTitle}</h3>
          <ul className="space-y-3">
            {t.tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3">
                <TrendingUp className="size-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm">{tip}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
