import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Star, Users, Award, TrendingUp } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import StoryCard from '@/components/StoryCard';
import StatsCard from '@/components/StatsCard';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Story } from '@shared/schema';

export default function Stories() {
  const { language } = useLanguage();
  
  const { data: stories = [], isLoading } = useQuery<Story[]>({
    queryKey: ['/api/stories'],
  });

  const content = {
    en: {
      title: 'Success Stories',
      description: 'Read inspiring stories of citizens who transformed their lives through digital empowerment. Be motivated to start your own journey.',
      statsTitle: 'Our Impact',
      stats: {
        citizens: { label: 'Lives Impacted', value: '50K+' },
        stories: { label: 'Success Stories', value: `${stories.length}+` },
        categories: { label: 'Categories', value: '6+' },
        satisfaction: { label: 'Satisfaction Rate', value: '98%' }
      },
      ctaTitle: 'Have Your Own Success Story?',
      ctaDescription: 'Share your journey and inspire others in your community',
      ctaButton: 'Share Your Story',
      loading: 'Loading success stories...',
      noStories: 'No success stories available yet. Check back soon!'
    },
    mr: {
      title: 'यशोगाथा',
      description: 'डिजिटल सशक्तीकरणाद्वारे त्यांचे जीवन बदललेल्या नागरिकांच्या प्रेरणादायक कथा वाचा. तुमचा स्वतःचा प्रवास सुरू करण्यासाठी प्रेरित व्हा.',
      statsTitle: 'आमचा प्रभाव',
      stats: {
        citizens: { label: 'प्रभावित जीवन', value: '50K+' },
        stories: { label: 'यशोगाथा', value: `${stories.length}+` },
        categories: { label: 'श्रेण्या', value: '6+' },
        satisfaction: { label: 'समाधान दर', value: '98%' }
      },
      ctaTitle: 'तुमची स्वतःची यशोगाथा आहे?',
      ctaDescription: 'तुमचा प्रवास शेअर करा आणि तुमच्या समुदायातील इतरांना प्रेरित करा',
      ctaButton: 'तुमची गोष्ट शेअर करा',
      loading: 'यशोगाथा लोड करत आहे...',
      noStories: 'अद्याप कोणत्याही यशोगाथा उपलब्ध नाहीत. लवकरच तपासा!'
    }
  };

  const t = content[language];

  return (
    <div className="min-h-screen">
      <PageHeader
        icon={Star}
        title={t.title}
        description={t.description}
        gradient="from-amber-600 to-orange-600"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">{t.statsTitle}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatsCard icon={Users} value={t.stats.citizens.value} label={t.stats.citizens.label} />
            <StatsCard icon={Star} value={t.stats.stories.value} label={t.stats.stories.label} />
            <StatsCard icon={Award} value={t.stats.categories.value} label={t.stats.categories.label} />
            <StatsCard icon={TrendingUp} value={t.stats.satisfaction.value} label={t.stats.satisfaction.label} />
          </div>
        </section>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block size-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-muted-foreground">{t.loading}</p>
          </div>
        ) : stories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {stories.map((story, index) => (
              <div key={story.id} style={{ animationDelay: `${index * 0.05}s` }}>
                <StoryCard story={story} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 mb-16">
            <Star className="size-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">{t.noStories}</p>
          </div>
        )}

        <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.ctaTitle}</h2>
          <p className="text-lg text-orange-50 mb-8 max-w-2xl mx-auto">{t.ctaDescription}</p>
          <Button 
            size="lg"
            className="bg-white text-orange-600 hover:bg-orange-50 shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
            data-testid="button-share-story"
          >
            {t.ctaButton}
          </Button>
        </div>
      </div>
    </div>
  );
}
