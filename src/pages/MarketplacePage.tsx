import React, { useState } from 'react';
import { Camera, Video, Headphones, Eye, Download, Shield, Tag, Upload, Filter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const MarketplacePage: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'browse' | 'upload'>('browse');
  const [contentType, setContentType] = useState<'all' | 'photo' | 'video' | 'audio'>('all');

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
      tags: ['مؤتمر صحفي', 'سياسة', 'حصري'],
      uploaderName: 'أحمد محمد'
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
      tags: ['احتجاج', 'طلاب', 'اجتماعي'],
      uploaderName: 'فاطمة العلي'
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
      tags: ['مقابلة', 'حصري', 'صوتي'],
      uploaderName: 'محمد الخالدي'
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
      tags: ['اقتصاد', 'أعمال', 'تحليل'],
      uploaderName: 'سارة أحمد'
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
      tags: ['رياضة', 'كرة قدم', 'أحداث'],
      uploaderName: 'علي حسن'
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
      tags: ['ثقافة', 'مهرجان', 'فنون'],
      uploaderName: 'ليلى بن علي'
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

  const filteredContent = contentType === 'all' 
    ? featuredContent 
    : featuredContent.filter(item => item.type === contentType);

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              سوق المحتوى الإعلامي
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            اشترِ واعرض المحتوى الإعلامي الحصري
          </p>
          
          {/* Protection Features */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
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

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 flex shadow-lg">
            <button
              onClick={() => setActiveTab('browse')}
              className={`px-6 py-3 rounded-md font-semibold transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'browse'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Eye size={20} />
              <span>تصفح المحتوى</span>
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className={`px-6 py-3 rounded-md font-semibold transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'upload'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Upload size={20} />
              <span>رفع محتوى</span>
            </button>
          </div>
        </div>

        {activeTab === 'browse' ? (
          <>
            {/* Content Type Filter */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="flex flex-wrap gap-4 justify-center">
                <button
                  onClick={() => setContentType('all')}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    contentType === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  جميع الأنواع
                </button>
                <button
                  onClick={() => setContentType('photo')}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                    contentType === 'photo'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Camera size={18} />
                  <span>صور</span>
                </button>
                <button
                  onClick={() => setContentType('video')}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                    contentType === 'video'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Video size={18} />
                  <span>فيديو</span>
                </button>
                <button
                  onClick={() => setContentType('audio')}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                    contentType === 'audio'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Headphones size={18} />
                  <span>صوت</span>
                </button>
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredContent.map((content) => {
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
                      
                      <p className="text-gray-600 text-sm mb-2">بواسطة: {content.uploaderName}</p>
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
          </>
        ) : (
          /* Upload Content Form */
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-center mb-8">
                <Upload size={48} className="mx-auto text-blue-600 mb-4" />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">رفع محتوى جديد</h2>
                <p className="text-gray-600">شارك محتواك الإعلامي الحصري واحصل على عوائد</p>
              </div>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">عنوان المحتوى *</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="أدخل عنوان وصفي للمحتوى"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">نوع المحتوى *</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">اختر نوع المحتوى</option>
                    <option value="photo">صورة</option>
                    <option value="video">فيديو</option>
                    <option value="audio">صوت</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الوصف *</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="اكتب وصفاً تفصيلياً للمحتوى"
                  ></textarea>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الموقع *</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="المدينة، الدولة"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">السعر ($) *</label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="0"
                      min="1"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الكلمات المفتاحية</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="أدخل الكلمات المفتاحية مفصولة بفواصل"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">رفع الملف *</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                    <Upload size={32} className="mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600 mb-2">اسحب الملف هنا أو انقر للاختيار</p>
                    <p className="text-sm text-gray-500">الحد الأقصى: 100MB</p>
                    <input type="file" className="hidden" accept="image/*,video/*,audio/*" />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="exclusive" className="text-blue-600 focus:ring-blue-500" />
                  <label htmlFor="exclusive" className="text-sm text-gray-700">
                    محتوى حصري (سعر أعلى)
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-semibold text-lg"
                >
                  رفع المحتوى
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketplacePage;