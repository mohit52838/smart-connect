import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Shield, Search, Download } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Volunteer } from '@shared/schema';

export default function Admin() {
  const { language } = useLanguage();
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('all');

  const { data: volunteers = [], isLoading } = useQuery<Volunteer[]>({
    queryKey: ['/api/volunteers'],
  });

  const content = {
    en: {
      title: 'Admin Dashboard',
      description: 'Manage volunteer applications and view submission statistics.',
      searchPlaceholder: 'Search by name, email, city, or skills...',
      filterByCity: 'Filter by City',
      allCities: 'All Cities',
      downloadCsv: 'Download CSV',
      tableHeaders: {
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        city: 'City',
        skills: 'Skills',
        availability: 'Availability',
        date: 'Submitted On'
      },
      totalVolunteers: 'Total Volunteers',
      loading: 'Loading volunteers...',
      noVolunteers: 'No volunteer applications found.',
      noResults: 'No volunteers match your search criteria.'
    },
    mr: {
      title: 'प्रशासन डॅशबोर्ड',
      description: 'स्वयंसेवक अर्ज व्यवस्थापित करा आणि सबमिशन आकडेवारी पहा.',
      searchPlaceholder: 'नाव, ईमेल, शहर किंवा कौशल्यांनुसार शोधा...',
      filterByCity: 'शहरानुसार फिल्टर करा',
      allCities: 'सर्व शहरे',
      downloadCsv: 'CSV डाउनलोड करा',
      tableHeaders: {
        name: 'नाव',
        email: 'ईमेल',
        phone: 'फोन',
        city: 'शहर',
        skills: 'कौशल्ये',
        availability: 'उपलब्धता',
        date: 'सबमिट केले'
      },
      totalVolunteers: 'एकूण स्वयंसेवक',
      loading: 'स्वयंसेवक लोड करत आहे...',
      noVolunteers: 'कोणतेही स्वयंसेवक अर्ज सापडले नाहीत.',
      noResults: 'तुमच्या शोध निकषांशी कोणतेही स्वयंसेवक जुळत नाहीत.'
    }
  };

  const t = content[language];

  const cities = Array.from(new Set(volunteers.map(v => v.city)));

  const filteredVolunteers = volunteers.filter((volunteer) => {
    const matchesSearch = 
      volunteer.name.toLowerCase().includes(search.toLowerCase()) ||
      volunteer.email.toLowerCase().includes(search.toLowerCase()) ||
      volunteer.city.toLowerCase().includes(search.toLowerCase()) ||
      volunteer.skills.toLowerCase().includes(search.toLowerCase());
    
    const matchesCity = cityFilter === 'all' || volunteer.city === cityFilter;

    return matchesSearch && matchesCity;
  });

  const downloadCsv = () => {
    const headers = Object.values(t.tableHeaders).join(',');
    const rows = filteredVolunteers.map(v => 
      `"${v.name}","${v.email}","${v.phone}","${v.city}","${v.skills}","${v.availability}","${new Date(v.createdAt).toLocaleDateString()}"`
    );
    const csv = [headers, ...rows].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'volunteers.csv';
    a.click();
  };

  return (
    <div className="min-h-screen">
      <PageHeader
        icon={Shield}
        title={t.title}
        description={t.description}
        gradient="from-slate-600 to-gray-600"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{t.totalVolunteers}</p>
                <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                  {volunteers.length}
                </p>
              </div>
              <Button onClick={downloadCsv} className="gap-2" data-testid="button-download-csv">
                <Download className="size-4" />
                {t.downloadCsv}
              </Button>
            </div>
          </Card>
        </div>

        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder={t.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 h-12"
              data-testid="input-admin-search"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge
              variant={cityFilter === 'all' ? 'default' : 'outline'}
              className="cursor-pointer hover-elevate active-elevate-2"
              onClick={() => setCityFilter('all')}
              data-testid="filter-city-all"
            >
              {t.allCities}
            </Badge>
            {cities.map((city, index) => (
              <Badge
                key={index}
                variant={cityFilter === city ? 'default' : 'outline'}
                className="cursor-pointer hover-elevate active-elevate-2"
                onClick={() => setCityFilter(city)}
                data-testid={`filter-city-${city.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {city}
              </Badge>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block size-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-muted-foreground">{t.loading}</p>
          </div>
        ) : filteredVolunteers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  {Object.values(t.tableHeaders).map((header, index) => (
                    <th key={index} className="text-left p-4 text-sm font-semibold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredVolunteers.map((volunteer, index) => (
                  <tr key={volunteer.id} className="border-b hover:bg-muted/50 transition-colors" data-testid={`row-volunteer-${index}`}>
                    <td className="p-4 text-sm font-medium">{volunteer.name}</td>
                    <td className="p-4 text-sm">{volunteer.email}</td>
                    <td className="p-4 text-sm">{volunteer.phone}</td>
                    <td className="p-4 text-sm">{volunteer.city}</td>
                    <td className="p-4 text-sm">{volunteer.skills}</td>
                    <td className="p-4 text-sm">{volunteer.availability}</td>
                    <td className="p-4 text-sm text-muted-foreground">
                      {new Date(volunteer.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : volunteers.length === 0 ? (
          <div className="text-center py-12">
            <Shield className="size-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">{t.noVolunteers}</p>
          </div>
        ) : (
          <div className="text-center py-12">
            <Search className="size-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">{t.noResults}</p>
          </div>
        )}
      </div>
    </div>
  );
}
