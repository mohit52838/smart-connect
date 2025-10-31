import { Link } from 'wouter';
import { Facebook, Twitter, Youtube, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FooterProps {
  language: 'en' | 'mr';
}

export default function Footer({ language }: FooterProps) {
  const content = {
    en: {
      tagline: 'Empowering Maharashtra through digital literacy',
      quickLinks: 'Quick Links',
      community: 'Community',
      contact: 'Contact Us',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Digital Literacy', href: '/digital-literacy' },
        { label: 'UPI & Finance', href: '/upi-finance' },
        { label: 'Jobs & Skills', href: '/jobs-skills' },
        { label: 'Government Schemes', href: '/schemes' },
        { label: 'Success Stories', href: '/stories' },
      ],
      communityLinks: [
        { label: 'About Us', href: '/about' },
        { label: 'Volunteer', href: '/volunteer' },
        { label: 'Contact', href: '/contact' },
        { label: 'FAQs', href: '/faq' },
      ],
      contactInfo: {
        email: 'support@smartconnect.gov.in',
        phone: '1800-XXX-XXXX',
        address: 'Maharashtra, India'
      },
      rights: '© 2025 SmartConnect. All rights reserved.',
      govt: 'A Government of Maharashtra Initiative'
    },
    mr: {
      tagline: 'डिजिटल साक्षरतेद्वारे महाराष्ट्राचे सशक्तीकरण',
      quickLinks: 'द्रुत दुवे',
      community: 'समुदाय',
      contact: 'आमच्याशी संपर्क साधा',
      links: [
        { label: 'मुख्यपृष्ठ', href: '/' },
        { label: 'डिजिटल साक्षरता', href: '/digital-literacy' },
        { label: 'UPI आणि वित्त', href: '/upi-finance' },
        { label: 'नोकऱ्या आणि कौशल्ये', href: '/jobs-skills' },
        { label: 'सरकारी योजना', href: '/schemes' },
        { label: 'यशोगाथा', href: '/stories' },
      ],
      communityLinks: [
        { label: 'आमच्याबद्दल', href: '/about' },
        { label: 'स्वयंसेवक', href: '/volunteer' },
        { label: 'संपर्क', href: '/contact' },
        { label: 'वारंवार विचारले जाणारे प्रश्न', href: '/faq' },
      ],
      contactInfo: {
        email: 'support@smartconnect.gov.in',
        phone: '1800-XXX-XXXX',
        address: 'महाराष्ट्र, भारत'
      },
      rights: '© 2025 SmartConnect. सर्व हक्क राखीव.',
      govt: 'महाराष्ट्र शासनाचा उपक्रम'
    }
  };

  const t = content[language];

  return (
    <footer className="bg-card border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="size-10 rounded-full bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
                <Globe className="size-6 text-white" />
              </div>
              <div>
                <div className="text-lg font-bold">SmartConnect</div>
                <div className="text-xs text-muted-foreground">{t.govt}</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.tagline}
            </p>
            <div className="flex gap-2">
              <Button size="icon" variant="outline" data-testid="link-facebook">
                <Facebook className="size-4" />
              </Button>
              <Button size="icon" variant="outline" data-testid="link-twitter">
                <Twitter className="size-4" />
              </Button>
              <Button size="icon" variant="outline" data-testid="link-youtube">
                <Youtube className="size-4" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t.quickLinks}</h3>
            <ul className="space-y-2">
              {t.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t.community}</h3>
            <ul className="space-y-2">
              {t.communityLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t.contact}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="size-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{t.contactInfo.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="size-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{t.contactInfo.phone}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="size-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{t.contactInfo.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">{t.rights}</p>
        </div>
      </div>
    </footer>
  );
}
