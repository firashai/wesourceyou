import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Building, Camera, Mic } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t, isRTL } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-2000"></div>
      </div>

      <div className="relative container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Content */}
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-blue-600 via-teal-600 to-purple-600 bg-clip-text text-transparent">
              {t('hero.title')}
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
            {t('hero.subtitle')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link to="/companies" className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 font-semibold text-lg flex items-center justify-center space-x-2">
              <Building size={24} />
              <span>{t('hero.cta.company')}</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link to="/professionals" className="group px-8 py-4 bg-white border-2 border-gray-200 text-gray-800 rounded-xl hover:shadow-xl hover:border-blue-300 transform hover:-translate-y-1 transition-all duration-300 font-semibold text-lg flex items-center justify-center space-x-2">
              <Users size={24} />
              <span>{t('hero.cta.individual')}</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Feature Icons */}
          <div className="flex flex-wrap justify-center gap-8 mb-16">
            {[
              { icon: Camera, label: 'Photography' },
              { icon: Mic, label: 'Broadcasting' },
              { icon: Users, label: 'Networking' },
              { icon: Building, label: 'Enterprise' }
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center group">
                <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center group-hover:shadow-xl transform group-hover:scale-110 transition-all duration-300">
                  <item.icon size={28} className="text-blue-600" />
                </div>
                <span className="mt-2 text-sm font-medium text-gray-600">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            {[
              { value: '10,000+', label: t('stats.professionals') },
              { value: '1,500+', label: t('stats.companies') },
              { value: '25,000+', label: t('stats.projects') },
              { value: '60+', label: t('stats.countries') }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;