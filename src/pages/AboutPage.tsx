import React from 'react';
import { Target, Eye, Globe, Users, Award, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: Target,
      title: 'مهمتنا',
      description: 'ربط المحترفين الإعلاميين بالمؤسسات، مقدمة حلول فعالة وشفافة وقابلة للوصول. نسعى لتوفير فرص متكافئة للطرفين.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Eye,
      title: 'رؤيتنا',
      description: 'عالم حيث يمتلك المحترفون الإعلاميون، بغض النظر عن الموقع، الفرص التي تتناسب مع خبراتهم.',
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: Globe,
      title: 'التغطية العالمية',
      description: 'خدماتنا غير محدودة جغرافياً، حيث نوفر حلولاً مهنية للإعلاميين والمؤسسات في أي مكان حول العالم.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Users,
      title: 'التواصل المباشر',
      description: 'تتيح المنصة تواصلاً مباشراً بين الإعلاميين والمؤسسات، مما يسهل الوصول إلى الفرص دون وسطاء.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Award,
      title: 'معايير الجودة',
      description: 'يتيح لأصحاب العمل تقييم الإعلاميين بناءً على جودة أعمالهم، مما يعزز مصداقية المنصة.',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Zap,
      title: 'الفرص المتساوية',
      description: 'توفر فرصاً متساوية للإعلاميين من مختلف المستويات، سواء كانوا محترفين أو خريجين جدد.',
      color: 'from-green-500 to-green-600'
    }
  ];

  const stats = [
    { value: '10,000+', label: 'محترف إعلامي' },
    { value: '1,500+', label: 'شركة إعلامية' },
    { value: '25,000+', label: 'مشروع مكتمل' },
    { value: '60+', label: 'دولة' }
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-teal-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                من نحن
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              منصتك الشاملة للربط بين الصحفيين والشركات الإعلامية حول العالم. 
              في عالم الإعلام سريع التغير، نوفر لك حلاً متكاملاً للبحث عن المتخصصين في القطاع الإعلامي.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">قيمنا ومبادئنا</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نؤمن بقوة الإعلام في تشكيل المجتمعات ونسعى لتمكين المحترفين من تحقيق أهدافهم
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon size={32} className="text-white" />
                </div>
                
                <h3 className="text-xl font-bold mb-4 text-gray-800">
                  {value.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-white">أرقامنا تتحدث</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              نفخر بالثقة التي وضعها فينا المحترفون والشركات حول العالم
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-blue-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">كيف نعمل؟</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* For Companies */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">للشركات</h3>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">أنشئ حسابك</h4>
                    <p className="text-gray-600">قم بإنشاء حساب على المنصة وابدأ في عرض فرص العمل المتاحة</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">ابحث عن المحترفين</h4>
                    <p className="text-gray-600">استخدم نظام البحث الذكي للعثور على المهنيين المناسبين لاحتياجاتك</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">احجز طلبك</h4>
                    <p className="text-gray-600">تواصل مع المحترف المناسب واحجز الخدمة مباشرة عبر المنصة</p>
                  </div>
                </div>
              </div>
            </div>

            {/* For Individuals */}
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Award size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">للأفراد</h3>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">أنشئ حسابك</h4>
                    <p className="text-gray-600">قم بإنشاء حسابك وأضف بياناتك الشخصية وأعمالك السابقة</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">اعرض خدماتك</h4>
                    <p className="text-gray-600">احصل على لوحة تحكم لعرض خدماتك وتقديم عروضك للشركات</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">احصل على تقييمك</h4>
                    <p className="text-gray-600">اعمل على المشاريع واحصل على تقييمات لتعزيز مكانتك في المنصة</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-800">
            انضم إلى مجتمع WeSourceYou اليوم
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            ابدأ رحلتك في عالم الإعلام الرقمي وتواصل مع أفضل المحترفين والشركات
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-semibold text-lg">
              للشركات - ابدأ الآن
            </button>
            <button className="px-8 py-4 bg-white border-2 border-gray-300 text-gray-800 rounded-lg hover:shadow-lg hover:border-blue-300 transform hover:-translate-y-0.5 transition-all duration-200 font-semibold text-lg">
              للأفراد - انضم إلينا
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;