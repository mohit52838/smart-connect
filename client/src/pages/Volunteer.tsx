import { useState } from 'react';
import { Users, Heart, CheckCircle2, Send } from 'lucide-react';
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

export default function Volunteer() {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    skills: '',
    availability: '',
    message: ''
  });

  const content = {
    en: {
      title: 'Become a Volunteer',
      description: 'Join us in empowering citizens with digital literacy and helping them access government services. Your time and skills can make a real difference.',
      whyVolunteerTitle: 'Why Volunteer with Us?',
      benefits: [
        'Help bridge the digital divide in your community',
        'Gain valuable teaching and communication experience',
        'Make a tangible impact on people\'s lives',
        'Flexible timing - volunteer when you can',
        'Recognition certificate for your service',
        'Be part of a growing network of changemakers'
      ],
      formTitle: 'Volunteer Registration Form',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      phoneLabel: 'Phone Number',
      cityLabel: 'City',
      skillsLabel: 'Your Skills & Expertise',
      skillsPlaceholder: 'e.g., Digital literacy training, UPI payments, smartphone basics',
      availabilityLabel: 'Availability',
      availabilityPlaceholder: 'e.g., Weekends, 2-3 hours per week',
      messageLabel: 'Why do you want to volunteer?',
      submitButton: 'Submit Application',
      submitting: 'Submitting...',
      successMessage: 'Thank you for registering! We will contact you soon.',
      errorMessage: 'Failed to submit application. Please try again.'
    },
    mr: {
      title: 'स्वयंसेवक बना',
      description: 'नागरिकांना डिजिटल साक्षरतेसह सक्षम करण्यात आणि त्यांना सरकारी सेवांमध्ये प्रवेश मिळविण्यात आमच्यासोबत सामील व्हा. तुमचा वेळ आणि कौशल्ये खरा फरक करू शकतात.',
      whyVolunteerTitle: 'आमच्यासोबत स्वयंसेवा का करावी?',
      benefits: [
        'तुमच्या समुदायातील डिजिटल अंतर कमी करण्यात मदत करा',
        'मौल्यवान शिकवणी आणि संवाद अनुभव मिळवा',
        'लोकांच्या जीवनावर ठोस प्रभाव टाका',
        'लवचिक वेळ - तुम्ही जेव्हा करू शकता तेव्हा स्वयंसेवा करा',
        'तुमच्या सेवेसाठी मान्यता प्रमाणपत्र',
        'बदल घडवणाऱ्यांच्या वाढत्या नेटवर्कचा भाग व्हा'
      ],
      formTitle: 'स्वयंसेवक नोंदणी फॉर्म',
      nameLabel: 'पूर्ण नाव',
      emailLabel: 'ईमेल पत्ता',
      phoneLabel: 'फोन नंबर',
      cityLabel: 'शहर',
      skillsLabel: 'तुमची कौशल्ये आणि तज्ञता',
      skillsPlaceholder: 'उदा., डिजिटल साक्षरता प्रशिक्षण, UPI पेमेंट, स्मार्टफोन मूलभूत',
      availabilityLabel: 'उपलब्धता',
      availabilityPlaceholder: 'उदा., आठवड्याच्या शेवटी, आठवड्यातून 2-3 तास',
      messageLabel: 'तुम्हाला स्वयंसेवा का करायची आहे?',
      submitButton: 'अर्ज सबमिट करा',
      submitting: 'सबमिट करत आहे...',
      successMessage: 'नोंदणीसाठी धन्यवाद! आम्ही लवकरच तुमच्याशी संपर्क साधू.',
      errorMessage: 'अर्ज सबमिट करण्यात अयशस्वी. कृपया पुन्हा प्रयत्न करा.'
    }
  };

  const t = content[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await apiRequest('/api/volunteers', 'POST', formData);
      
      toast({
        title: language === 'en' ? 'Success!' : 'यश!',
        description: t.successMessage,
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        city: '',
        skills: '',
        availability: '',
        message: ''
      });

      queryClient.invalidateQueries({ queryKey: ['/api/volunteers'] });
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
        icon={Users}
        title={t.title}
        description={t.description}
        gradient="from-green-600 to-teal-600"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 p-8">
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
                  data-testid="input-volunteer-name"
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
                    data-testid="input-volunteer-email"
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
                    data-testid="input-volunteer-phone"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="city">{t.cityLabel}</Label>
                <Input
                  id="city"
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  required
                  data-testid="input-volunteer-city"
                />
              </div>

              <div>
                <Label htmlFor="skills">{t.skillsLabel}</Label>
                <Input
                  id="skills"
                  type="text"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  placeholder={t.skillsPlaceholder}
                  required
                  data-testid="input-volunteer-skills"
                />
              </div>

              <div>
                <Label htmlFor="availability">{t.availabilityLabel}</Label>
                <Input
                  id="availability"
                  type="text"
                  value={formData.availability}
                  onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                  placeholder={t.availabilityPlaceholder}
                  required
                  data-testid="input-volunteer-availability"
                />
              </div>

              <div>
                <Label htmlFor="message">{t.messageLabel}</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  data-testid="input-volunteer-message"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full gap-2"
                data-testid="button-submit-volunteer"
              >
                {isSubmitting ? t.submitting : t.submitButton}
                <Send className="size-4" />
              </Button>
            </form>
          </Card>

          <div>
            <Card className="p-6 bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-950/30 dark:to-teal-950/30">
              <Heart className="size-10 text-green-600 dark:text-green-400 mb-4" />
              <h3 className="font-semibold text-lg mb-4">{t.whyVolunteerTitle}</h3>
              <ul className="space-y-3">
                {t.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="size-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{benefit}</span>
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
