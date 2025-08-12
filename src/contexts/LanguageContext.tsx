import React, { createContext, useContext, useState, useEffect } from 'react';

interface LanguageContextType {
  currentLanguage: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const languages = {
  ar: { name: 'العربية', rtl: true },
  en: { name: 'English', rtl: false },
  fr: { name: 'Français', rtl: false },
  de: { name: 'Deutsch', rtl: false },
  es: { name: 'Español', rtl: false }
};

const translations: Record<string, Record<string, string>> = {
  ar: {
    'site.title': 'WeSourceYou',
    'site.tagline': 'منصتك الشاملة للربط بين الصحفيين والشركات الإعلامية حول العالم',
    'nav.home': 'الرئيسية',
    'nav.professionals': 'المحترفون',
    'nav.companies': 'الشركات',
    'nav.marketplace': 'السوق',
    'nav.about': 'من نحن',
    'nav.contact': 'اتصل بنا',
    'nav.login': 'تسجيل الدخول',
    'nav.register': 'إنشاء حساب',
    'hero.title': 'اكتشف أفضل المواهب الإعلامية',
    'hero.subtitle': 'تواصل مع صحفيين ومحترفين إعلاميين من حول العالم. ابحث عن المراسلين والمصورين والمحررين والمحللين المناسبين لمشاريعك',
    'hero.cta.company': 'للشركات',
    'hero.cta.individual': 'للأفراد',
    'features.title': 'لماذا WeSourceYou؟',
    'features.easy_access.title': 'سهولة الوصول',
    'features.easy_access.desc': 'تواصل مباشر وسريع بين الصحفيين والمؤسسات الإعلامية',
    'features.wide_database.title': 'قاعدة بيانات واسعة',
    'features.wide_database.desc': 'محترفون من مختلف التخصصات الإعلامية حول العالم',
    'features.equal_opportunities.title': 'فرص متكافئة',
    'features.equal_opportunities.desc': 'بيئة عمل عادلة بعيدة عن البيروقراطية والمحسوبيات',
    'features.smart_search.title': 'بحث ذكي',
    'features.smart_search.desc': 'العثور على المواهب المناسبة بناءً على الموقع والمهارات',
    'stats.professionals': 'محترف إعلامي',
    'stats.companies': 'شركة إعلامية',
    'stats.projects': 'مشروع مكتمل',
    'stats.countries': 'دولة',
    'marketplace.title': 'سوق المحتوى الإعلامي',
    'marketplace.subtitle': 'اشترِ واعرض المحتوى الإعلامي الحصري',
    'register.company.title': 'تسجيل شركة',
    'register.individual.title': 'تسجيل فردي',
    'form.name': 'الاسم',
    'form.email': 'البريد الإلكتروني',
    'form.phone': 'رقم الهاتف',
    'form.country': 'الدولة',
    'form.city': 'المدينة',
    'form.website': 'الموقع الإلكتروني',
    'form.submit': 'إنشاء حساب',
    'footer.about': 'من نحن',
    'footer.mission': 'مهمتنا ربط المحترفين الإعلاميين بالمؤسسات، مقدمة حلول فعالة وشفافة',
    'footer.services': 'خدماتنا',
    'footer.professionals': 'للمحترفين',
    'footer.companies': 'للشركات',
    'footer.marketplace': 'سوق المحتوى',
    'footer.support': 'الدعم',
    'footer.contact': 'اتصل بنا',
    'footer.help': 'المساعدة',
    'footer.terms': 'الشروط والأحكام',
    'footer.privacy': 'سياسة الخصوصية'
  },
  en: {
    'site.title': 'WeSourceYou',
    'site.tagline': 'Your comprehensive platform connecting journalists and media companies worldwide',
    'nav.home': 'Home',
    'nav.professionals': 'Professionals',
    'nav.companies': 'Companies',
    'nav.marketplace': 'Marketplace',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.login': 'Login',
    'nav.register': 'Register',
    'hero.title': 'Discover Top Media Talent',
    'hero.subtitle': 'Connect with journalists and media professionals from around the world. Find the right correspondents, photographers, editors, and analysts for your projects',
    'hero.cta.company': 'For Companies',
    'hero.cta.individual': 'For Individuals',
    'features.title': 'Why WeSourceYou?',
    'features.easy_access.title': 'Easy Access',
    'features.easy_access.desc': 'Direct and fast communication between journalists and media institutions',
    'features.wide_database.title': 'Wide Database',
    'features.wide_database.desc': 'Professionals from various media specializations worldwide',
    'features.equal_opportunities.title': 'Equal Opportunities',
    'features.equal_opportunities.desc': 'Fair work environment away from bureaucracy and favoritism',
    'features.smart_search.title': 'Smart Search',
    'features.smart_search.desc': 'Find suitable talent based on location and skills',
    'stats.professionals': 'Media Professionals',
    'stats.companies': 'Media Companies',
    'stats.projects': 'Completed Projects',
    'stats.countries': 'Countries',
    'marketplace.title': 'Media Content Marketplace',
    'marketplace.subtitle': 'Buy and showcase exclusive media content',
    'register.company.title': 'Company Registration',
    'register.individual.title': 'Individual Registration',
    'form.name': 'Name',
    'form.email': 'Email',
    'form.phone': 'Phone',
    'form.country': 'Country',
    'form.city': 'City',
    'form.website': 'Website',
    'form.submit': 'Create Account',
    'footer.about': 'About Us',
    'footer.mission': 'Our mission is to connect media professionals with institutions, providing effective and transparent solutions',
    'footer.services': 'Services',
    'footer.professionals': 'For Professionals',
    'footer.companies': 'For Companies',
    'footer.marketplace': 'Content Marketplace',
    'footer.support': 'Support',
    'footer.contact': 'Contact Us',
    'footer.help': 'Help',
    'footer.terms': 'Terms & Conditions',
    'footer.privacy': 'Privacy Policy'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('ar');

  const setLanguage = (lang: string) => {
    setCurrentLanguage(lang);
    localStorage.setItem('language', lang);
    document.documentElement.dir = languages[lang as keyof typeof languages]?.rtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  const t = (key: string): string => {
    return translations[currentLanguage]?.[key] || key;
  };

  const isRTL = languages[currentLanguage as keyof typeof languages]?.rtl || false;

  useEffect(() => {
    const savedLang = localStorage.getItem('language') || 'ar';
    setLanguage(savedLang);
  }, []);

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};