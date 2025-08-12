import React, { useState, useEffect } from 'react';
import { Search, Building, MapPin, Globe, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useApp } from '../contexts/AppContext';
import { Company } from '../types';

const CompaniesPage: React.FC = () => {
  const { t } = useLanguage();
  const { searchCompanies } = useApp();
  const [results, setResults] = useState<Company[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const searchResults = searchCompanies(searchQuery);
    setResults(searchResults);
  }, [searchQuery, searchCompanies]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              الشركات الإعلامية
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            تواصل مع أفضل الشركات والمؤسسات الإعلامية
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="ابحث عن الشركات الإعلامية..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {results.map((company) => (
            <div key={company.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* Company Header */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <Building size={32} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{company.name}</h3>
                    <div className="flex items-center space-x-1 mt-1">
                      <MapPin size={16} />
                      <span className="text-sm">{company.city}, {company.country}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Company Content */}
              <div className="p-6">
                {/* Description */}
                {company.description && (
                  <p className="text-gray-600 mb-4 line-clamp-3">{company.description}</p>
                )}

                {/* Required Services */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">الخدمات المطلوبة</h4>
                  <div className="flex flex-wrap gap-2">
                    {company.requiredServices.slice(0, 3).map((service) => (
                      <span key={service} className="px-3 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                        {service}
                      </span>
                    ))}
                    {company.requiredServices.length > 3 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        +{company.requiredServices.length - 3} أخرى
                      </span>
                    )}
                  </div>
                </div>

                {/* Website */}
                {company.website && (
                  <div className="mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Globe size={16} className="text-blue-600" />
                      <a href={company.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        زيارة الموقع
                      </a>
                    </div>
                  </div>
                )}

                {/* Contact Button */}
                <button className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-medium">
                  تواصل مع الشركة
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {results.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <Building size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">لا توجد شركات</h3>
            <p className="text-gray-600">جرب البحث بكلمات مختلفة</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompaniesPage;