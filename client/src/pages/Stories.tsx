import { useState } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { Star, Users, Award, TrendingUp, MapPin } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import { Card } from "@/components/ui/card";

type Story = {
  id: number;
  title: string;
  desc: string;
  image: string;
  district: string;
  districtMr: string;
};

export default function Stories() {
  const { language = "en" } = useLanguage();
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("all");

  const rawStories = [
    {
      id: 1,
      title_en: "From Cash to UPI: Ramesh’s Digital Leap in Pune",
      title_mr: "रोख ते UPI: पुण्यात रमेशचा डिजिटल झेप",
      desc_en: "Ramesh, a kirana shop owner, adopted UPI during lockdown and increased monthly income by 25%. Now serves 200+ digital customers daily.",
      desc_mr: "किराणा दुकानदार रमेशने लॉकडाउनमध्ये UPI स्वीकारले आणि महिन्याचे उत्पन्न २५% ने वाढवले. आता दररोज २००+ डिजिटल ग्राहक!",
      image: "https://media.istockphoto.com/id/1208620539/photo/happy-man-holding-digital-tablet-at-supermarket.jpg?s=1024x1024&w=is&k=20&c=lUHv5FH0SGPBDyPBxB2kN18F29doDEnfgOaSQ4MYnVU=",
      district: "Pune",
      districtMr: "पुणे"
    },
    {
      id: 2,
      title_en: "Sita Tai Masters Online Banking at 58 in Nashik",
      title_mr: "५८ वर्षीय सीता ताईंनी नाशिकमध्ये ऑनलाइन बँकिंग शिकले",
      desc_en: "With SmartConnect help, Sita now pays electricity bills, sends money to children in Mumbai — all from home!",
      desc_mr: "SmartConnect च्या मदतीने सीता ताई आता घरी बसून विज बिल भरतात, मुंबईत मुलांना पैसे पाठवतात!",
      image: "https://media.istockphoto.com/id/1366965580/photo/indian-young-women-stock-photo.jpg?s=1024x1024&w=is&k=20&c=pu_Sg1yi3C4_pZPY_PLLdkRHCTJZeiUKph6c54zdv78=",
      district: "Nashik",
      districtMr: "नाशिक"
    },
    {
      id: 3,
      title_en: "Kolhapur Students Build App for Local Farmers",
      title_mr: "कोल्हापूरच्या विद्यार्थ्यांनी शेतकऱ्यांसाठी अ‍ॅप बनवले",
      desc_en: "Engineering students created 'Krishi Bazaar' app — farmers now sell directly to customers, earn 30% more.",
      desc_mr: "अभियांत्रिकी विद्यार्थ्यांनी 'कृषी बाजार' अ‍ॅप बनवले — शेतकरी आता थेट ग्राहकांना विकतात, ३०% जास्त कमाई!",
      image: "https://plus.unsplash.com/premium_photo-1682092805057-14abef3fdff7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470",
      district: "Kolhapur",
      districtMr: "कोल्हापूर"
    },
    {
      id: 4,
      title_en: "Nagpur Tailor Gets Orders from Dubai via Instagram",
      title_mr: "नागपूरच्या शिंप्याला दुबईतून इंस्टावर ऑर्डर",
      desc_en: "Rafiq Bhai started posting designs online — now stitches for NRIs in UAE, USA. Business grew 40%!",
      desc_mr: "रफिक भाईंनी डिझाईन ऑनलाइन टाकायला सुरुवात केली — आता दुबई, अमेरिकेतील NRI साठी शिवतात. व्यवसाय ४०% वाढला!",
      image: "https://images.unsplash.com/photo-1739797725062-87f41f9e3d46?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
      district: "Nagpur",
      districtMr: "नागपूर"
    },
    {
      id: 5,
      title_en: "Satara Women’s Group Runs Business on WhatsApp",
      title_mr: "सातार्‍यातील महिला गट व्हॉट्सअ‍ॅपवर व्यवसाय चालवतो",
      desc_en: "30 women now sell papads, spices, sarees via WhatsApp Business. Monthly income: ₹45,000+",
      desc_mr: "३० महिला आता पापड, मसाले, साड्या WhatsApp वर विकतात. महिन्याला ₹४५,०००+ कमाई!",
      image: "https://images.unsplash.com/photo-1708417134243-6d71770d82ef?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
      district: "Satara",
      districtMr: "सातारा"
    },
    {
      id: 6,
      title_en: "Ahmednagar Farmers Check Crop Prices on Mobile",
      title_mr: "अहमदनगरचे शेतकरी मोबाईलवर भाव पाहतात",
      desc_en: "Using 'e-NAM' app, farmers check live mandi prices across India before selling — no more cheating!",
      desc_mr: "e-NAM अ‍ॅपवर शेतकरी आता संपूर्ण भारतातील बाजारभाव पाहतात — फसवणूक थांबली!",
      image: "https://media.istockphoto.com/id/1330214199/photo/indian-farmer-busy-using-mobile-phone-while-sitting-in-between-the-crop-seedlings-inside.jpg?s=1024x1024&w=is&k=20&c=sbu7gNdc732IWhOZRx3w5XGt1XKYVGE8vBoXbi-ye4o=",
      district: "Ahmednagar",
      districtMr: "अहमदनगर"
    },
  ];

  const stories: Story[] = rawStories.map(s => ({
    id: s.id,
    title: language === "en" ? s.title_en : s.title_mr,
    desc: language === "en" ? s.desc_en : s.desc_mr,
    image: s.image,
    district: language === "en" ? s.district : s.districtMr,
    districtMr: s.districtMr
  }));

  const districts = ["All", "Pune", "Nashik", "Kolhapur", "Nagpur", "Satara", "Ahmednagar"];
  const districtsMr = ["सर्व", "पुणे", "नाशिक", "कोल्हापूर", "नागपूर", "सातारा", "अहमदनगर"];

  const filteredStories = stories.filter(story => {
    const matchesSearch = story.title.toLowerCase().includes(search.toLowerCase()) ||
                         story.desc.toLowerCase().includes(search.toLowerCase());
    const matchesDistrict = selectedDistrict === "all" || 
                           story.district === selectedDistrict ||
                           story.districtMr === selectedDistrict;
    return matchesSearch && matchesDistrict;
  });

  const t = language === "en" ? {
    title: "Maharashtra Digital Success Stories",
    description: "Real people, real change — see how Maharashtra is going digital, one story at a time.",
    searchPlaceholder: "Search inspiring stories...",
    statsTitle: "Our Digital Impact in Maharashtra",
    stats: { citizens: "250+", stories: "50+", districts: "12+", satisfaction: "99%" },
    ctaTitle: "Your Story Could Be Next!",
    ctaDesc: "Share how digital tools changed your life. Inspire thousands in your community.",
    ctaBtn: "Share Your Story",
    noStories: "No stories found. Try another district or keyword."
  } : {
    title: "महाराष्ट्रातील डिजिटल यशोगाथा",
    description: "खरे लोक, खरा बदल — पहा महाराष्ट्र कसा डिजिटल होत आहे, एक कथा मागून एक!",
    searchPlaceholder: "प्रेरणादायक कथा शोधा...",
    statsTitle: "महाराष्ट्रातील आमचा डिजिटल प्रभाव",
    stats: { citizens: "२५०+", stories: "५०+", districts: "१२+", satisfaction: "९९%" },
    ctaTitle: "पुढची गोष्ट तुमची असू शकते!",
    ctaDesc: "डिजिटल साधनांनी तुमचे जीवन कसे बदलले ते सांगा. हजारो लोकांना प्रेरणा द्या.",
    ctaBtn: "तुमची गोष्ट शेअर करा",
    noStories: "कोणतीही कथा सापडली नाही. दुसरा जिल्हा किंवा शब्द वापरून पहा."
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-100">
        {/* HERO - SOFT OCHRE GLASS */}
        <div className="relative bg-gradient-to-br from-amber-600 via-yellow-600 to-amber-700 text-white overflow-hidden">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-md"></div>
          <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
            <div className="flex justify-center mb-10">
              <div className="p-8 bg-white/25 backdrop-blur-xl rounded-3xl border-2 border-white/40 shadow-2xl">
                <Star className="w-28 h-28" />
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

          {/* DISTRICT PILLS - GLASS */}
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-4 px-4 overflow-x-auto scrollbar-hide pb-4">
              {(language === "en" ? districts : districtsMr).map((d, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedDistrict(i === 0 ? "all" : d)}
                  className={`px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 shadow-xl border-2
                    ${(i === 0 && selectedDistrict === "all") || d === selectedDistrict
                      ? "bg-white/95 backdrop-blur-xl text-amber-700 border-white/80"
                      : "bg-white/75 backdrop-blur-md text-gray-800 border-white/60 hover:bg-white/90"}
                  `}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* STATS - GLASS CARDS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <StatsCard icon={Users} value={t.stats.citizens} label="Lives Transformed" />
            <StatsCard icon={Star} value={t.stats.stories} label="Success Stories" />
            <StatsCard icon={Award} value={t.stats.districts} label="Districts Reached" />
            <StatsCard icon={TrendingUp} value={t.stats.satisfaction} label="Happy Users" />
          </div>

          {/* STORIES GRID - OCHRE GLASS CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {filteredStories.map((story, i) => (
              <div key={story.id} className="animate-fadeInUp opacity-0" style={{ animationDelay: `${i * 110}ms` }}>
                <Card className="h-full bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-600 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border-0 hover:-translate-y-5 cursor-pointer group relative">
                  <div className="aspect-video overflow-hidden">
                    <img src={story.image} alt={story.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-8 text-white">
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="w-5 h-5" />
                      <span className="text-sm font-bold bg-white/30 px-3 py-1 rounded-full backdrop-blur-xl border border-white/40">
                        {story.district}
                      </span>
                    </div>
                    <h3 className="text-2xl font-black mb-3 line-clamp-2 drop-shadow-2xl leading-tight">
                      {story.title}
                    </h3>
                    <p className="text-white/95 text-base font-semibold leading-relaxed line-clamp-3 drop-shadow-lg">
                      {story.desc}
                    </p>
                    {/* "Read Full Story" BUTTON REMOVED */}
                  </div>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />
                </Card>
              </div>
            ))}
          </div>

          {/* NO RESULTS - GLASS */}
          {filteredStories.length === 0 && (
            <div className="text-center py-32">
              <div className="bg-white/90 backdrop-blur-2xl rounded-3xl p-20 inline-block shadow-2xl border-2 border-white/70">
                <Star className="w-24 h-24 text-amber-400 mx-auto mb-8" />
                <p className="text-5xl font-black text-gray-800 mb-4">{t.noStories}</p>
              </div>
            </div>
          )}

          {/* CTA - OCHRE GLASS */}
          <div className="relative overflow-hidden bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 rounded-3xl shadow-2xl p-16 text-center">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-md"></div>
            <div className="relative z-10">
              <h2 className="text-5xl font-black text-white mb-6 drop-shadow-2xl">{t.ctaTitle}</h2>
              <p className="text-xl text-yellow-50 mb-10 max-w-3xl mx-auto font-medium">{t.ctaDesc}</p>
              <button
                onClick={() => setLocation("/contact")}
                className="bg-white/95 backdrop-blur-xl text-amber-700 hover:bg-white font-black text-xl px-14 py-8 rounded-2xl shadow-2xl hover:scale-110 transition-all border-2 border-white/50 inline-block"
              >
                {t.ctaBtn}
              </button>
            </div>
          </div>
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

function StatsCard({ icon: Icon, value, label }: { icon: any; value: string; label: string }) {
  return (
    <div className="bg-white/90 backdrop-blur-2xl rounded-3xl p-8 text-center shadow-2xl border-2 border-white/70">
      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center shadow-2xl border-2 border-white/50">
        <Icon className="w-10 h-10 text-white drop-shadow-lg" />
      </div>
      <div className="text-5xl font-black text-amber-700 mb-2">{value}</div>
      <div className="text-lg text-gray-700 font-bold">{label}</div>
    </div>
  );
}