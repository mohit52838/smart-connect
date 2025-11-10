import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowRight, Sparkles, Briefcase, TrendingUp, Laptop, Palette, Megaphone, BookOpen, FileText } from "lucide-react";
import SearchBar from "@/components/SearchBar";

export default function JobsSkills() {
  const { language = "en" } = useLanguage();
  const [search, setSearch] = useState("");

  const content = {
    en: {
      title: "Jobs & Skills Development",
      description: "Find job opportunities, free skill development courses, and career guidance to build your future.",
      searchPlaceholder: "Search courses or jobs...",
      freeCoursesTitle: "Free Skill Development Courses",
      courses: [
        { title: "Web Development", desc: "Learn HTML, CSS, JavaScript, React and build modern websites.", link: "https://youtube.com/playlist?list=PLu0W_9lII9agwhy658ZPA0MTStKUJTWPi", icon: Laptop, color: "from-blue-500 to-cyan-600" },
        { title: "Graphic Design", desc: "Master Canva & design principles for social media & print.", link: "https://www.youtube.com/playlist?list=PLK1_9VA534IhRtQJYOtvN92Kb6T6vim7I", icon: Palette, color: "from-pink-500 to-rose-600" },
        { title: "Digital Marketing", desc: "Complete SEO, Google Ads, Facebook Ads & social media mastery.", link: "https://www.youtube.com/playlist?list=PLXwTOG3-tRwiJmAyVJ47SVvv-dUIy2S0I", icon: Megaphone, color: "from-orange-500 to-amber-600" },
        { title: "Spoken English", desc: "Daily English, interview skills & confidence building course.", link: "https://www.youtube.com/playlist?list=PLpuxPG4TUOR4aBqSJEE9EQHP3oyrItJly", icon: BookOpen, color: "from-emerald-500 to-teal-600" },
        { title: "Data Entry & MS Office", desc: "Excel, Word, PowerPoint + fast typing for office jobs.", link: "https://www.youtube.com/watch?v=LbYmXyPLB9s", icon: FileText, color: "from-indigo-600 to-purple-700" },
        { title: "Freelancing Basics", desc: "Start earning on Upwork/Fiverr from home in 30 days.", link: "https://www.youtube.com/playlist?list=PLjVLYmrlmjGd3WS1mOD_KrSWE_dnxl7kW", icon: Briefcase, color: "from-violet-600 to-fuchsia-700" },
      ],
      jobPortalsTitle: "Popular Job Portals",
      jobPortals: [
        { name: "Naukri.com", url: "https://www.naukri.com" },
        { name: "Indeed India", url: "https://www.indeed.co.in" },
        { name: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs" },
        { name: "Government Jobs", url: "https://mahasarkar.co.in/government-jobs/" },
      ],
      tipsTitle: "Quick Tips for Job Seekers",
      tips: [
        "Create a professional resume highlighting your skills.",
        "Build a LinkedIn profile to connect with recruiters.",
        "Learn one in-demand skill via free courses.",
        "Practice interview questions in English & Marathi.",
        "Always verify job posts to avoid scams.",
        "Keep updating your skills regularly.",
      ],
    },
    mr: {
      title: "नोकऱ्या आणि कौशल्य विकास",
      description: "नोकरीच्या संधी, मोफत अभ्यासक्रम आणि करिअर मार्गदर्शन शोधा.",
      searchPlaceholder: "अभ्यासक्रम किंवा नोकऱ्या शोधा...",
      freeCoursesTitle: "मोफत कौशल्य विकास अभ्यासक्रम",
      courses: [
        { title: "वेब विकास", desc: "HTML, CSS, JavaScript, React शिका आणि वेबसाइट बनवा.", link: "https://www.youtube.com/playlist?list=PL6xcCVpofqOiUHEzSUBHPFPY8O1KvImQI", icon: Laptop, color: "from-blue-500 to-cyan-600" },
        { title: "ग्राफिक डिझाईन", desc: "Canva आणि सोशल मीडिया डिझाईन तत्त्वे शिका.", link: "https://www.youtube.com/playlist?list=PLfbm36IUN8jjYw3ELPzrb_esYEe-Ilafy", icon: Palette, color: "from-pink-500 to-rose-600" },
        { title: "डिजिटल मार्केटिंग", desc: "SEO, Google Ads, Facebook Ads पूर्ण कोर्स.", link: "https://www.youtube.com/playlist?list=PLSRxJeJCM7HlB_40QGEDTCFny_rla_wQ0", icon: Megaphone, color: "from-orange-500 to-amber-600" },
        { title: "स्पोकन इंग्रजी", desc: "दररोजची इंग्रजी आणि मुलाखतीसाठी आत्मविश्वास.", link: "https://www.youtube.com/playlist?list=PLV_mHjnTO7jLIxXg4y_o_CqP5AnGXUYGt", icon: BookOpen, color: "from-emerald-500 to-teal-600" },
        { title: "डेटा एन्ट्री आणि एमएस ऑफिस", desc: "Excel, Word, PowerPoint + जलद टायपिंग.", link: "https://www.youtube.com/playlist?list=PL_Nbl4c3eWtPK8NqFczrAGwTW7bQgHSNS", icon: FileText, color: "from-indigo-600 to-purple-700" },
        { title: "फ्रीलान्सिंग बेसिक्स", desc: "Upwork/Fiverr वर ३० दिवसांत कमाई सुरू करा.", link: "https://www.youtube.com/watch?v=uwDVk-pVn5E", icon: Briefcase, color: "from-violet-600 to-fuchsia-700" },
      ],
      jobPortalsTitle: "लोकप्रिय जॉब पोर्टल्स",
      jobPortals: [
        { name: "Naukri.com", url: "https://www.naukri.com" },
        { name: "Indeed India", url: "https://www.indeed.co.in" },
        { name: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs" },
        { name: "Government Jobs", url: "https://mahasarkar.co.in/government-jobs/" },
      ],
      tipsTitle: "नोकरी शोधणाऱ्यांसाठी टिप्स",
      tips: [
        "व्यावसायिक रिझ्युमे तयार करा.",
        "LinkedIn वर प्रोफाइल बनवा.",
        "एक मागणीतील कौशल्य मोफत शिका.",
        "मुलाखत प्रश्नांचा सराव करा.",
        "नोकरी घोटाळे टाळा.",
        "कौशल्ये सतत अपडेट ठेवा.",
      ],
    },
  };

  const t = content[language];

  const filteredCourses = t.courses.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50">
        
        {/* HERO - PREMIUM GLASS */}
        <div className="relative bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-600 text-white overflow-hidden">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-md"></div>
          <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
            <div className="flex justify-center mb-10">
              <div className="p-8 bg-white/25 backdrop-blur-xl rounded-3xl border-2 border-white/40 shadow-2xl">
                <Briefcase className="w-28 h-28" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 drop-shadow-2xl tracking-tight">{t.title}</h1>
            <p className="text-xl md:text-2xl font-bold max-w-4xl mx-auto drop-shadow-xl">{t.description}</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 pb-24">

          {/* SEARCH - GLASS */}
          <div className="flex justify-center mb-12">
            <div className="w-full max-w-2xl">
              <div className="bg-white/85 backdrop-blur-2xl rounded-3xl shadow-2xl p-4 border-2 border-white/70">
                <SearchBar placeholder={t.searchPlaceholder} value={search} onChange={setSearch} />
              </div>
            </div>
          </div>

          {/* FREE COURSES - UNIQUE COLORS */}
          <section className="mb-16">
            <div className="flex items-center justify-center gap-4 mb-12">
              <Sparkles className="w-12 h-12 text-violet-600" />
              <h2 className="text-5xl font-black text-gray-800">{t.freeCoursesTitle}</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course, i) => {
                const Icon = course.icon;
                return (
                  <div key={i} className="animate-fadeInUp opacity-0" style={{ animationDelay: `${i * 110}ms` }}>
                    <Card
                      onClick={() => window.open(course.link, "_blank")}
                      className={`h-full bg-gradient-to-br ${course.color} backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border-0 hover:-translate-y-5 cursor-pointer group relative`}
                    >
                      <div className="p-8 text-white">
                        <div className="w-16 h-16 rounded-2xl bg-white/30 backdrop-blur-xl flex items-center justify-center mb-6 shadow-2xl border-2 border-white/50">
                          <Icon className="w-10 h-10 drop-shadow-lg" />
                        </div>
                        <h3 className="text-2xl font-black mb-3 line-clamp-2 drop-shadow-2xl leading-tight">{course.title}</h3>
                        <p className="text-white/95 text-base font-semibold leading-relaxed line-clamp-3 drop-shadow-lg">{course.desc}</p>
                        <div className="mt-10">
                          <Button className="w-full bg-white/40 backdrop-blur-2xl border-2 border-white/60 hover:bg-white/55 text-white font-black text-lg rounded-2xl h-16 shadow-2xl hover:scale-105 transition-all">
                            {language === "en" ? "Start Free" : "मोफत सुरू करा"}
                            <ArrowRight className="ml-3 w-7 h-7 group-hover:translate-x-2 transition-transform" />
                          </Button>
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />
                    </Card>
                  </div>
                );
              })}
            </div>

            {filteredCourses.length === 0 && (
              <div className="text-center py-32">
                <div className="bg-white/90 backdrop-blur-2xl rounded-3xl p-20 inline-block shadow-2xl border-2 border-white/70">
                  <p className="text-5xl font-black text-gray-800 mb-4">
                    {language === "en" ? "No courses found" : "कोणताही कोर्स सापडला नाही"}
                  </p>
                  <p className="text-2xl font-bold text-gray-700">
                    {language === "en" ? "Try different keywords" : "वेगळे शब्द वापरून पहा"}
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* JOB PORTALS - UNIFIED LAVENDER, 2x2 GRID, TALL CARDS */}
          <section className="mb-16">
            <h2 className="text-5xl font-black text-center mb-12 text-gray-800">{t.jobPortalsTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 max-w-4xl mx-auto">
              {t.jobPortals.map((p, i) => (
                <div key={i} className="animate-fadeInUp opacity-0" style={{ animationDelay: `${i * 120}ms` }}>
                  <Card
                    onClick={() => window.open(p.url, "_blank")}
                    className="h-80 bg-gradient-to-br from-purple-500 via-violet-500 to-indigo-600 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border-0 hover:-translate-y-5 cursor-pointer group relative"
                  >
                    <div className="p-10 text-white h-full flex flex-col justify-between">
                      <div>
                        <h3 className="text-4xl font-black mb-4 drop-shadow-2xl">{p.name}</h3>
                        <p className="text-white/90 text-xl font-bold">
                          {p.url.replace("https://", "").replace("www.", "").split("/")[0]}
                        </p>
                      </div>
                      <Button className="w-full bg-white/40 backdrop-blur-2xl border-2 border-white/60 hover:bg-white/55 text-white font-black text-xl rounded-2xl h-16 shadow-2xl hover:scale-105 transition-all">
                        {language === "en" ? "Visit Now" : "आता भेट द्या"} <ExternalLink className="ml-3 w-7 h-7" />
                      </Button>
                    </div>
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />
                  </Card>
                </div>
              ))}
            </div>
          </section>

          {/* TIPS - PREMIUM GLASS */}
          <Card className="relative overflow-hidden bg-white/90 backdrop-blur-2xl border-2 border-white/70 shadow-2xl rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-100/80 via-violet-100/60 to-indigo-100/80"></div>
            <div className="relative p-10 md:p-14">
              <div className="flex items-center gap-6 mb-12 justify-center">
                <div className="p-5 rounded-3xl bg-gradient-to-r from-purple-600 to-violet-600 shadow-2xl backdrop-blur-xl border-2 border-white/50">
                  <TrendingUp className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-5xl font-black text-gray-900 drop-shadow-2xl">{t.tipsTitle}</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto text-lg">
                {t.tips.map((tip, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-violet-600 flex items-center justify-center text-white font-black text-2xl shadow-2xl backdrop-blur-xl border-2 border-white/50">
                      {i + 1}
                    </div>
                    <p className="text-gray-800 leading-relaxed pt-4 font-bold text-xl">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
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