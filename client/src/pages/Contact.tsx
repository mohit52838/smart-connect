import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, Send, Phone, MessageSquare } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function Contact() {
  const { language = "en" } = useLanguage();
  const [formData, setFormData] = useState({
    name: "", email: "", message: "",
  });
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const t = {
    en: {
      title: "Contact Us",
      description: "We reply as early as possible. Let's connect!",
      sendMessage: "Send us a message",
      name: "Full Name", email: "Email", message: "Your Message",
      placeholderName: "Your Name", placeholderEmail: "you@example.com",
      placeholderMessage: "How can we help you today?",
      submit: "Send Message", sending: "Sending...", success: "Message sent! We'll contact you soon.", error: "Failed to send. Please try again.",
    },
    mr: {
      title: "आमच्याशी संपर्क",
      description: "२४ तासांत उत्तर मिळेल. चला जोडूया!",
      sendMessage: "आम्हाला संदेश पाठवा",
      name: "पूर्ण नाव", email: "ईमेल", message: "तुमचा संदेश",
      placeholderName: "तुमचे नाव", placeholderEmail: "you@example.com",
      placeholderMessage: "आम्ही कशी मदत करू शकतो?",
      submit: "संदेश पाठवा", sending: "पाठवत आहे...", success: "संदेश पाठवला! लवकरच संपर्क करू.", error: "पाठवता आले नाही. पुन्हा प्रयत्न करा.",
    },
  }[language];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(t.sending);

    try {
      const response = await fetch("https://formspree.io/f/xeovjerb", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus(t.success);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus(t.error);
      }
    } catch (error) {
      setStatus(t.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50">
      {/* HERO - DEEP GLASS */}
      <div className="relative bg-gradient-to-br from-teal-600 via-cyan-600 to-emerald-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-md"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-32 text-center">
          <div className="flex justify-center mb-10">
            <div className="p-8 bg-white/25 backdrop-blur-xl rounded-3xl border-2 border-white/40 shadow-2xl">
              <Mail className="w-28 h-28" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 drop-shadow-2xl tracking-tight">{t.title}</h1>
          <p className="text-xl md:text-2xl font-bold max-w-4xl mx-auto drop-shadow-xl">{t.description}</p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 pb-24">
        <div className="flex justify-center">
          <div className="w-full max-w-3xl">
            <Card className="bg-white/90 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden border-2 border-white/70">
              <div className="p-10 md:p-16">
                <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-4 mb-6">
                    <div className="p-5 rounded-3xl bg-gradient-to-r from-teal-500 to-cyan-600 shadow-2xl backdrop-blur-xl border-2 border-white/50">
                      <MessageSquare className="w-12 h-12 text-white" />
                    </div>
                    <h2 className="text-5xl font-black text-gray-900 drop-shadow-2xl">{t.sendMessage}</h2>
                  </div>
                  <p className="text-xl text-gray-700 font-medium">
                    {language === "en" ? "Fill in the details and we'll get back to you soon." : "तपशील भरा, आम्ही लवकरच संपर्क करू."}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <Label className="text-xl font-black text-gray-800 flex items-center gap-3">
                        <Phone className="w-7 h-7 text-teal-600" />
                        {t.name}
                      </Label>
                      <Input
                        className="h-16 text-lg rounded-2xl border-2 border-white/70 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 shadow-xl backdrop-blur-sm"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        placeholder={t.placeholderName}
                      />
                    </div>

                    <div className="space-y-4">
                      <Label className="text-xl font-black text-gray-800 flex items-center gap-3">
                        <Mail className="w-7 h-7 text-teal-600" />
                        {t.email}
                      </Label>
                      <Input
                        type="email"
                        className="h-16 text-lg rounded-2xl border-2 border-white/70 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 shadow-xl backdrop-blur-sm"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        placeholder={t.placeholderEmail}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-xl font-black text-gray-800 flex items-center gap-3">
                      <MessageSquare className="w-7 h-7 text-teal-600" />
                      {t.message}
                    </Label>
                    <Textarea
                      className="min-h-56 text-lg rounded-2xl border-2 border-white/70 focus:border-teal-500 focus:ring-4 focus:ring-teal-100 resize-none shadow-xl backdrop-blur-sm"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      placeholder={t.placeholderMessage}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full h-20 text-2xl font-black bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 disabled:opacity-70 shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 rounded-3xl flex items-center justify-center gap-4 backdrop-blur-xl border-2 border-white/50"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                        {t.sending}
                      </div>
                    ) : (
                      <>
                        <Send className="w-9 h-9" />
                        {t.submit}
                      </>
                    )}
                  </Button>

                  {status && (
                    <div className={`text-center p-8 rounded-3xl text-2xl font-black transition-all backdrop-blur-xl border-2 ${
                      status.includes("sent") || status.includes("पाठवला")
                        ? "bg-teal-100/90 text-teal-700 border-teal-300"
                        : "bg-red-100/90 text-red-700 border-red-300"
                    }`}>
                      {status}
                    </div>
                  )}
                </form>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}