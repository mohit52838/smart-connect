import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Shield, AlertTriangle, Lock, Smartphone, CreditCard, Play, Clock } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function UpiFinance() {
  const { language = "en" } = useLanguage();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const content = {
    en: {
      title: "UPI & Finance Safety",
      description: "Learn to use digital payments safely and protect yourself from online fraud.",
      searchPlaceholder: "Search safety guides...",
      alertTitle: "Never Share OTP, PIN, CVV or Password!",
      alertMessage: "Fraudsters trick you into sharing these. Bank never calls asking for them.",
      categories: ["All", "UPI Basics", "Fraud Prevention", "Security"],
      guides: [
        { 
          icon: Smartphone, 
          title: "Setting Up UPI Payment", 
          desc: "Link bank account & create secure UPI PIN in 2 minutes", 
          duration: "3 min",
          level: "Beginner",
          color: "from-teal-500 to-cyan-600",
          videoUrl: "https://www.youtube.com/watch?v=X0-QiPD4kqs",
          category: "UPI Basics"
        },
        { 
          icon: CreditCard, 
          title: "Making Safe UPI Payments", 
          desc: "Send money to anyone using PhonePe, Google Pay, BHIM safely", 
          duration: "4 min",
          level: "Beginner",
          color: "from-emerald-500 to-green-600",
          videoUrl: "https://www.youtube.com/watch?v=U_5swTHAJ4c",
          category: "UPI Basics"
        },
        { 
          icon: Shield, 
          title: "Identifying Fraud Calls & Messages", 
          desc: "How fraudsters cheat with fake KYC, lottery, job offers", 
          duration: "5 min",
          level: "Important",
          color: "from-orange-500 to-red-600",
          videoUrl: "https://www.youtube.com/watch?v=DYQ8b-dANK0",
          category: "Fraud Prevention"
        },
        { 
          icon: Lock, 
          title: "Secure Your Mobile Banking App", 
          desc: "Lock apps, use strong PIN, enable biometric, avoid public Wi-Fi", 
          duration: "6 min",
          level: "Must Know",
          color: "from-purple-500 to-indigo-600",
          videoUrl: "https://www.youtube.com/watch?v=3sjvZQIz4Xo",
          category: "Security"
        },
      ],
      featuredTitle: "Watch: Common UPI Scams & How to Stay Safe",
      featuredUrl: "https://www.youtube.com/watch?v=3sjvZQIz4Xo"
    },
    mr: {
      title: "UPI आणि वित्त सुरक्षा",
      description: "डिजिटल पेमेंट सुरक्षितपणे वापरा आणि फसवणुकीपासून स्वतःला वाचवा.",
      searchPlaceholder: "सुरक्षा मार्गदर्शक शोधा...",
      alertTitle: "OTP, PIN, CVV कोणालाही सांगू नका!",
      alertMessage: "बँक कधीही फोनवर हे विचारत नाही. फसवणूक करणारे लोक फसवतात.",
      categories: ["सर्व", "UPI मूलभूत", "फसवणूक प्रतिबंध", "सुरक्षा"],
      guides: [
        { 
          icon: Smartphone, 
          title: "UPI पेमेंट सेट करणे", 
          desc: "बँक खाते जोडा आणि सुरक्षित UPI PIN तयार करा", 
          duration: "३ मिनिटे",
          level: "सोपे",
          color: "from-teal-500 to-cyan-600",
          videoUrl: "https://www.youtube.com/watch?v=X0-QiPD4kqs",
          category: "UPI मूलभूत"
        },
        { 
          icon: CreditCard, 
          title: "सुरक्षित UPI पेमेंट करणे", 
          desc: "PhonePe, Google Pay, BHIM वापरून पैसे पाठवा", 
          duration: "४ मिनिटे",
          level: "सोपे",
          color: "from-emerald-500 to-green-600",
          videoUrl: "https://www.youtube.com/watch?v=U_5swTHAJ4c",
          category: "UPI मूलभूत"
        },
        { 
          icon: Shield, 
          title: "फसवणूक कॉल आणि मेसेज ओळखा", 
          desc: "खोटे KYC, लॉटरी, नोकरी ऑफर - सगळं समजून घ्या", 
          duration: "५ मिनिटे",
          level: "अत्यंत महत्त्वाचे",
          color: "from-orange-500 to-red-600",
          videoUrl: "https://www.youtube.com/watch?v=DYQ8b-dANK0",
          category: "फसवणूक प्रतिबंध"
        },
        { 
          icon: Lock, 
          title: "मोबाईल बँकिंग सुरक्षित ठेवा", 
          desc: "अॅप लॉक, मजबूत PIN, बायोमेट्रिक, पब्लिक Wi-Fi टाळा", 
          duration: "६ मिनिटे",
          level: "गरजेचे",
          color: "from-purple-500 to-indigo-600",
          videoUrl: "https://www.youtube.com/watch?v=3sjvZQIz4Xo",
          category: "सुरक्षा"
        },
      ],
      featuredTitle: "पहा: UPI घोटाळे आणि सुरक्षित राहण्याचे उपाय",
      featuredUrl: "https://www.youtube.com/watch?v=3sjvZQIz4Xo"
    },
  };

  const t = content[language];

  const normalizedSearch = search.toLowerCase().trim();

  const filteredGuides = t.guides.filter((g) => {
    const matchesSearch = g.title.toLowerCase().includes(normalizedSearch) || 
                         g.desc.toLowerCase().includes(normalizedSearch);
    const matchesCategory = selectedCategory === "all" || g.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50">
        {/* HERO - GLASS EFFECT */}
        <div className="relative bg-gradient-to-br from-teal-600 via-cyan-600 to-emerald-600 text-white overflow-hidden">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-md"></div>
          <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
            <div className="flex justify-center mb-10">
              <div className="p-8 bg-white/25 backdrop-blur-xl rounded-3xl border-2 border-white/40 shadow-2xl">
                <Shield className="w-28 h-28" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 drop-shadow-2xl">{t.title}</h1>
            <p className="text-xl md:text-2xl font-bold max-w-4xl mx-auto drop-shadow-xl">{t.description}</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 pb-24">

          {/* CRITICAL ALERT - GLASS */}
          <div className="flex justify-center mb-12">
            <div className="w-full max-w-4xl">
              <div className="bg-gradient-to-r from-red-600 to-orange-700 rounded-3xl shadow-2xl overflow-hidden border-4 border-white/30 backdrop-blur-md">
                <div className="p-8 text-white">
                  <div className="flex items-center gap-6">
                    <AlertTriangle className="w-20 h-20 flex-shrink-0 drop-shadow-lg" />
                    <div>
                      <h3 className="text-4xl font-black mb-3 drop-shadow-xl">{t.alertTitle}</h3>
                      <p className="text-xl font-bold opacity-95 drop-shadow-lg">{t.alertMessage}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SEARCH - GLASS */}
          <div className="flex justify-center mb-12">
            <div className="w-full max-w-2xl">
              <div className="bg-white/85 backdrop-blur-2xl rounded-3xl shadow-2xl p-4 border-2 border-white/70">
                <SearchBar placeholder={t.searchPlaceholder} value={search} onChange={setSearch} />
              </div>
            </div>
          </div>

          {/* CATEGORY PILLS - GLASS */}
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-4 px-4 overflow-x-auto scrollbar-hide pb-4">
              {t.categories.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedCategory(i === 0 ? "all" : cat)}
                  className={`px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 shadow-xl border-2
                    ${(i === 0 && selectedCategory === "all") || cat === selectedCategory
                      ? "bg-white/95 backdrop-blur-xl text-teal-700 border-white/80"
                      : "bg-white/75 backdrop-blur-md text-gray-800 border-white/60 hover:bg-white/90"}
                  `}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* SAFETY GUIDES - GLASS CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredGuides.map((guide, i) => {
              const Icon = guide.icon;
              return (
                <div key={i} className="animate-fadeInUp opacity-0" style={{ animationDelay: `${i * 110}ms` }}>
                  <Card
                    onClick={() => window.open(guide.videoUrl, "_blank")}
                    className={`h-full bg-gradient-to-br ${guide.color} backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border-0 hover:-translate-y-5 cursor-pointer group relative`}
                  >
                    <div className="p-8 text-white">
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-white/30 backdrop-blur-xl flex items-center justify-center shadow-2xl border-2 border-white/50">
                          <Icon className="w-10 h-10 drop-shadow-lg" />
                        </div>
                        <div className="flex items-center gap-2 text-sm font-black bg-white/25 px-4 py-2 rounded-full backdrop-blur-xl shadow-lg">
                          <Clock className="w-5 h-5" />
                          {guide.duration}
                        </div>
                      </div>

                      <h3 className="text-2xl font-black mb-3 line-clamp-2 drop-shadow-2xl leading-tight">
                        {guide.title}
                      </h3>
                      <p className="text-white/95 text-base font-semibold leading-relaxed line-clamp-3 mb-6 drop-shadow-lg">
                        {guide.desc}
                      </p>

                      <span className="inline-flex items-center gap-2 text-sm font-black bg-white/30 px-5 py-3 rounded-full backdrop-blur-xl shadow-lg mb-8">
                        {guide.level}
                      </span>

                      <Button className="w-full bg-white/40 backdrop-blur-2xl border-2 border-white/60 hover:bg-white/55 text-white font-black text-lg rounded-2xl h-16 shadow-2xl hover:scale-105 transition-all">
                        <Play className="mr-3 w-7 h-7 fill-current" />
                        {language === "en" ? "Watch Now" : "आता पहा"}
                      </Button>
                    </div>
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />
                  </Card>
                </div>
              );
            })}
          </div>

          {/* NO RESULTS - GLASS */}
          {filteredGuides.length === 0 && (
            <div className="text-center py-32">
              <div className="bg-white/90 backdrop-blur-2xl rounded-3xl p-20 inline-block shadow-2xl border-2 border-white/70">
                <Shield className="w-24 h-24 text-gray-400 mx-auto mb-8" />
                <p className="text-5xl font-black text-gray-800 mb-4">
                  {language === "en" ? "No guides found" : "कोणतेही मार्गदर्शक सापडले नाही"}
                </p>
                <p className="text-2xl font-bold text-gray-700">
                  {language === "en" ? "Try different keywords" : "वेगळे शब्द वापरून पहा"}
                </p>
              </div>
            </div>
          )}

          {/* FEATURED VIDEO - GLASS CARD */}
          <div className="mt-20">
            <Card className="relative overflow-hidden bg-white/90 backdrop-blur-2xl border-2 border-white/70 shadow-2xl rounded-3xl">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-100/70 via-cyan-100/50 to-emerald-100/70"></div>
              <div className="relative p-10 md:p-14">
                <div className="flex items-center gap-6 mb-10 justify-center">
                  <div className="p-5 rounded-3xl bg-gradient-to-r from-teal-600 to-emerald-600 shadow-2xl backdrop-blur-xl border-2 border-white/50">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-4xl md:text-5xl font-black text-gray-900 drop-shadow-2xl">{t.featuredTitle}</h3>
                </div>
                <div className="aspect-video rounded-3xl overflow-hidden shadow-3xl border-8 border-white/60">
                  <iframe
                    src={t.featuredUrl.replace("watch?v=", "embed/")}
                    title="UPI Safety"
                    className="w-full h-full"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.7s ease-out forwards; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </>
  );
}