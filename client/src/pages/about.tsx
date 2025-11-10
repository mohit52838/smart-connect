import { useLanguage } from '@/contexts/LanguageContext';
import { Users, Heart, Globe } from 'lucide-react';

export default function About() {
  const { language } = useLanguage();

  const t = {
    en: {
      title: 'About SmartConnect',
      intro:
        'SmartConnect is a Government of Maharashtra initiative designed to empower citizens through digital literacy, online safety, and access to digital services.',
      missionTitle: 'Our Mission',
      mission:
        'To bridge the digital divide by promoting inclusive learning and providing citizens with essential digital skills for financial independence and better livelihood.',
      visionTitle: 'Our Vision',
      vision:
        'A fully digitally literate Maharashtra where every individual can safely and effectively use online tools for growth and empowerment.',
      teamTitle: 'Our Core Values',
      values: ['Integrity', 'Inclusivity', 'Innovation', 'Service'],
    },
    mr: {
      title: 'स्मार्टकनेक्ट बद्दल',
      intro:
        'स्मार्टकनेक्ट हा महाराष्ट्र शासनाचा उपक्रम आहे जो नागरिकांना डिजिटल साक्षरता, ऑनलाइन सुरक्षा आणि डिजिटल सेवांपर्यंत प्रवेश देण्यासाठी तयार करण्यात आला आहे.',
      missionTitle: 'आमचे ध्येय',
      mission:
        'समावेशक शिक्षणाला प्रोत्साहन देऊन आणि आवश्यक डिजिटल कौशल्ये उपलब्ध करून देऊन नागरिकांना आर्थिक स्वावलंबन आणि चांगल्या उपजीविकेसाठी सक्षम करणे.',
      visionTitle: 'आमची दृष्टी',
      vision:
        'पूर्णपणे डिजिटल साक्षर महाराष्ट्र — जिथे प्रत्येक व्यक्ती ऑनलाइन साधनांचा सुरक्षित आणि प्रभावीपणे वापर करून प्रगती साधतो.',
      teamTitle: 'आमच्या मूलभूत मूल्ये',
      values: ['प्रामाणिकपणा', 'समावेशकता', 'नवोपक्रम', 'सेवा'],
    },
  }[language];

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-teal-800 mb-6">{t.title}</h1>
      <p className="text-lg text-gray-700 leading-relaxed mb-10">{t.intro}</p>

      <section className="mb-12">
        <h2 className="text-3xl font-semibold text-teal-700 mb-4 flex items-center gap-2">
          <Globe /> {t.missionTitle}
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">{t.mission}</p>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-semibold text-teal-700 mb-4 flex items-center gap-2">
          <Heart /> {t.visionTitle}
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">{t.vision}</p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold text-teal-700 mb-4 flex items-center gap-2">
          <Users /> {t.teamTitle}
        </h2>
        <ul className="list-disc pl-8 text-lg text-gray-700 space-y-2">
          {t.values.map((value, index) => (
            <li key={index}>{value}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

