import { BookOpen, Shield, Briefcase, Gift, ArrowRight, Users, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation } from "wouter";

export default function Home() {
  const { language = "en" } = useLanguage();
  const [, setLocation] = useLocation();

  const t = language === "en" ? {
    heroTitle: "Welcome to SmartConnect Maharashtra",
    heroDesc: "Free Digital Training • Govt Schemes • Jobs • UPI Safety • Success Stories",
    heroDesc2: "Empowering Maharashtra Citizens Age 15 to 75+",
    featuresTitle: "Everything You Need in One Place",
    featuresSubtitle: "Learn, Earn, Stay Safe — All Free, All in Marathi & English",
    ctaTitle: "Start Your Digital Journey Today!",
    ctaDesc: "Join thousands of Maharashtra citizens already using SmartConnect",
    ctaBtn: "Get Started Free"
  } : {
    heroTitle: "स्मार्टकनेक्ट महाराष्ट्रात तुमचे स्वागत आहे",
    heroDesc: "मोफत डिजिटल ट्रेनिंग • सरकारी योजना • नोकऱ्या • UPI सुरक्षा • यशोगाथा",
    heroDesc2: "महाराष्ट्रातील १५ ते ७५+ नागरिकांना सक्षम करत आहे",
    featuresTitle: "सर्व काही एकाच ठिकाणी",
    featuresSubtitle: "शिका, कमवा, सुरक्षित राहा — सर्व मोफत, मराठी + इंग्रजीत",
    ctaTitle: "आजच तुमचा डिजिटल प्रवास सुरू करा!",
    ctaDesc: "आधीच हजारो महाराष्ट्र नागरिक SmartConnect वापरत आहेत",
    ctaBtn: "मोफत सुरू करा"
  };

  const features = [
    {
      icon: BookOpen,
      title: language === "en" ? "Digital Literacy" : "डिजिटल साक्षरता",
      desc: language === "en" ? "Learn smartphone, WhatsApp, email, forms" : "स्मार्टफोन, व्हॉट्सअ‍ॅप, ईमेल, फॉर्म शिका",
      bg: "bg-gradient-to-br from-mint-100 to-teal-100",
      pattern: "bg-[radial-gradient(circle_at_15%_25%,rgba(163,230,208,0.4)_0%,transparent_50%)]",
      href: "/digital-literacy"
    },
    {
      icon: Shield,
      title: language === "en" ? "UPI & Finance Safety" : "UPI आणि आर्थिक सुरक्षा",
      desc: language === "en" ? "Never fall for fraud calls or fake OTP" : "कधीही फसवणूक कॉल किंवा खोट्या OTP ला बळी पडू नका",
      bg: "bg-gradient-to-br from-aqua-100 to-cyan-100",
      pattern: "bg-[radial-gradient(circle_at_85%_75%,rgba(103,232,249,0.4)_0%,transparent_50%)]",
      href: "/upi-finance"
    },
    {
      icon: Briefcase,
      title: language === "en" ? "Jobs & Skills" : "नोकऱ्या आणि कौशल्ये",
      desc: language === "en" ? "Free courses + real job alerts" : "मोफत कोर्स + खऱ्या नोकऱ्या",
      bg: "bg-gradient-to-br from-sky-100 to-blue-100",
      pattern: "bg-[radial-gradient(circle_at_25%_80%,rgba(135,206,235,0.4)_0%,transparent_50%)]",
      href: "/jobs-skills"
    },
    {
      icon: Gift,
      title: language === "en" ? "Govt Schemes" : "सरकारी योजना",
      desc: language === "en" ? "Ayushman, pension, subsidies — apply easily" : "आयुष्मान, पेन्शन, अनुदान — सोपे अर्ज",
      bg: "bg-gradient-to-br from-cyan-100 to-aqua-100",
      pattern: "bg-[radial-gradient(circle_at_75%_30%,rgba(34,211,238,0.4)_0%,transparent_50%)]",
      href: "/schemes"
    },
  ];

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-sky-50">

        {/* CALM & EYE-SAFE HERO – With Background Photo */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Soft Background Image */}
          <div className="absolute inset-0">
            <img
              src="https://plus.unsplash.com/premium_photo-1723485693585-274b37b3c12e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aGFwcHklMjBpbmRpYW4lMjBmYW1pbHklMjBsZWFybmluZyUyMHRvZ2V0aGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"
              alt="Happy family learning together"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-teal-800/80 via-cyan-800/70 to-sky-800/80" />
            <div className="absolute inset-0 bg-black/30" />
          </div>

          {/* Subtle Dot Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,rgba(163,230,208,0.5)_0%,transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(103,232,249,0.5)_0%,transparent_50%)]" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 drop-shadow-2xl leading-tight">
              {t.heroTitle}
            </h1>

            <p className="text-2xl md:text-4xl text-cyan-100 mb-6 font-medium max-w-5xl mx-auto">
              {t.heroDesc}
            </p>

            <p className="text-xl md:text-2xl text-teal-100 mb-16 max-w-4xl mx-auto">
              {t.heroDesc2}
            </p>

            <div className="flex flex-col sm:flex-row gap-8 justify-center">
              <Button
                size="lg"
                onClick={() => setLocation("/digital-literacy")}
                className="h-20 px-16 text-2xl font-bold bg-white text-teal-700 hover:bg-cyan-50 shadow-2xl hover:scale-110 transition-all duration-500 rounded-full"
              >
                {language === "en" ? "Start Free Now" : "आता मोफत सुरू करा"} <ArrowRight className="ml-4 w-8 h-8" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={() => setLocation("/stories")}
                className="h-20 px-16 text-2xl font-bold border-4 border-white text-white hover:bg-white hover:text-teal-700 backdrop-blur-md shadow-2xl rounded-full"
              >
                {language === "en" ? "See Success Stories" : "यशोगाथा पहा"}
              </Button>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 120" className="w-full h-32 text-slate-50">
              <path fill="currentColor" d="M0,0 C320,100 1120,20 1440,80 L1440,120 L0,120 Z" />
            </svg>
          </div>
        </section>

        {/* SOFT PASTEL CARDS */}
        <section className="py-24 px-4 -mt-20 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                {t.featuresTitle}
              </h2>
              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto">
                {t.featuresSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div key={i} className="animate-fadeInUp opacity-0" style={{ animationDelay: `${i * 120}ms` }}>
                    <Card
                      onClick={() => setLocation(f.href)}
                      className={`h-full ${f.bg} ${f.pattern} rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-white/60 hover:-translate-y-3 cursor-pointer group relative backdrop-blur-sm`}
                    >
                      <div className="p-8 text-gray-800 h-full flex flex-col">
                        <div className="w-16 h-16 rounded-2xl bg-white/70 backdrop-blur-md flex items-center justify-center shadow-md mb-6 border border-white/50">
                          <Icon className="w-10 h-10 text-teal-600" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-gray-900">
                          {f.title}
                        </h3>
                        <p className="text-gray-700 text-sm leading-relaxed mb-6 font-medium">
                          {f.desc}
                        </p>
                        <Button className="mt-auto w-full bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl h-14 shadow-md transition-all flex items-center justify-center gap-2">
                          {language === "en" ? "Explore" : "पहा"} <ArrowRight className="w-5 h-5" />
                        </Button>
                      </div>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* GENTLE CTA */}
        <section className="py-24 px-4">
          <div className="max-w-5xl mx-auto">
            <Card className="relative overflow-hidden bg-gradient-to-br from-teal-600 to-cyan-600 text-white shadow-2xl rounded-3xl">
              <div className="absolute inset-0 bg-black opacity-20" />
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_50%_50%,rgba(163,230,208,0.5)_0%,transparent_60%)]" />
              
              <div className="relative z-10 p-12 md:p-16 text-center">
                <div className="flex justify-center mb-8">
                  <Users className="w-20 h-20 text-cyan-100" />
                </div>
                <h2 className="text-4xl md:text-6xl font-bold mb-6">
                  {t.ctaTitle}
                </h2>
                <p className="text-xl md:text-2xl text-cyan-100 mb-10 max-w-3xl mx-auto">
                  {t.ctaDesc}
                </p>
                <Button
                  size="lg"
                  onClick={() => setLocation("/contact")}
                  className="h-16 px-12 text-xl font-bold bg-white text-teal-700 hover:bg-cyan-50 shadow-2xl hover:scale-110 transition-all rounded-2xl"
                >
                  {t.ctaBtn} <Heart className="ml-3 w-8 h-8 fill-current" />
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.7s ease-out forwards; }
      `}</style>
    </>
  );
}