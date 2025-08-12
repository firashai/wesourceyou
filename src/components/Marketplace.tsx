import React from 'react';
import { Camera, Video, Headphones, Eye, Download, Shield, Tag } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Marketplace: React.FC = () => {
  const { t } = useLanguage();

  const featuredContent = [
    {
      id: 1,
      title: 'لقطات حصرية من المؤتمر الصحفي',
      type: 'video',
      price: 299,
      location: 'بيروت، لبنان',
      views: 1245,
      downloads: 45,
      thumbnail: 'https://images.pexels.com/photos/7415020/pexels-photo-7415020.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['مؤتمر صحفي', 'سياسة', 'حصري']
    },
    {
      id: 2,
      title: 'صور من احتجاجات الطلاب',
      type: 'photo',
      price: 89,
      location: 'القاهرة، مصر',
      views: 892,
      downloads: 23,
      thumbnail: 'https://images.pexels.com/photos/8817538/pexels-photo-8817538.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['احتجاج', 'طلاب', 'اجتماعي']
    },
    {
      id: 3,
      title: 'مقابلة صوتية حصرية',
      type: 'audio',
      price: 150,
      location: 'دبي، الإمارات',
      views: 456,
      downloads: 12,
      thumbnail: 'https://images.pexels.com/photos/7516341/pexels-photo-7516341.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['مقابلة', 'حصري', 'صوتي']
    },
    {
      id: 4,
      title: 'تغطية الأحداث الاقتصادية',
      type: 'video',
      price: 199,
      location: 'الرياض، السعودية',
      views: 1680,
      downloads: 67,
      thumbnail: 'https://images.pexels.com/photos/6077442/pexels-photo-6077442.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['اقتصاد', 'أعمال', 'تحليل']
    },
    {
      id: 5,
      title: 'لقطات من الأحداث الرياضية',
      type: 'photo',
      price: 120,
      location: 'الدوحة، قطر',
      views: 2100,
      downloads: 89,
      thumbnail: 'https://images.pexels.com/photos/159573/soccer-ball-football-soccer-159573.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['رياضة', 'كرة قدم', 'أحداث']
    },
    {
      id: 6,
      title: 'تسجيلات من المهرجان الثقافي',
      type: 'audio',
      price: 75,
      location: 'تونس، تونس',
      views: 634,
      downloads: 18,
      thumbnail: 'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['ثقافة', 'مهرجان', 'فنون']
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'photo': return Camera;
      case 'audio': return Headphones;
      default: return Camera;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'from-red-500 to-red-600';
      case 'photo': return 'from-blue-500 to-blue-600';
      case 'audio': return 'from-green-500 to-green-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <section id="marketplace" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              {t('marketplace.title')}
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            {t('marketplace.subtitle')}
          </p>
          
          {/* Protection Features */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
              <Shield size={18} className="text-green-600" />
              <span className="text-sm font-medium text-gray-700">حماية الملكية الفكرية</span>
            </div>
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
              <Tag size={18} className="text-blue-600" />
              <span className="text-sm font-medium text-gray-700">تسعير مرن</span>
            </div>
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
              <Eye size={18} className="text-purple-600" />
              <span className="text-sm font-medium text-gray-700">معاينة محمية</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {featuredContent.map((content) => {
            const TypeIcon = getTypeIcon(content.type);
            return (
              <div
                key={content.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
              >
                {/* Thumbnail */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={content.thumbnail}
                    alt={content.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  
                  {/* Type Badge */}
                  <div className={`absolute top-4 right-4 bg-gradient-to-r ${getTypeColor(content.type)} px-3 py-1 rounded-full flex items-center space-x-1`}>
                    <TypeIcon size={14} className="text-white" />
                    <span className="text-white text-xs font-medium">{content.type}</span>
                  </div>

                  {/* Watermark Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white/30 text-4xl font-bold transform rotate-45">
                      WeSourceYou
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
                    {content.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-3">{content.location}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {content.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Eye size={14} />
                        <span>{content.views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Download size={14} />
                        <span>{content.downloads}</span>
                      </div>
                    </div>
                  </div>

                  {/* Price and Action */}
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-green-600">
                      ${content.price}
                    </div>
                    <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-medium">
                      شراء الآن
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Upload Content CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 text-white max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">هل لديك محتوى إعلامي؟</h3>
            <p className="mb-6 text-blue-100">
              ارفع صورك ومقاطعك الحصرية واحصل على عوائد من خلال منصتنا
            </p>
            <button className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-semibold">
              ابدأ البيع الآن
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Marketplace;