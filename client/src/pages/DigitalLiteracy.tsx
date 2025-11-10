import { useState } from 'react';
import {
  BookOpen,
  Smartphone,
  Monitor,
  Wifi,
  Lock,
  Mail,
  ShoppingCart,
  Video,
  FileText,
  Play,
  Clock,
  Shield,
} from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {useLanguage } from '@/contexts/LanguageContext';

export default function DigitalLiteracy() {
  const { language = 'en' } = useLanguage();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const content = {
   
    en: {
      title: 'Digital Literacy',
      description: 'Learn essential digital skills to navigate the online world safely and confidently. Free tutorials in English and Marathi.',
      searchPlaceholder: 'Search tutorials...',
      categories: ['All', 'Basics', 'Smartphone', 'Internet', 'Security', 'Communication', 'Shopping'],
      tutorials: [
        { icon: Smartphone, title: 'Getting Started with Smartphone', desc: 'Learn basics: calls, messages, apps', duration: '9 min', level: 'Beginner', color: 'from-emerald-400 to-teal-500', videoUrl: 'https://youtu.be/1JZG9x_VOwA?si=RPbu0ImtlUVobcTB', category: 'Smartphone' },
        { icon: Wifi, title: 'Connecting to Wi-Fi and Mobile Data', desc: 'Connect safely to internet anywhere', duration: '6 min', level: 'Beginner', color: 'from-blue-400 to-cyan-500', videoUrl: 'https://youtu.be/kxLcwIMYmr0?si=26UJskgld3NriN97', category: 'Internet' },
        { icon: Mail, title: 'Creating and Using Email', desc: 'Set up Gmail & send/receive emails', duration: '12 min', level: 'Beginner', color: 'from-orange-400 to-amber-500', videoUrl: 'https://youtu.be/CtRgwJaW2N4?si=bk0M99nnqzj6R1Lu', category: 'Communication' },
        { icon: Lock, title: 'Password Security Basics', desc: 'Create strong passwords & stay safe', duration: '3 min', level: 'Intermediate', color: 'from-red-400 to-rose-500', videoUrl: 'https://youtu.be/4Osmmur_3yU?si=qF_S1mJOvnsG7sLq', category: 'Security' },
        { icon: Video, title: 'Video Calling with WhatsApp', desc: 'Talk face-to-face with family', duration: '4 min', level: 'Beginner', color: 'from-green-400 to-emerald-500', videoUrl: 'https://youtu.be/GG9qTZCThtc?si=-xx2ks7LWCd062eP', category: 'Communication' },
        { icon: ShoppingCart, title: 'Safe Online Shopping', desc: 'Shop on Amazon/Flipkart without fear', duration: '3 min', level: 'Intermediate', color: 'from-purple-400 to-pink-500', videoUrl: 'https://youtu.be/KAbp_ajsCco?si=4KZbNcysKYKs2k_7', category: 'Shopping' },
        // UNIQUE COLOR: Teal to Cyan
        { icon: FileText, title: 'Downloading and Filling Forms', desc: 'Fill Aadhaar, PAN, pension forms online', duration: '2 min', level: 'Intermediate', color: 'from-teal-500 to-cyan-600', videoUrl: 'https://youtu.be/UYQaux4IWh8?si=t6OOIPWIxd6gJWbO', category: 'Basics' },
        // UNIQUE COLOR: Deep Blue to Indigo
        { icon: Monitor, title: 'Using Government Portals', desc: 'Access PMJAY, e-Shram, DigiLocker', duration: '3 min', level: 'Advanced', color: 'from-blue-600 to-indigo-700', videoUrl: 'https://youtu.be/D4B6VH6sJ4E?si=hTLjyV6lu0I_cJwz', category: 'Basics' },
        // Additional Internet tutorial
        { icon: Wifi, title: 'Understanding Internet Basics', desc: 'Learn how internet works and browse safely', duration: '8 min', level: 'Beginner', color: 'from-sky-400 to-blue-500', videoUrl: 'https://www.youtube.com/watch?v=kxLcwIMYmr0', category: 'Internet' },
        // Additional Communication tutorial
        { icon: Video, title: 'WhatsApp Messaging and Groups', desc: 'Send messages, create groups, share media', duration: '5 min', level: 'Beginner', color: 'from-lime-400 to-green-500', videoUrl: 'https://www.youtube.com/watch?v=GG9qTZCThtc', category: 'Communication' },
      ],
    },
    mr: {
      title: 'डिजिटल साक्षरता',
      description: 'ऑनलाइन जगात सुरक्षितपणे फिरण्यासाठी मूलभूत डिजिटल कौशल्ये शिका. मराठीत मोफत व्हिडिओ.',
      searchPlaceholder: 'ट्यूटोरियल शोधा...',
      categories: ['सर्व', 'मूलभूत', 'स्मार्टफोन', 'इंटरनेट', 'सुरक्षा', 'संवाद', 'खरेदी'],
      tutorials: [
        { icon: Smartphone, title: 'स्मार्टफोन सुरू करणे', desc: 'कॉल, मेसेज, अॅप्स - सोप्प्या मराठीत', duration: '14 मिनिटे', level: 'सोपे', color: 'from-emerald-400 to-teal-500', videoUrl: 'https://youtu.be/0spySgHG8A4?si=bAtlWPrRrRIKGgtN', category: 'स्मार्टफोन' },
        { icon: Wifi, title: 'वाय-फाय आणि डेटा कनेक्ट करणे', desc: 'कुठेही इंटरनेट कसे लावावे', duration: '7 मिनिटे', level: 'सोपे', color: 'from-blue-400 to-cyan-500', videoUrl: 'https://youtu.be/1xkH-skFzWc?si=UQMPninDLQZDUCYz', category: 'इंटरनेट' },
        { icon: Mail, title: 'ईमेल तयार करणे आणि वापरणे', desc: 'Gmail बनवा आणि मेल पाठवा', duration: '5 मिनिटे', level: 'सोपे', color: 'from-orange-400 to-amber-500', videoUrl: 'https://youtu.be/Ssd1WqqfHyw?si=HICmPpFy8SZV93WO', category: 'संवाद' },
        { icon: Lock, title: 'पासवर्ड सुरक्षा मूलभूत', desc: 'मजबूत पासवर्ड बनवा, फसवणूक टाळा', duration: '10 मिनिटे', level: 'मध्यम', color: 'from-red-400 to-rose-500', videoUrl: 'https://youtu.be/cZnEAOnFgEA?si=SUNTbKt45Hy4L-CU', category: 'सुरक्षा' },
        { icon: Video, title: 'व्हॉट्सअॅपवर व्हिडिओ कॉलिंग', desc: 'कुटुंबाशी व्हिडिओवर बोला', duration: '2 मिनिटे', level: 'सोपे', color: 'from-green-400 to-emerald-500', videoUrl: 'https://youtu.be/D3QNhPX2S5Y?si=mkOVdg-AQtcS1FwG', category: 'संवाद' },
        { icon: ShoppingCart, title: 'सुरक्षित ऑनलाइन खरेदी', desc: 'Amazon वर सुरक्षित खरेदी करा', duration: '3 मिनिटे', level: 'मध्यम', color: 'from-purple-400 to-pink-500', videoUrl: 'https://youtu.be/Oy_pdnDuhpw?si=jcI3-H_uZ9M0hBSm', category: 'खरेदी' },
        // UNIQUE COLOR: Teal to Cyan
        { icon: FileText, title: 'फॉर्म डाउनलोड आणि भरणे', desc: 'आधार, पॅन, पेन्शन फॉर्म भरा', duration: '10 मिनिटे', level: 'मध्यम', color: 'from-teal-500 to-cyan-600', videoUrl: 'https://youtu.be/yXwY7UeO0nY?si=ZSyELUi4Cu5rLJdg', category: 'मूलभूत' },
        // UNIQUE COLOR: Deep Blue to Indigo
        { icon: Monitor, title: 'सरकारी पोर्टल वापरणे', desc: 'आयुष्मान, ई-श्रम, डिजिलॉकर', duration: '8 मिनिटे', level: 'कठीण', color: 'from-blue-600 to-indigo-700', videoUrl: 'https://youtu.be/uP1CqDL0OaM?si=KZ4_GzO7LBiueN4w', category: 'मूलभूत' },
        // Additional Internet tutorial
        { icon: Wifi, title: 'इंटरनेट मूलभूत समजून घेणे', desc: 'इंटरनेट कसे काम करते आणि सुरक्षित ब्राउझ करा', duration: '8 मिनिटे', level: 'सोपे', color: 'from-sky-400 to-blue-500', videoUrl: 'https://www.youtube.com/watch?v=1xkH-skFzWc', category: 'इंटरनेट' },
        // Additional Communication tutorial
        { icon: Video, title: 'व्हॉट्सअॅप मेसेजिंग आणि ग्रुप', desc: 'मेसेज पाठवा, ग्रुप तयार करा, मीडिया शेअर करा', duration: '5 मिनिटे', level: 'सोपे', color: 'from-lime-400 to-green-500', videoUrl: 'https://www.youtube.com/watch?v=D3QNhPX2S5Y', category: 'संवाद' },
      ],
    },
  };

  const t = content[language];

  const filteredTutorials = t.tutorials.filter((tutorial) => {
    const matchesSearch = tutorial.title.toLowerCase().includes(search.toLowerCase()) || tutorial.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tutorial.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">

        {/* HERO */}
        <div className="relative bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 overflow-hidden">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-md"></div>
          <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
            <div className="flex justify-center mb-10">
              <div className="p-8 bg-white/25 backdrop-blur-xl rounded-3xl border-2 border-white/40 shadow-2xl">
                <BookOpen className="w-28 h-28 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-2xl tracking-tight">{t.title}</h1>
            <p className="text-xl md:text-2xl font-bold text-white max-w-4xl mx-auto drop-shadow-xl">{t.description}</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 pb-24">

          {/* SEARCH */}
          <div className="flex justify-center mb-12">
            <div className="w-full max-w-2xl">
              <div className="bg-white/85 backdrop-blur-2xl rounded-3xl shadow-2xl p-4 border-2 border-white/70">
                <SearchBar placeholder={t.searchPlaceholder} value={search} onChange={setSearch} />
              </div>
            </div>
          </div>

          {/* CATEGORY PILLS */}
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-4 px-4 overflow-x-auto scrollbar-hide pb-4">
              {t.categories.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedCategory(i === 0 ? 'all' : cat)}
                  className={`px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 shadow-xl border-2
                    ${(i === 0 && selectedCategory === 'all') || cat === selectedCategory
                      ? 'bg-white/95 backdrop-blur-xl text-purple-700 border-white/80'
                      : 'bg-white/75 backdrop-blur-md text-gray-800 border-white/60 hover:bg-white/90'}
                  `}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* CARDS - FIXED COLORS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredTutorials.map((tutorial, i) => {
              const Icon = tutorial.icon;
              return (
                <div key={i} className="animate-fadeInUp opacity-0" style={{ animationDelay: `${i * 110}ms` }}>
                  <Card
                    onClick={() => window.open(tutorial.videoUrl, '_blank')}
                    className={`h-full bg-gradient-to-br ${tutorial.color} backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border-0 hover:-translate-y-5 cursor-pointer group relative`}
                  >
                    <div className="p-8 text-white">
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-white/30 backdrop-blur-xl flex items-center justify-center shadow-2xl border-2 border-white/50">
                          <Icon className="w-10 h-10 drop-shadow-lg" />
                        </div>
                        <div className="flex items-center gap-2 text-sm font-black bg-white/25 px-4 py-2 rounded-full backdrop-blur-xl shadow-lg">
                          <Clock className="w-5 h-5" />
                          {tutorial.duration}
                        </div>
                      </div>

                      <h3 className="text-2xl font-black mb-3 line-clamp-2 drop-shadow-2xl leading-tight">
                        {tutorial.title}
                      </h3>
                      <p className="text-white/95 text-base font-semibold leading-relaxed line-clamp-2 mb-8 drop-shadow-lg">
                        {tutorial.desc}
                      </p>

                      <div className="mb-8">
                        <span className="inline-flex items-center gap-2 text-sm font-black bg-white/30 px-5 py-3 rounded-full backdrop-blur-xl shadow-lg">
                          {tutorial.level.includes('Beginner') || tutorial.level.includes('सोपे') ? <Shield className="w-5 h-5" /> : null}
                          {tutorial.level}
                        </span>
                      </div>

                      <Button className="w-full bg-white/40 backdrop-blur-2xl border-2 border-white/60 hover:bg-white/55 text-white font-black text-lg rounded-2xl h-16 shadow-2xl hover:scale-105 transition-all">
                        <Play className="mr-3 w-7 h-7 fill-current" />
                        {language === 'en' ? 'Watch Now' : 'आता पहा'}
                      </Button>
                    </div>

                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />
                  </Card>
                </div>
              );
            })}
          </div>

          {/* NO RESULTS */}
          {filteredTutorials.length === 0 && (
            <div className="text-center py-32">
              <div className="bg-white/90 backdrop-blur-2xl rounded-3xl p-20 inline-block shadow-2xl border-2 border-white/70">
                <p className="text-5xl font-black text-gray-800 mb-4">
                  {language === 'en' ? 'No tutorials found' : 'कोणतेही ट्यूटोरियल सापडले नाही'}
                </p>
                <p className="text-2xl font-bold text-gray-700">
                  {language === 'en' ? 'Try different keywords' : 'वेगळे शब्द वापरून पहा'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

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