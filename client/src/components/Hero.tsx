import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@assets/generated_images/Indian_citizens_digital_empowerment_ca0a3868.png';

interface HeroProps {
  language: 'en' | 'mr';
}

export default function Hero({ language }: HeroProps) {
  const content = {
    en: {
      badge: 'Empowering Maharashtra',
      title: 'Your Digital Journey Starts Here',
      subtitle: 'Free digital literacy, financial safety, skill development, and government schemes - all in one place',
      primaryCta: 'Get Started',
      secondaryCta: 'Browse Schemes',
      trustPoints: [
        'Government Verified',
        '50,000+ Citizens Helped',
        'Available in Marathi',
        'Completely Free'
      ]
    },
    mr: {
      badge: 'महाराष्ट्राचे सशक्तीकरण',
      title: 'तुमचा डिजिटल प्रवास येथे सुरू होतो',
      subtitle: 'मोफत डिजिटल साक्षरता, आर्थिक सुरक्षा, कौशल्य विकास आणि सरकारी योजना - सर्व एकाच ठिकाणी',
      primaryCta: 'सुरू करा',
      secondaryCta: 'योजना पहा',
      trustPoints: [
        'सरकारी प्रमाणित',
        '50,000+ नागरिकांना मदत',
        'मराठीत उपलब्ध',
        'पूर्णपणे मोफत'
      ]
    }
  };

  const t = content[language];

  return (
    <section className="relative min-h-[600px] md:min-h-[700px] bg-gradient-to-br from-blue-600 via-blue-500 to-teal-500 overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:32px_32px]" />
      
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-up">
            <div className="inline-block">
              <div className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-medium animate-pulse-slow">
                {t.badge}
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              {t.title}
            </h1>

            <p className="text-lg md:text-xl text-blue-50 leading-relaxed max-w-xl">
              {t.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
                data-testid="button-hero-primary"
              >
                {t.primaryCta}
                <ArrowRight className="ml-2 size-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="backdrop-blur-md bg-white/10 border-white/30 text-white hover:bg-white/20"
                data-testid="button-hero-secondary"
              >
                {t.secondaryCta}
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {t.trustPoints.map((point, i) => (
                <div key={i} className="flex items-center gap-2 text-blue-50">
                  <CheckCircle2 className="size-5 text-teal-300" />
                  <span className="text-sm font-medium">{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Citizens using digital services"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
