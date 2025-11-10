import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Rocket } from "lucide-react";

export default function GetStarted() {
  const { language } = useLanguage();
  const [, setLocation] = useLocation();

  const t = {
    en: {
      title: "Welcome to SmartConnect",
      desc: "Your digital journey starts here. Choose your interest and begin learning today!",
      btn: "Explore Digital Literacy",
    },
    mr: {
      title: "SmartConnect मध्ये आपले स्वागत आहे",
      desc: "तुमचा डिजिटल प्रवास इथून सुरू होतो. तुमची आवड निवडा आणि आजच शिकायला सुरुवात करा!",
      btn: "डिजिटल साक्षरता एक्सप्लोर करा",
    },
  }[language];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-teal-500 text-white text-center px-6">
      <Rocket className="w-14 h-14 mb-4" />
      <h1 className="text-4xl font-bold mb-3">{t.title}</h1>
      <p className="max-w-xl mb-6 text-lg">{t.desc}</p>
      <Button size="lg" variant="secondary" onClick={() => setLocation("/digital-literacy")}>
        {t.btn}
      </Button>
    </div>
  );
}

