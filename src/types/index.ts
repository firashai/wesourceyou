export interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    country: string;
    city: string;
    type: 'individual' | 'company';
    createdAt: string;
  }
  
  export interface Individual extends User {
    type: 'individual';
    birthDate: string;
    mediaStartDate: string;
    hasCamera: boolean;
    cameraType?: string;
    hasAudioEquipment: boolean;
    audioEquipmentType?: string;
    canTravel: boolean;
    mediaTypes: MediaType[];
    analysisSpecialty?: AnalysisSpecialty[];
    socialMedia: {
      facebook?: string;
      twitter?: string;
      youtube?: string;
      other?: string;
    };
    previousWork: string[];
    portfolio: string[];
    rating: number;
    completedProjects: number;
  }
  
  export interface Company extends User {
    type: 'company';
    website?: string;
    requiredServices: MediaType[];
    description?: string;
    logo?: string;
  }
  
  export type MediaType = 
    | 'producer'
    | 'correspondent' 
    | 'tv_photographer'
    | 'photographer'
    | 'editor'
    | 'trainer'
    | 'graphic_designer'
    | 'media_lawyer'
    | 'voice_over'
    | 'translator'
    | 'analyst';
  
  export type AnalysisSpecialty = 
    | 'arabic'
    | 'kurdish'
    | 'persian'
    | 'middle_east'
    | 'european'
    | 'american'
    | 'other';
  
  export interface MediaContent {
    id: string;
    title: string;
    description: string;
    type: 'photo' | 'video' | 'audio';
    price: number;
    uploaderId: string;
    uploaderName: string;
    location: string;
    date: string;
    tags: string[];
    thumbnail: string;
    watermarkedPreview: string;
    isExclusive: boolean;
    views: number;
    downloads: number;
  }
  
  export interface Advertisement {
    id: string;
    title: string;
    description: string;
    image: string;
    link: string;
    position: 'header' | 'sidebar' | 'footer' | 'content';
    isActive: boolean;
    startDate: string;
    endDate: string;
  }
  
  export interface Language {
    code: string;
    name: string;
    rtl: boolean;
  }