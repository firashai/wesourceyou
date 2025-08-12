import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Star, Camera, Mic, Globe, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useApp } from '../contexts/AppContext';
import { Individual, MediaType } from '../types';

const ProfessionalsPage: React.FC = () => {
  const { t } = useLanguage();
  const { searchProfessionals, searchQuery, setSearchQuery, searchFilters, setSearchFilters } = useApp();
  const [results, setResults] = useState<Individual[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [localQuery, setLocalQuery] = useState(searchQuery);

  const mediaTypeLabels: Record<MediaType, string> = {
    producer: 'منتج',
    correspondent: 'مراسل',
    tv_photographer: 'مصور تلفزيوني',
    photographer: 'مصور ضوئي',
    editor: 'مونتير',
    trainer: 'مدرب',
    graphic_designer: 'مصمم غرافيك',
    media_lawyer: 'محامي إعلامي',
    voice_over: 'فويس أوفر',
    translator: 'مترجم',
    analyst: 'محلل'
  };

  useEffect(() => {
    const searchResults = searchProfessionals(searchQuery, searchFilters);
    setResults(searchResults);
  }, [searchQuery, searchFilters, searchProfessionals]);

  const handleSearch = () => {
    setSearchQuery(localQuery);
  };

  const handleFilterChange = (key: string, value: any) => {
    setSearchFilters({
      ...searchFilters,
      [key]: value
    });
  };

  const clearFilters = () => {
    setSearchFilters({});
    setLocalQuery('');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              المحترفون الإعلاميون
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            اكتشف أفضل المواهب الإعلامية من حول العالم
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="ابحث عن صحفيين، مصورين، محللين..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-medium"
            >
              بحث
            </button>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:border-blue-300 transition-colors flex items-center space-x-2"
            >
              <Filter size={20} />
              <span>فلاتر</span>
            </button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الموقع</label>
                  <input
                    type="text"
                    value={searchFilters.location || ''}
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                    placeholder="المدينة أو الدولة"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">التقييم الأدنى</label>
                  <select
                    value={searchFilters.minRating || ''}
                    onChange={(e) => handleFilterChange('minRating', e.target.value ? Number(e.target.value) : undefined)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">أي تقييم</option>
                    <option value="4">4+ نجوم</option>
                    <option value="4.5">4.5+ نجوم</option>
                    <option value="4.8">4.8+ نجوم</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">يمكنه السفر</label>
                  <select
                    value={searchFilters.canTravel === undefined ? '' : searchFilters.canTravel.toString()}
                    onChange={(e) => handleFilterChange('canTravel', e.target.value === '' ? undefined : e.target.value === 'true')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">غير محدد</option>
                    <option value="true">نعم</option>
                    <option value="false">لا</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">لديه كاميرا</label>
                  <select
                    value={searchFilters.hasCamera === undefined ? '' : searchFilters.hasCamera.toString()}
                    onChange={(e) => handleFilterChange('hasCamera', e.target.value === '' ? undefined : e.target.value === 'true')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">غير محدد</option>
                    <option value="true">نعم</option>
                    <option value="false">لا</option>
                  </select>
                </div>
              </div>

              <div className="mt-4 flex justify-between items-center">
                <button
                  onClick={clearFilters}
                  className="text-gray-600 hover:text-gray-800 transition-colors"
                >
                  مسح جميع الفلاتر
                </button>
                <span className="text-sm text-gray-500">
                  {results.length} نتيجة
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {results.map((professional) => (
            <div key={professional.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* Profile Header */}
              <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-6 text-white">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <Users size={32} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{professional.name}</h3>
                    <div className="flex items-center space-x-1 mt-1">
                      <MapPin size={16} />
                      <span className="text-sm">{professional.city}, {professional.country}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Content */}
              <div className="p-6">
                {/* Rating and Projects */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star size={16} className="text-yellow-500 fill-current" />
                    <span className="font-semibold">{professional.rating}</span>
                  </div>
                  <span className="text-sm text-gray-600">{professional.completedProjects} مشروع مكتمل</span>
                </div>

                {/* Media Types */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">التخصصات</h4>
                  <div className="flex flex-wrap gap-2">
                    {professional.mediaTypes.slice(0, 3).map((type) => (
                      <span key={type} className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {mediaTypeLabels[type]}
                      </span>
                    ))}
                    {professional.mediaTypes.length > 3 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        +{professional.mediaTypes.length - 3} أخرى
                      </span>
                    )}
                  </div>
                </div>

                {/* Equipment */}
                <div className="mb-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    {professional.hasCamera && (
                      <div className="flex items-center space-x-1">
                        <Camera size={16} className="text-green-600" />
                        <span>كاميرا</span>
                      </div>
                    )}
                    {professional.hasAudioEquipment && (
                      <div className="flex items-center space-x-1">
                        <Mic size={16} className="text-green-600" />
                        <span>صوت</span>
                      </div>
                    )}
                    {professional.canTravel && (
                      <div className="flex items-center space-x-1">
                        <Globe size={16} className="text-green-600" />
                        <span>سفر</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Contact Button */}
                <button className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-medium">
                  تواصل الآن
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {results.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">لا توجد نتائج</h3>
            <p className="text-gray-600 mb-6">جرب تعديل معايير البحث أو الفلاتر</p>
            <button
              onClick={clearFilters}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              مسح الفلاتر
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfessionalsPage;