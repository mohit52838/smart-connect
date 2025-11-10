import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Search, ExternalLink } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Schemes() {
  const { language = "en" } = useLanguage();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const content = {
    en: {
      title: "Government Schemes",
      description: "Discover government schemes you're eligible for. Search by category, department, or benefit type.",
      searchPlaceholder: "Search schemes by name, department, or benefit...",
      categories: ["All", "Finance", "Health", "Housing", "Agriculture", "Digital", "Pension", "Startup"],
      schemes: [
        { title: "Pradhan Mantri Jan Dhan Yojana", desc: "Financial inclusion for every citizen with zero balance account.", link: "https://pmjdy.gov.in", category: "Finance", color: "from-sky-500 to-blue-600" },
        { title: "PM Kisan Samman Nidhi", desc: "₹6000 annual income support to farmers.", link: "https://pmkisan.gov.in", category: "Agriculture", color: "from-green-500 to-emerald-600" },
        { title: "Digital India Programme", desc: "Transforming India into a digitally empowered society.", link: "https://digitalindia.gov.in", category: "Digital", color: "from-violet-500 to-purple-600" },
        { title: "Stand-Up India Scheme", desc: "Support for women and SC/ST entrepreneurs.", link: "https://www.standupmitra.in", category: "Startup", color: "from-pink-500 to-rose-600" },
        { title: "Atal Pension Yojana", desc: "Pension scheme for unorganized sector workers.", link: "https://www.npscra.nsdl.co.in", category: "Pension", color: "from-yellow-500 to-amber-600" },
        { title: "Pradhan Mantri Awas Yojana", desc: "Affordable housing for all urban and rural citizens.", link: "https://pmaymis.gov.in", category: "Housing", color: "from-orange-500 to-red-600" },
        { title: "Ayushman Bharat", desc: "Health insurance coverage for economically weaker families.", link: "https://www.pmjay.gov.in", category: "Health", color: "from-red-500 to-pink-600" },
        { title: "Startup India", desc: "Support and funding for Indian startups and entrepreneurs.", link: "https://www.startupindia.gov.in", category: "Startup", color: "from-teal-500 to-cyan-600" },
      ],
    },
    mr: {
      title: "सरकारी योजना",
      description: "तुम्ही पात्र असलेल्या सरकारी योजना शोधा. नाव, विभाग किंवा लाभानुसार शोधा.",
      searchPlaceholder: "नाव, विभाग किंवा लाभानुसार योजना शोधा...",
      categories: ["सर्व", "वित्त", "आरोग्य", "गृह", "कृषी", "डिजिटल", "पेन्शन", "स्टार्टअप"],
      schemes: [
        { title: "प्रधानमंत्री जन धन योजना", desc: "प्रत्येक नागरिकासाठी शून्य बॅलन्स बँक खाते.", link: "https://pmjdy.gov.in", category: "वित्त", color: "from-sky-500 to-blue-600" },
        { title: "पीएम किसान सन्मान निधी", desc: "शेतकऱ्यांना वार्षिक ₹6000 उत्पन्न सहाय्य.", link: "https://pmkisan.gov.in", category: "कृषी", color: "from-green-500 to-emerald-600" },
        { title: "डिजिटल इंडिया", desc: "भारताला डिजिटल समाजामध्ये रूपांतरित करणे.", link: "https://digitalindia.gov.in", category: "डिजिटल", color: "from-violet-500 to-purple-600" },
        { title: "स्टँड-अप इंडिया योजना", desc: "महिला आणि SC/ST उद्योजकांना सहाय्य.", link: "https://www.standupmitra.in", category: "स्टार्टअप", color: "from-pink-500 to-rose-600" },
        { title: "अटल पेन्शन योजना", desc: "अनौपचारिक क्षेत्रातील कामगारांसाठी पेन्शन योजना.", link: "https://www.npscra.nsdl.co.in", category: "पेन्शन", color: "from-yellow-500 to-amber-600" },
        { title: "प्रधानमंत्री आवास योजना", desc: "सर्व नागरिकांसाठी परवडणारे घर.", link: "https://pmaymis.gov.in", category: "गृह", color: "from-orange-500 to-red-600" },
        { title: "आयुष्मान भारत", desc: "आर्थिक दृष्ट्या दुर्बल कुटुंबांसाठी आरोग्य विमा.", link: "https://www.pmjay.gov.in", category: "आरोग्य", color: "from-red-500 to-pink-600" },
        { title: "स्टार्टअप इंडिया", desc: "भारतीय स्टार्टअप्स आणि उद्योजकांसाठी सहाय्य आणि निधी.", link: "https://www.startupindia.gov.in", category: "स्टार्टअप", color: "from-teal-500 to-cyan-600" },
      ],
    },
  };

  const t = content[language];

  const filtered = t.schemes.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" ||
      s.category === selectedCategory ||
      (selectedCategory === "सर्व" && language === "mr");
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-amber-50">
      {/* HERO - GLASS */}
      <div className="relative bg-gradient-to-br from-orange-600 via-pink-600 to-amber-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-md"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
          <div className="flex justify-center mb-10">
            <div className="p-8 bg-white/25 backdrop-blur-xl rounded-3xl border-2 border-white/40 shadow-2xl">
              <Search className="w-28 h-28" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 drop-shadow-2xl tracking-tight">{t.title}</h1>
          <p className="text-xl md:text-2xl font-bold max-w-4xl mx-auto drop-shadow-xl">{t.description}</p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 pb-24">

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
            {t.categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(index === 0 ? "all" : category)}
                className={`px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 shadow-xl border-2
                  ${(index === 0 && selectedCategory === "all") || category === selectedCategory
                    ? "bg-white/95 backdrop-blur-xl text-orange-700 border-white/80"
                    : "bg-white/75 backdrop-blur-md text-gray-800 border-white/60 hover:bg-white/90"}
                `}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* SCHEMES GRID - GLASS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filtered.map((scheme, index) => (
            <div
              key={index}
              className="animate-fadeInUp opacity-0"
              style={{ animationDelay: `${index * 110}ms` }}
            >
              <Card
                onClick={() => window.open(scheme.link, "_blank")}
                className={`h-full bg-gradient-to-br ${scheme.color} backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border-0 hover:-translate-y-5 cursor-pointer group relative`}
              >
                <div className="p-8 text-white">
                  <h3 className="text-2xl font-black mb-3 line-clamp-2 drop-shadow-2xl leading-tight">
                    {scheme.title}
                  </h3>
                  <p className="text-white/95 text-base font-semibold leading-relaxed line-clamp-3 drop-shadow-lg">
                    {scheme.desc}
                  </p>
                  <div className="mt-8">
                    <Button className="w-full bg-white/40 backdrop-blur-2xl border-2 border-white/60 hover:bg-white/55 text-white font-black text-lg rounded-2xl h-16 shadow-2xl hover:scale-105 transition-all">
                      {language === "en" ? "View Scheme" : "योजना पहा"}
                      <ExternalLink className="ml-3 w-7 h-7" />
                    </Button>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />
              </Card>
            </div>
          ))}
        </div>

        {/* NO RESULTS - GLASS */}
        {filtered.length === 0 && (
          <div className="text-center py-32">
            <div className="bg-white/90 backdrop-blur-2xl rounded-3xl p-20 inline-block shadow-2xl border-2 border-white/70">
              <Search className="w-24 h-24 text-gray-400 mx-auto mb-8" />
              <p className="text-5xl font-black text-gray-800 mb-4">
                {language === "en" ? "No schemes found" : "कोणतीही योजना सापडली नाही"}
              </p>
              <p className="text-2xl font-bold text-gray-700">
                {language === "en"
                  ? "Try changing your search or category."
                  : "शोध किंवा श्रेणी बदलून पहा."}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.7s ease-out forwards; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}