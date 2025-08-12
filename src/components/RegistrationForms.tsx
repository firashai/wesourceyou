import React, { useState } from 'react';
import { Building, User, Camera, Mic, Globe, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const RegistrationForms: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'company' | 'individual'>('company');
  const { t } = useLanguage();

  const mediaTypes = [
    { key: 'producer', label: 'منتج', icon: Star },
    { key: 'correspondent', label: 'مراسل', icon: Mic },
    { key: 'tv_photographer', label: 'مصور تلفزيوني', icon: Camera },
    { key: 'photographer', label: 'مصور ضوئي', icon: Camera },
    { key: 'editor', label: 'مونتير', icon: Star },
    { key: 'trainer', label: 'مدرب', icon: User },
    { key: 'graphic_designer', label: 'مصمم غرافيك', icon: Star },
    { key: 'media_lawyer', label: 'محامي إعلامي', icon: User },
    { key: 'voice_over', label: 'فويس أوفر', icon: Mic },
    { key: 'translator', label: 'مترجم', icon: Globe },
    { key: 'analyst', label: 'محلل', icon: Star }
  ];

  const analysisSpecialties = [
    { key: 'arabic', label: 'عربي' },
    { key: 'kurdish', label: 'كردي' },
    { key: 'persian', label: 'فارسي' },
    { key: 'middle_east', label: 'شؤون الشرق الأوسط' },
    { key: 'european', label: 'الشؤون الأوروبية' },
    { key: 'american', label: 'الشؤون الأميركية' },
    { key: 'other', label: 'أخرى' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 rounded-lg p-1 flex">
              <button
                onClick={() => setActiveTab('company')}
                className={`px-6 py-3 rounded-md font-semibold transition-all duration-200 flex items-center space-x-2 ${
                  activeTab === 'company'
                    ? 'bg-white shadow-md text-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <Building size={20} />
                <span>{t('register.company.title')}</span>
              </button>
              <button
                onClick={() => setActiveTab('individual')}
                className={`px-6 py-3 rounded-md font-semibold transition-all duration-200 flex items-center space-x-2 ${
                  activeTab === 'individual'
                    ? 'bg-white shadow-md text-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <User size={20} />
                <span>{t('register.individual.title')}</span>
              </button>
            </div>
          </div>

          {/* Company Registration Form */}
          {activeTab === 'company' && (
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">{t('register.company.title')}</h2>
                <p className="text-gray-600">انضم إلى شبكة الشركات الإعلامية الرائدة</p>
              </div>

              <form className="space-y-6">
                {/* Company Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">معلومات الشركة</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        اسم الشركة *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="أدخل اسم الشركة"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('form.email')} *
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="company@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('form.country')} *
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors">
                        <option>اختر الدولة</option>
                        <option>الإمارات العربية المتحدة</option>
                        <option>السعودية</option>
                        <option>مصر</option>
                        <option>لبنان</option>
                        <option>الأردن</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('form.city')} *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="أدخل المدينة"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('form.phone')} *
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="+971 50 123 4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('form.website')}
                      </label>
                      <input
                        type="url"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="https://www.company.com"
                      />
                    </div>
                  </div>
                </div>

                {/* Required Services */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">الخدمات المطلوبة</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {mediaTypes.map((type) => {
                      const IconComponent = type.icon;
                      return (
                        <label key={type.key} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-colors">
                          <input type="checkbox" className="text-blue-600 focus:ring-blue-500" />
                          <IconComponent size={18} className="text-blue-600" />
                          <span className="text-sm font-medium text-gray-700">{type.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-semibold text-lg"
                >
                  {t('form.submit')}
                </button>
              </form>
            </div>
          )}

          {/* Individual Registration Form */}
          {activeTab === 'individual' && (
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">{t('register.individual.title')}</h2>
                <p className="text-gray-600">ابدأ مسيرتك المهنية في الإعلام</p>
              </div>

              <form className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">المعلومات الشخصية</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('form.name')} *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="الاسم الكامل"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('form.email')} *
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('form.country')} *
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors">
                        <option>اختر الدولة</option>
                        <option>الإمارات العربية المتحدة</option>
                        <option>السعودية</option>
                        <option>مصر</option>
                        <option>لبنان</option>
                        <option>الأردن</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('form.city')} *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="مدينة الإقامة"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('form.phone')} *
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="+971 50 123 4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        تاريخ الميلاد *
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Professional Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">المعلومات المهنية</h3>
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        تاريخ البدء بالعمل الإعلامي *
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        هل يمكنك السفر؟ *
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors">
                        <option>اختر</option>
                        <option value="yes">نعم</option>
                        <option value="no">لا</option>
                      </select>
                    </div>
                  </div>

                  {/* Equipment */}
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        هل لديك كاميرا؟
                      </label>
                      <div className="space-y-3">
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="hasCamera" value="yes" className="text-blue-600 focus:ring-blue-500" />
                          <span>نعم</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="hasCamera" value="no" className="text-blue-600 focus:ring-blue-500" />
                          <span>لا</span>
                        </label>
                        <input
                          type="text"
                          placeholder="نوع الكاميرا (إن وجد)"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        هل لديك معدات صوت؟
                      </label>
                      <div className="space-y-3">
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="hasAudio" value="yes" className="text-blue-600 focus:ring-blue-500" />
                          <span>نعم</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="hasAudio" value="no" className="text-blue-600 focus:ring-blue-500" />
                          <span>لا</span>
                        </label>
                        <input
                          type="text"
                          placeholder="نوع المعدات (إن وجد)"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Media Types */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      نوع العمل الإعلامي *
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {mediaTypes.map((type) => {
                        const IconComponent = type.icon;
                        return (
                          <label key={type.key} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-colors">
                            <input type="checkbox" className="text-blue-600 focus:ring-blue-500" />
                            <IconComponent size={18} className="text-blue-600" />
                            <span className="text-sm font-medium text-gray-700">{type.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Social Media */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      حساباتك على وسائل التواصل
                    </label>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
                        type="url"
                        placeholder="رابط الفيسبوك"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      />
                      <input
                        type="url"
                        placeholder="رابط تويتر"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      />
                      <input
                        type="url"
                        placeholder="رابط يوتيوب"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      />
                      <input
                        type="url"
                        placeholder="رابط آخر"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-semibold text-lg"
                >
                  {t('form.submit')}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default RegistrationForms;