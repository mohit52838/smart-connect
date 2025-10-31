import { useState, useEffect } from 'react';
import { Gift, Search } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SearchBar from '@/components/SearchBar';
import SchemeCard from '@/components/SchemeCard';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Scheme } from '@shared/schema';

export default function Schemes() {
  const { language } = useLanguage();
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  useEffect(() => {
    fetch('/data/schemes.json')
      .then(res => res.json())
      .then(data => setSchemes(data.schemes))
      .catch(error => console.error('Error loading schemes:', error));
  }, []);

  const content = {
    en: {
      title: 'Government Schemes',
      description: 'Discover government schemes you\'re eligible for. Search by category, department, or benefit type.',
      searchPlaceholder: 'Search schemes by name, department, or benefit...',
      filterByStatus: 'Filter by Status',
      filterByCategory: 'Filter by Category',
      all: 'All',
      active: 'Active',
      inactive: 'Inactive',
      noResults: 'No schemes found matching your criteria.'
    },
    mr: {
      title: 'सरकारी योजना',
      description: 'तुम्ही पात्र असलेल्या सरकारी योजना शोधा. श्रेणी, विभाग किंवा लाभ प्रकारानुसार शोधा.',
      searchPlaceholder: 'नाव, विभाग किंवा लाभानुसार योजना शोधा...',
      filterByStatus: 'स्थितीनुसार फिल्टर करा',
      filterByCategory: 'श्रेणीनुसार फिल्टर करा',
      all: 'सर्व',
      active: 'सक्रिय',
      inactive: 'निष्क्रिय',
      noResults: 'तुमच्या निकषांशी जुळणाऱ्या कोणत्याही योजना आढळल्या नाहीत.'
    }
  };

  const t = content[language];

  const categories = ['All', ...Array.from(new Set(schemes.map(s => s.category)))];

  const filteredSchemes = schemes.filter((scheme) => {
    const matchesSearch = 
      scheme.name.toLowerCase().includes(search.toLowerCase()) ||
      scheme.nameMarathi.toLowerCase().includes(search.toLowerCase()) ||
      scheme.department.toLowerCase().includes(search.toLowerCase()) ||
      scheme.benefit.toLowerCase().includes(search.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || scheme.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || scheme.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="min-h-screen">
      <PageHeader
        icon={Gift}
        title={t.title}
        description={t.description}
        gradient="from-orange-600 to-red-600"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <SearchBar
            placeholder={t.searchPlaceholder}
            value={search}
            onChange={setSearch}
          />
        </div>

        <div className="mb-8 space-y-4">
          <div>
            <h3 className="text-sm font-medium mb-2">{t.filterByStatus}</h3>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant={selectedStatus === 'all' ? 'default' : 'outline'}
                className="cursor-pointer hover-elevate active-elevate-2"
                onClick={() => setSelectedStatus('all')}
                data-testid="filter-status-all"
              >
                {t.all}
              </Badge>
              <Badge
                variant={selectedStatus === 'active' ? 'default' : 'outline'}
                className="cursor-pointer hover-elevate active-elevate-2"
                onClick={() => setSelectedStatus('active')}
                data-testid="filter-status-active"
              >
                {t.active}
              </Badge>
              <Badge
                variant={selectedStatus === 'inactive' ? 'default' : 'outline'}
                className="cursor-pointer hover-elevate active-elevate-2"
                onClick={() => setSelectedStatus('inactive')}
                data-testid="filter-status-inactive"
              >
                {t.inactive}
              </Badge>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-2">{t.filterByCategory}</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category, index) => (
                <Badge
                  key={index}
                  variant={selectedCategory === (index === 0 ? 'all' : category) ? 'default' : 'outline'}
                  className="cursor-pointer hover-elevate active-elevate-2"
                  onClick={() => setSelectedCategory(index === 0 ? 'all' : category)}
                  data-testid={`filter-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchemes.map((scheme, index) => (
            <div key={scheme.id} style={{ animationDelay: `${index * 0.05}s` }}>
              <SchemeCard scheme={scheme} language={language} />
            </div>
          ))}
        </div>

        {filteredSchemes.length === 0 && (
          <div className="text-center py-12">
            <Search className="size-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">{t.noResults}</p>
          </div>
        )}
      </div>
    </div>
  );
}
