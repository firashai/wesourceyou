import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Individual, Company, MediaContent, Advertisement } from '../types';

interface AppContextType {
  // User Management
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  isAuthenticated: boolean;
  
  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchFilters: SearchFilters;
  setSearchFilters: (filters: SearchFilters) => void;
  
  // Data
  professionals: Individual[];
  companies: Company[];
  mediaContent: MediaContent[];
  advertisements: Advertisement[];
  
  // Actions
  registerUser: (userData: Partial<Individual | Company>) => Promise<void>;
  searchProfessionals: (query: string, filters: SearchFilters) => Individual[];
  searchCompanies: (query: string) => Company[];
  uploadContent: (content: Partial<MediaContent>) => Promise<void>;
}

interface SearchFilters {
  location?: string;
  mediaTypes?: string[];
  canTravel?: boolean;
  hasCamera?: boolean;
  hasAudioEquipment?: boolean;
  analysisSpecialty?: string[];
  minRating?: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Mock data for demonstration
const mockProfessionals: Individual[] = [
  {
    id: '1',
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    phone: '+971501234567',
    country: 'الإمارات العربية المتحدة',
    city: 'دبي',
    type: 'individual',
    createdAt: '2024-01-15',
    birthDate: '1990-05-15',
    mediaStartDate: '2015-01-01',
    hasCamera: true,
    cameraType: 'Canon EOS R5',
    hasAudioEquipment: true,
    audioEquipmentType: 'Rode Wireless GO II',
    canTravel: true,
    mediaTypes: ['correspondent', 'tv_photographer'],
    analysisSpecialty: ['middle_east', 'arabic'],
    socialMedia: {
      facebook: 'https://facebook.com/ahmed',
      twitter: 'https://twitter.com/ahmed',
      youtube: 'https://youtube.com/ahmed'
    },
    previousWork: ['تغطية أحداث COP28', 'مقابلات حصرية مع قادة الأعمال'],
    portfolio: ['https://example.com/work1', 'https://example.com/work2'],
    rating: 4.8,
    completedProjects: 45
  },
  {
    id: '2',
    name: 'فاطمة العلي',
    email: 'fatima@example.com',
    phone: '+966501234567',
    country: 'السعودية',
    city: 'الرياض',
    type: 'individual',
    createdAt: '2024-02-10',
    birthDate: '1988-08-22',
    mediaStartDate: '2012-03-01',
    hasCamera: true,
    cameraType: 'Sony FX6',
    hasAudioEquipment: true,
    audioEquipmentType: 'Sennheiser MKE 600',
    canTravel: true,
    mediaTypes: ['producer', 'editor'],
    socialMedia: {
      facebook: 'https://facebook.com/fatima',
      twitter: 'https://twitter.com/fatima'
    },
    previousWork: ['إنتاج وثائقيات اجتماعية', 'برامج تلفزيونية متنوعة'],
    portfolio: ['https://example.com/fatima1', 'https://example.com/fatima2'],
    rating: 4.9,
    completedProjects: 67
  },
  {
    id: '3',
    name: 'محمد الخالدي',
    email: 'mohammed@example.com',
    phone: '+20101234567',
    country: 'مصر',
    city: 'القاهرة',
    type: 'individual',
    createdAt: '2024-01-20',
    birthDate: '1985-12-10',
    mediaStartDate: '2010-06-01',
    hasCamera: false,
    hasAudioEquipment: true,
    audioEquipmentType: 'Blue Yeti Pro',
    canTravel: false,
    mediaTypes: ['analyst', 'voice_over'],
    analysisSpecialty: ['middle_east', 'arabic', 'european'],
    socialMedia: {
      twitter: 'https://twitter.com/mohammed',
      youtube: 'https://youtube.com/mohammed'
    },
    previousWork: ['تحليل الأحداث السياسية', 'التعليق الصوتي للوثائقيات'],
    portfolio: ['https://example.com/mohammed1'],
    rating: 4.7,
    completedProjects: 89
  }
];

const mockCompanies: Company[] = [
  {
    id: '1',
    name: 'شبكة الإمارات الإعلامية',
    email: 'info@uaemedia.com',
    phone: '+97143334444',
    country: 'الإمارات العربية المتحدة',
    city: 'أبوظبي',
    type: 'company',
    createdAt: '2024-01-01',
    website: 'https://uaemedia.com',
    requiredServices: ['correspondent', 'tv_photographer', 'editor'],
    description: 'شبكة إعلامية رائدة تغطي أخبار المنطقة والعالم',
    logo: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '2',
    name: 'مؤسسة الشرق الأوسط للإعلام',
    email: 'contact@memedia.com',
    phone: '+966112223333',
    country: 'السعودية',
    city: 'الرياض',
    type: 'company',
    createdAt: '2024-01-05',
    website: 'https://memedia.com',
    requiredServices: ['producer', 'analyst', 'translator'],
    description: 'مؤسسة إعلامية متخصصة في التحليل والترجمة',
    logo: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=200'
  }
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({});
  const [professionals] = useState<Individual[]>(mockProfessionals);
  const [companies] = useState<Company[]>(mockCompanies);
  const [mediaContent] = useState<MediaContent[]>([]);
  const [advertisements] = useState<Advertisement[]>([]);

  const isAuthenticated = currentUser !== null;

  const registerUser = async (userData: Partial<Individual | Company>): Promise<void> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser: User = {
      id: Date.now().toString(),
      name: userData.name || '',
      email: userData.email || '',
      phone: userData.phone || '',
      country: userData.country || '',
      city: userData.city || '',
      type: userData.type || 'individual',
      createdAt: new Date().toISOString(),
      ...userData
    } as User;

    setCurrentUser(newUser);
    console.log('User registered:', newUser);
  };

  const searchProfessionals = (query: string, filters: SearchFilters): Individual[] => {
    let results = professionals;

    // Text search
    if (query.trim()) {
      results = results.filter(prof => 
        prof.name.toLowerCase().includes(query.toLowerCase()) ||
        prof.city.toLowerCase().includes(query.toLowerCase()) ||
        prof.country.toLowerCase().includes(query.toLowerCase()) ||
        prof.mediaTypes.some(type => type.includes(query.toLowerCase()))
      );
    }

    // Apply filters
    if (filters.location) {
      results = results.filter(prof => 
        prof.city.includes(filters.location!) || 
        prof.country.includes(filters.location!)
      );
    }

    if (filters.mediaTypes && filters.mediaTypes.length > 0) {
      results = results.filter(prof => 
        prof.mediaTypes.some(type => filters.mediaTypes!.includes(type))
      );
    }

    if (filters.canTravel !== undefined) {
      results = results.filter(prof => prof.canTravel === filters.canTravel);
    }

    if (filters.hasCamera !== undefined) {
      results = results.filter(prof => prof.hasCamera === filters.hasCamera);
    }

    if (filters.hasAudioEquipment !== undefined) {
      results = results.filter(prof => prof.hasAudioEquipment === filters.hasAudioEquipment);
    }

    if (filters.minRating) {
      results = results.filter(prof => prof.rating >= filters.minRating!);
    }

    if (filters.analysisSpecialty && filters.analysisSpecialty.length > 0) {
      results = results.filter(prof => 
        prof.analysisSpecialty?.some(spec => filters.analysisSpecialty!.includes(spec))
      );
    }

    return results;
  };

  const searchCompanies = (query: string): Company[] => {
    if (!query.trim()) return companies;
    
    return companies.filter(company => 
      company.name.toLowerCase().includes(query.toLowerCase()) ||
      company.city.toLowerCase().includes(query.toLowerCase()) ||
      company.country.toLowerCase().includes(query.toLowerCase())
    );
  };

  const uploadContent = async (content: Partial<MediaContent>): Promise<void> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Content uploaded:', content);
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      isAuthenticated,
      searchQuery,
      setSearchQuery,
      searchFilters,
      setSearchFilters,
      professionals,
      companies,
      mediaContent,
      advertisements,
      registerUser,
      searchProfessionals,
      searchCompanies,
      uploadContent
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};