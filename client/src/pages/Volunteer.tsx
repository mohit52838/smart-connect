import { useState } from "react";
import { Users, Heart, Send, CheckCircle2, Sparkles, ArrowDown, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Volunteer() {
  const { language = "en" } = useLanguage();
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", city: "", message: ""
  });
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const t = language === "en" ? {
    title: "Become a Digital Volunteer",
    desc: "Help Maharashtra Go Digital – One Senior at a Time",
    formTitle: "Join 200+ Volunteers Today",
    success: "Thank you! We’ll call you in 2 days",
    sending: "Sending your application...",
    name: "Full Name", email: "Email", phone: "WhatsApp Number", city: "Your City/Taluka",
    placeholderCity: "e.g. Pimpri-Chinchwad, Pune",
    messageLabel: "How can you help?",
    messagePlaceholder: "e.g. Teach UPI to seniors, conduct weekend workshops, help with smartphones...",
    button: "Join as Volunteer Now",
    whyTitle: "Why Become a Volunteer?",
    whyPoints: [
      "Teach digital skills in your locality",
      "Help seniors use UPI, WhatsApp, online banking",
      "Get Official Government Volunteer Certificate",
      "Flexible timing – only weekends",
      "Join Maharashtra’s largest digital literacy movement",
      "Free training + kit provided"
    ],
    stats: "200+ Active Volunteers Across Maharashtra"
  } : {
    title: "डिजिटल स्वयंसेवक व्हा",
    desc: "महाराष्ट्राला डिजिटल बनवा – एक आजी-आजोबा मागून एक",
    formTitle: "आजच २००+ स्वयंसेवकांना सामील व्हा",
    success: "धन्यवाद! २ दिवसांत फोन करू",
    sending: "अर्ज पाठवत आहे...",
    name: "पूर्ण नाव", email: "ईमेल", phone: "व्हॉट्सअ‍ॅप नंबर", city: "तुमचे शहर / तालुका",
    placeholderCity: "उदा. पिंपरी-चिंचवड, पुणे",
    messageLabel: "तुम्ही कशी मदत करू शकता?",
    messagePlaceholder: "उदा. ज्येष्ठांना UPI शिकवणे, वीकेंड वर्कशॉप, स्मार्टफोन मदत...",
    button: "आता स्वयंसेवक व्हा",
    whyTitle: "स्वयंसेवक का व्हावे?",
    whyPoints: [
      "तुमच्या भागात डिजिटल शिकवा",
      "आजी-आजोबांना UPI, व्हॉट्सअ‍ॅप, बँकिंग शिकवा",
      "शासकीय स्वयंसेवक प्रमाणपत्र मिळवा",
      "फक्त शनिवार-रविवार – लवचिक वेळ",
      "महाराष्ट्राच्या सर्वात मोठ्या डिजिटल मोहिमेचा भाग व्हा",
      "मोफत ट्रेनिंग + किट मिळेल"
    ],
    stats: "महाराष्ट्रात २००+ सक्रिय स्वयंसेवक"
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(t.sending);

    try {
      const res = await fetch("https://formspree.io/f/movyajkg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          city: formData.city,
          message: formData.message,
          _subject: language === "en" ? "New Volunteer Application" : "नवीन स्वयंसेवक अर्ज",
        }),
      });

      if (res.ok) {
        setStatus(t.success);
        setFormData({ name: "", email: "", phone: "", city: "", message: "" });
        setTimeout(() => setStatus(""), 5000);
      } else throw new Error();
    } catch {
      setStatus(language === "en" ? "Failed. Try again." : "अयशस्वी. पुन्हा प्रयत्न करा.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50">

        {/* Hero */}
        <div className="relative bg-gradient-to-br from-teal-600 via-cyan-600 to-emerald-600 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-60"></div>
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1920&h=1080&fit=crop"
              alt="Volunteers teaching seniors"
              className="w-full h-full object-cover opacity-40"
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 py-32 text-center">
            <div className="flex justify-center mb-8">
              <div className="p-6 bg-white bg-opacity-20 backdrop-blur-md rounded-3xl border border-white border-opacity-30 shadow-2xl">
                <Users className="w-20 h-20" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-2xl">{t.title}</h1>
            <p className="text-2xl md:text-3xl max-w-4xl mx-auto opacity-95 mb-10">{t.desc}</p>

            <Button
              size="lg"
              onClick={() => document.getElementById("volunteer-form")?.scrollIntoView({ behavior: "smooth" })}
              className="h-16 px-12 text-xl font-bold bg-white text-teal-700 hover:bg-teal-50 shadow-2xl hover:scale-110 transition-all rounded-2xl flex items-center gap-3 mx-auto"
            >
              {language === "en" ? "Join Now" : "आता सामील व्हा"} <ArrowDown className="w-6 h-6 animate-bounce" />
            </Button>
          </div>
        </div>

        {/* Form Section */}
        <div id="volunteer-form" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 pb-20">

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Main Form Card */}
            <Card className="lg:col-span-2 bg-gradient-to-br from-white to-teal-50/50 backdrop-blur-xl border-2 border-teal-200 shadow-2xl rounded-3xl overflow-hidden hover:shadow-3xl transition-all">
              <div className="h-3 bg-gradient-to-r from-teal-500 to-cyan-600"></div>
              <div className="p-10 md:p-14">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-600 to-cyan-600 shadow-xl">
                    <Heart className="w-12 h-12 text-white" />
                  </div>
                  <h2 className="text-4xl font-bold text-teal-900">{t.formTitle}</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-lg font-bold text-teal-800 flex items-center gap-2">
                        <Users className="w-5 h-5" /> {t.name}
                      </Label>
                      <Input
                        placeholder="Rahul Patil"
                        className="h-16 text-lg rounded-2xl border-2 focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-3">
                      <Label className="text-lg font-bold text-teal-800 flex items-center gap-2">
                        <Mail className="w-5 h-5" /> {t.email}
                      </Label>
                      <Input
                        type="email"
                        placeholder="rahul@example.com"
                        className="h-16 text-lg rounded-2xl border-2 focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-3">
                      <Label className="text-lg font-bold text-teal-800 flex items-center gap-2">
                        <Phone className="w-5 h-5" /> {t.phone}
                      </Label>
                      <Input
                        placeholder="9876543210"
                        className="h-16 text-lg rounded-2xl border-2 focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-3">
                      <Label className="text-lg font-bold text-teal-800 flex items-center gap-2">
                        <MapPin className="w-5 h-5" /> {t.city}
                      </Label>
                      <Input
                        placeholder={t.placeholderCity}
                        className="h-16 text-lg rounded-2xl border-2 focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-lg font-bold text-teal-800">{t.messageLabel}</Label>
                    <Textarea
                      placeholder={t.messagePlaceholder}
                      className="min-h-[12rem] text-lg rounded-2xl border-2 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 resize-none"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-16 text-xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 disabled:opacity-70 shadow-2xl hover:shadow-3xl hover:scale-105 transition-all rounded-2xl flex items-center justify-center gap-3"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                        {t.sending}
                      </>
                    ) : (
                      <>
                        <Send className="w-7 h-7" />
                        {t.button}
                      </>
                    )}
                  </Button>

                  {status && (
                    <div className={`p-6 rounded-2xl text-center text-lg font-bold border-4 ${
                      status.includes("धन्यवाद") || status.includes("Thank")
                        ? "bg-teal-50 border-teal-300 text-teal-700"
                        : "bg-red-50 border-red-300 text-red-700"
                    }`}>
                      <CheckCircle2 className="w-10 h-10 mx-auto mb-2" />
                      {status}
                    </div>
                  )}
                </form>
              </div>
            </Card>

            {/* Why Volunteer Card */}
            <Card className="bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-2xl rounded-3xl p-10 hover:shadow-3xl hover:-translate-y-2 transition-all">
              <div className="flex items-center gap-4 mb-8">
                <Sparkles className="w-14 h-14 text-yellow-300" />
                <h3 className="text-3xl font-bold">{t.whyTitle}</h3>
              </div>

              <ul className="space-y-5">
                {t.whyPoints.map((point, i) => (
                  <li key={i} className="flex gap-4 text-lg">
                    <CheckCircle2 className="w-8 h-8 flex-shrink-0 mt-1" />
                    <span className="font-medium leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 p-6 bg-white/20 backdrop-blur-md rounded-2xl border-2 border-white/30 text-center">
                <p className="text-2xl font-bold">{t.stats}</p>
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
        .animate-fadeInUp { animation: fadeInUp 0.6s ease-out forwards; }
      `}</style>
    </>
  );
}