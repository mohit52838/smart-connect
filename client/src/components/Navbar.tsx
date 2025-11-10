import { Link, useLocation } from 'wouter';
import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type ThemeKey = 'home' | 'digitalLiteracy' | 'upiFinance' | 'jobsSkills' | 'schemes' | 'stories' | 'contact';

type ThemeStyles = {
  gradient: string;
  accentText: string;
  accentHoverText: string;
  hoverLightBg: string;
  lightBorder: string;
  iconAccent: string;
  toggleBorder: string;
  toggleHoverBorder: string;
  toggleHoverBg: string;
};

const themeConfig: Record<ThemeKey, ThemeStyles> = {
  home: {
    gradient: 'from-teal-400 via-cyan-400 to-sky-400',
    accentText: 'text-teal-600',
    accentHoverText: 'hover:text-teal-600',
    hoverLightBg: 'hover:bg-cyan-50',
    lightBorder: 'border-cyan-100',
    iconAccent: 'text-teal-600',
    toggleBorder: 'border-teal-500',
    toggleHoverBorder: 'hover:border-teal-600',
    toggleHoverBg: 'hover:bg-cyan-50',
  },
  digitalLiteracy: {
    gradient: 'from-purple-500 via-violet-500 to-indigo-500',
    accentText: 'text-purple-600',
    accentHoverText: 'hover:text-purple-600',
    hoverLightBg: 'hover:bg-purple-50',
    lightBorder: 'border-purple-100',
    iconAccent: 'text-purple-600',
    toggleBorder: 'border-purple-500',
    toggleHoverBorder: 'hover:border-purple-600',
    toggleHoverBg: 'hover:bg-purple-50',
  },
  upiFinance: {
    gradient: 'from-emerald-500 via-green-500 to-teal-600',
    accentText: 'text-emerald-600',
    accentHoverText: 'hover:text-emerald-600',
    hoverLightBg: 'hover:bg-emerald-50',
    lightBorder: 'border-emerald-100',
    iconAccent: 'text-emerald-600',
    toggleBorder: 'border-emerald-500',
    toggleHoverBorder: 'hover:border-emerald-600',
    toggleHoverBg: 'hover:bg-emerald-50',
  },
  jobsSkills: {
    gradient: 'from-violet-500 via-purple-500 to-indigo-600',
    accentText: 'text-indigo-600',
    accentHoverText: 'hover:text-indigo-600',
    hoverLightBg: 'hover:bg-indigo-50',
    lightBorder: 'border-indigo-100',
    iconAccent: 'text-indigo-600',
    toggleBorder: 'border-indigo-500',
    toggleHoverBorder: 'hover:border-indigo-600',
    toggleHoverBg: 'hover:bg-indigo-50',
  },
  schemes: {
    gradient: 'from-amber-500 via-yellow-500 to-orange-500',
    accentText: 'text-amber-600',
    accentHoverText: 'hover:text-amber-600',
    hoverLightBg: 'hover:bg-amber-50',
    lightBorder: 'border-amber-100',
    iconAccent: 'text-amber-600',
    toggleBorder: 'border-amber-500',
    toggleHoverBorder: 'hover:border-amber-600',
    toggleHoverBg: 'hover:bg-amber-50',
  },
  stories: {
    gradient: 'from-amber-500 via-yellow-500 to-amber-600',
    accentText: 'text-amber-600',
    accentHoverText: 'hover:text-amber-600',
    hoverLightBg: 'hover:bg-amber-50',
    lightBorder: 'border-amber-100',
    iconAccent: 'text-amber-600',
    toggleBorder: 'border-amber-500',
    toggleHoverBorder: 'hover:border-amber-600',
    toggleHoverBg: 'hover:bg-amber-50',
  },
  contact: {
    gradient: 'from-indigo-600 via-blue-600 to-purple-700',
    accentText: 'text-indigo-600',
    accentHoverText: 'hover:text-indigo-600',
    hoverLightBg: 'hover:bg-indigo-50',
    lightBorder: 'border-indigo-100',
    iconAccent: 'text-indigo-600',
    toggleBorder: 'border-indigo-500',
    toggleHoverBorder: 'hover:border-indigo-600',
    toggleHoverBg: 'hover:bg-indigo-50',
  },
};

const resolveThemeKey = (location: string): ThemeKey => {
  if (location.startsWith('/digital-literacy')) return 'digitalLiteracy';
  if (location.startsWith('/upi-finance')) return 'upiFinance';
  if (location.startsWith('/jobs-skills')) return 'jobsSkills';
  if (location.startsWith('/schemes')) return 'schemes';
  if (location.startsWith('/stories')) return 'stories';
  if (location.startsWith('/contact')) return 'contact';
  return 'home';
};

interface NavbarProps {
  language: 'en' | 'mr';
  onLanguageChange: (lang: 'en' | 'mr') => void;
}

export default function Navbar({ language, onLanguageChange }: NavbarProps) {
  const [location] = useLocation();

  const theme = themeConfig[resolveThemeKey(location)];

  const navItems = [
    { path: '/', label: { en: 'Home', mr: 'मुख्यपृष्ठ' } },
    { path: '/digital-literacy', label: { en: 'Digital Literacy', mr: 'डिजिटल साक्षरता' } },
    { path: '/upi-finance', label: { en: 'UPI & Finance', mr: 'UPI आणि वित्त' } },
    { path: '/jobs-skills', label: { en: 'Jobs & Skills', mr: 'नोकऱ्या आणि कौशल्ये' } },
    { path: '/schemes', label: { en: 'Schemes', mr: 'योजना' } },
    { path: '/stories', label: { en: 'Stories', mr: 'यशोगाथा' } },
    { path: '/contact', label: { en: 'Contact', mr: 'संपर्क' } },
  ];

  return (
    <nav className={cn('sticky top-0 z-50 backdrop-blur-xl bg-white/90 border-b shadow-lg', theme.lightBorder)}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo – Dynamic Gradient */}
          <Link href="/" className="flex items-center gap-3 hover:scale-105 transition-transform rounded-xl px-3 py-2">
            <div className={cn('size-11 rounded-2xl bg-gradient-to-br p-0.5 shadow-xl', theme.gradient)}>
              <div className="w-full h-full rounded-2xl bg-white/95 backdrop-blur-sm flex items-center justify-center border border-white/50">
                <Globe className={cn('size-6', theme.iconAccent)} />
              </div>
            </div>
            <div className="hidden md:block">
              <div className={cn('text-xl font-bold bg-gradient-to-r bg-clip-text text-transparent', theme.gradient)}>
                SmartConnect
              </div>
              <div className={cn('text-xs font-medium', theme.accentText)}>
                {language === 'en' ? 'Digital Upliftment' : 'डिजिटल उन्नती'}
              </div>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                data-testid={`link-nav-${item.path}`}
                className={cn(
                  'px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300',
                  location === item.path
                    ? cn('bg-gradient-to-r text-white shadow-md', theme.gradient)
                    : cn('text-gray-700', theme.hoverLightBg, theme.accentHoverText)
                )}
              >
                {item.label[language]}
              </Link>
            ))}
          </div>

          {/* Only Language Toggle – No Hamburger */}
          <div className="flex items-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onLanguageChange(language === 'en' ? 'mr' : 'en')}
              data-testid="button-language-toggle"
              className={cn(
                'gap-2 rounded-full px-4 font-medium',
                theme.accentText,
                theme.toggleBorder,
                theme.toggleHoverBg,
                theme.toggleHoverBorder
              )}
            >
              <Globe className="size-4" />
              <span className="hidden sm:inline">
                {language === 'en' ? 'मराठी' : 'English'}
              </span>
            </Button>
          </div>

        </div>
      </div>
    </nav>
  );
}