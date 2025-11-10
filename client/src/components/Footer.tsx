import { Link } from "wouter";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Globe,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { language = "en" } = useLanguage();

  const t = {
    en: {
      tagline: "Empowering Maharashtra through Digital Literacy",
      govt: "A Government of Maharashtra Initiative",
      quickLinks: "Quick Links",
      learnMore: "Learn More",
      contact: "Contact Us",
      rights: "© 2025 SmartConnect. All rights reserved.",
      email: "support@smartconnect.gov.in",
      phone: "1800-XXX-XXXX",
      address: "Maharashtra, India",
    },
    mr: {
      tagline: "डिजिटल साक्षरतेद्वारे महाराष्ट्राचे सशक्तीकरण",
      govt: "महाराष्ट्र शासनाचा उपक्रम",
      quickLinks: "द्रुत दुवे",
      learnMore: "अधिक जाणून घ्या",
      contact: "आमच्याशी संपर्क साधा",
      rights: "© २०२५ स्मार्टकनेक्ट. सर्व हक्क राखीव.",
      email: "support@smartconnect.gov.in",
      phone: "१८००-XXX-XXXX",
      address: "महाराष्ट्र, भारत",
    },
  }[language];

  const quickLinks = [
    { en: "Home", mr: "मुख्यपृष्ठ", href: "/" },
    { en: "Digital Literacy", mr: "डिजिटल साक्षरता", href: "/digital-literacy" },
    { en: "UPI & Finance", mr: "UPI आणि वित्त", href: "/upi-finance" },
    { en: "Jobs & Skills", mr: "नोकऱ्या आणि कौशल्ये", href: "/jobs-skills" },
    { en: "Govt Schemes", mr: "सरकारी योजना", href: "/schemes" },
  ];

  const learnMore = [
    { en: "About Us", mr: "आमच्याबद्दल", href: "/about" },
    { en: "Volunteer", mr: "स्वयंसेवक", href: "/volunteer" },
    { en: "Contact", mr: "संपर्क", href: "/contact" },
    { en: "FAQs", mr: "वारंवार विचारले जाणारे", href: "/faq" },
  ];

  return (
    <>
      {/* Elegant Divider ABOVE Footer */}
      <div className="w-full bg-gradient-to-r from-transparent via-teal-300 to-transparent h-1 shadow-lg" />

      {/* Main Footer */}
      <footer className="bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50">
        {/* Subtle Wave (non-overlapping) */}
        <div className="w-full">
          <svg
            viewBox="0 0 1440 80"
            className="w-full h-20 text-white"
            preserveAspectRatio="none"
          >
            <path
              fill="currentColor"
              d="M0,0 C320,60 1120,20 1440,50 L1440,80 L0,80 Z"
            />
          </svg>
        </div>

        {/* Footer Content */}
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

            {/* Brand */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-600 shadow-xl flex items-center justify-center ring-4 ring-teal-100">
                  <Globe className="w-9 h-9 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-teal-900">SmartConnect</h1>
                  <p className="text-sm font-bold text-teal-600">{t.govt}</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed max-w-xs">{t.tagline}</p>

              <div className="flex gap-3">
                {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                  <Button
                    key={i}
                    size="icon"
                    className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-500 text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
                  >
                    <Icon className="w-6 h-6" />
                  </Button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-2xl font-bold text-teal-900 mb-6">{t.quickLinks}</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-3 text-gray-700 hover:text-teal-600 font-medium transition-all duration-300"
                    >
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-2 transition-all" />
                      {language === "en" ? link.en : link.mr}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Learn More */}
            <div>
              <h3 className="text-2xl font-bold text-teal-900 mb-6">{t.learnMore}</h3>
              <ul className="space-y-3">
                {learnMore.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-3 text-gray-700 hover:text-teal-600 font-medium transition-all duration-300"
                    >
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-2 transition-all" />
                      {language === "en" ? link.en : link.mr}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-2xl font-bold text-teal-900 mb-6">{t.contact}</h3>
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center shadow-md">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-semibold text-teal-700">{t.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-md">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Helpline</p>
                    <p className="font-semibold text-teal-700">{t.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-md">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-semibold text-teal-700">{t.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-8 mt-16">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-lg font-medium tracking-wider">
              {t.rights}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
