import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  language: 'en' | 'mr';
  onLanguageChange: (lang: 'en' | 'mr') => void;
}

export default function Navbar({ language, onLanguageChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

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
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-background/95 border-b animate-slide-down">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <a className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-lg px-3 py-2 transition-all">
              <div className="size-10 rounded-full bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
                <Globe className="size-6 text-white" />
              </div>
              <div className="hidden md:block">
                <div className="text-lg font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                  SmartConnect
                </div>
                <div className="text-xs text-muted-foreground">
                  {language === 'en' ? 'Digital Upliftment' : 'डिजिटल उन्नती'}
                </div>
              </div>
            </a>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a
                  data-testid={`link-nav-${item.path}`}
                  className={`px-4 py-2 text-sm font-medium rounded-lg hover-elevate active-elevate-2 transition-all ${
                    location === item.path
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground'
                  }`}
                >
                  {item.label[language]}
                </a>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onLanguageChange(language === 'en' ? 'mr' : 'en')}
              data-testid="button-language-toggle"
              className="gap-2"
            >
              <Globe className="size-4" />
              <span className="hidden sm:inline">{language === 'en' ? 'मराठी' : 'English'}</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 space-y-2 animate-fade-in">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 text-base font-medium rounded-lg hover-elevate active-elevate-2 transition-all ${
                    location === item.path
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground'
                  }`}
                >
                  {item.label[language]}
                </a>
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
