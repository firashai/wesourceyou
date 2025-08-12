import React from 'react';
import { Zap, Database, Scale, Search, Shield, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Features: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Zap,
      title: t('features.easy_access.title'),
      description: t('features.easy_access.desc'),
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Database,
      title: t('features.wide_database.title'),
      description: t('features.wide_database.desc'),
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: Scale,
      title: t('features.equal_opportunities.title'),
      description: t('features.equal_opportunities.desc'),
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Search,
      title: t('features.smart_search.title'),
      description: t('features.smart_search.desc'),
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Shield,
      title: 'أمان المحتوى',
      description: 'حماية الملكية الفكرية بنظام العلامات المائية والحصرية',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Globe,
      title: 'تغطية عالمية',
      description: 'شبكة عالمية من الصحفيين والشركات الإعلامية في كل القارات',
      color: 'from-green-500 to-green-600'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              {t('features.title')}
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            منصة شاملة تجمع أفضل المميزات للربط بين الصحفيين والشركات الإعلامية
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon size={32} className="text-white" />
              </div>
              
              <h3 className="text-xl font-bold mb-4 text-gray-800">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;