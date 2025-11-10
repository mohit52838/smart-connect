import { useLanguage } from '@/contexts/LanguageContext';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
  const { language } = useLanguage();

  const t = {
    en: {
      title: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'What is SmartConnect?',
          a: 'SmartConnect is a Maharashtra government initiative to promote digital literacy and empower citizens with online knowledge.',
        },
        {
          q: 'How can I register?',
          a: 'You can register by visiting the "Volunteer" page and filling out the digital literacy participation form.',
        },
        {
          q: 'Is it free?',
          a: 'Yes, all SmartConnect learning programs are completely free of cost.',
        },
        {
          q: 'Can I access materials in Marathi?',
          a: 'Yes, all key learning materials are available in both English and Marathi.',
        },
      ],
    },
    mr: {
      title: 'वारंवार विचारले जाणारे प्रश्न',
      faqs: [
        {
          q: 'स्मार्टकनेक्ट म्हणजे काय?',
          a: 'स्मार्टकनेक्ट हा महाराष्ट्र शासनाचा उपक्रम आहे जो नागरिकांना डिजिटल साक्षर बनवण्यासाठी सुरू करण्यात आला आहे.',
        },
        {
          q: 'मी नोंदणी कशी करू?',
          a: '"स्वयंसेवक" पृष्ठावर जा आणि डिजिटल साक्षरता फॉर्म भरून नोंदणी करा.',
        },
        {
          q: 'हे मोफत आहे का?',
          a: 'होय, सर्व स्मार्टकनेक्ट शिक्षण कार्यक्रम पूर्णपणे मोफत आहेत.',
        },
        {
          q: 'मी मराठीत शिकू शकतो का?',
          a: 'होय, सर्व महत्त्वाचे अभ्यास साहित्य इंग्रजी आणि मराठी दोन्ही भाषांमध्ये उपलब्ध आहे.',
        },
      ],
    },
  }[language];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-teal-800 mb-10">{t.title}</h1>
      <div className="space-y-6">
        {t.faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-teal-200 rounded-xl shadow-sm hover:shadow-md transition-all bg-white/60 backdrop-blur-sm"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="flex justify-between items-center w-full p-5 text-left"
            >
              <span className="text-lg font-semibold text-gray-800">{faq.q}</span>
              <ChevronDown
                className={`transform transition-transform ${
                  openIndex === index ? 'rotate-180 text-teal-600' : 'text-gray-500'
                }`}
              />
            </button>
            {openIndex === index && (
              <div className="px-5 pb-5 text-gray-700 leading-relaxed">{faq.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

