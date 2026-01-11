
export type Language = 'en' | 'hi';

export interface ServiceItem {
  id: string;
  icon: string;
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
}

export interface Translation {
  [key: string]: {
    en: string;
    hi: string;
  };
}
