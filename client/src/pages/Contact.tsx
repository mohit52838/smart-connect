import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Users, Clock } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { apiRequest } from '@/lib/queryClient';
import { queryClient } from '@/lib/queryClient';

export default function Contact() {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    volunteerType: ''
  });

  const content = {
    en: {
      title: 'Contact Us',
      description: 'Get in touch with us for support, feedback, or to volunteer. We\'re here to help you on your digital journey.',
      formTitle: 'Send Us a Message',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      phoneLabel: 'Phone Number',
      messageLabel: 'Your Message',
      volunteerLabel: 'I want to volunteer as (Optional)',
      submitButton: 'Send Message',
      submitting: 'Sending...',
      contactInfoTitle: 'Contact Information',
      contactInfo: {
        email: 'support@smartconnect.gov.in',
        phone: '1800-XXX-XXXX',
        address: 'Maharashtra Digital Services, Mumbai, Maharashtra, India',
        hours: 'Monday - Saturday: 9:00 AM - 6:00 PM'
      },
      volunteerTitle: 'Volunteer Opportunities',
      volunteerDesc: 'Join our mission to empower citizens with digital literacy',
      volunteerTypes: [
        'Digital Literacy Trainer',
        'UPI Safety Educator',
        'Government Scheme Helper',
        'Translation Volunteer',
        'Technical Support',
        'Community Organizer'
      ],
      successMessage: 'Thank you! Your message has been sent successfully.',
      errorMessage: 'Failed to send message. Please try again.'
    },
    mr: {
      title: 'आमच्याशी संपर्क साधा',
      description: 'समर्थन, अभिप्राय किंवा स्वयंसेवा करण्यासाठी आमच्याशी संपर्क साधा. तुमच्या डिजिटल प्रवासात मदत करण्यासाठी आम्ही येथे आहोत.',
      formTitle: 'आम्हाला संदेश पाठवा',
      nameLabel: 'पूर्ण नाव',
      emailLabel: 'ईमेल पत्ता',
      phoneLabel: 'फोन नंबर',
      messageLabel: 'तुमचा संदेश',
      volunteerLabel: 'मला याप्रमाणे स्वयंसेवा करायची आहे (पर्यायी)',
      submitButton: 'संदेश पाठवा',
      submitting: 'पाठवत आहे...',
      contactInfoTitle: 'संपर्क माहिती',
      contactInfo: {
        email: 'support@smartconnect.gov.in',
        phone: '1800-XXX-XXXX',
        address: 'महाराष्ट्र डिजिटल सेवा, मुंबई, महाराष्ट्र, भारत',
        hours: 'सोमवार - शनिवार: सकाळी 9:00 - संध्याकाळी 6:00'
      },
      volunteerTitle: 'स्वयंसेवक संधी',
      volunteerDesc: 'डिजिटल साक्षरतेसह नागरिकांना सक्षम करण्याच्या आमच्या मिशनमध्ये सामील व्हा',
      volunteerTypes: [
        'डिजिटल साक्षरता प्रशिक्षक',
        'UPI सुरक्षा शिक्षक',
        'सरकारी योजना मदतनीस',
        'भाषांतर स्वयंसेवक',
        'तांत्रिक सहाय्य',
        'समुदाय आयोजक'
      ],
      successMessage: 'धन्यवाद! तुमचा संदेश यशस्वीरित्या पाठवला गेला.',
      errorMessage: 'संदेश पाठवण्यात अयशस्वी. कृपया पुन्हा प्रयत्न करा.'
    }
  };

  const t = content[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await apiRequest('/api/contacts', 'POST', formData);
      
      toast({
        title: language === 'en' ? 'Success!' : 'यश!',
        description: t.successMessage,
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        volunteerType: ''
      });

      queryClient.invalidateQueries({ queryKey: ['/api/contacts'] });
    } catch (error) {
      toast({
        title: language === 'en' ? 'Error' : 'त्रुटी',
        description: t.errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <PageHeader
        icon={Mail}
        title={t.title}
        description={t.description}
        gradient="from-blue-600 to-cyan-600"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">{t.formTitle}</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">{t.nameLabel}</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    data-testid="input-contact-name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">{t.emailLabel}</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      data-testid="input-contact-email"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">{t.phoneLabel}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      data-testid="input-contact-phone"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message">{t.messageLabel}</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    data-testid="input-contact-message"
                  />
                </div>

                <div>
                  <Label htmlFor="volunteer">{t.volunteerLabel}</Label>
                  <Input
                    id="volunteer"
                    type="text"
                    value={formData.volunteerType}
                    onChange={(e) => setFormData({ ...formData, volunteerType: e.target.value })}
                    placeholder={t.volunteerTypes[0]}
                    data-testid="input-contact-volunteer"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full gap-2"
                  data-testid="button-submit-contact"
                >
                  {isSubmitting ? t.submitting : t.submitButton}
                  <Send className="size-4" />
                </Button>
              </form>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-4">{t.contactInfoTitle}</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="size-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">{t.contactInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="size-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">{language === 'en' ? 'Phone' : 'फोन'}</p>
                    <p className="text-sm text-muted-foreground">{t.contactInfo.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="size-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">{language === 'en' ? 'Address' : 'पत्ता'}</p>
                    <p className="text-sm text-muted-foreground">{t.contactInfo.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="size-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">{language === 'en' ? 'Hours' : 'वेळ'}</p>
                    <p className="text-sm text-muted-foreground">{t.contactInfo.hours}</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30">
              <Users className="size-10 text-blue-600 dark:text-blue-400 mb-3" />
              <h3 className="font-semibold text-lg mb-2">{t.volunteerTitle}</h3>
              <p className="text-sm text-muted-foreground mb-4">{t.volunteerDesc}</p>
              <ul className="space-y-2">
                {t.volunteerTypes.map((type, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm">
                    <div className="size-1.5 rounded-full bg-blue-600" />
                    {type}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
