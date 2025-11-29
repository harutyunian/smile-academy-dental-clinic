export enum Language {
  AM = 'AM',
  EN = 'EN',
  RU = 'RU'
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Content {
  hero: {
    title: string;
    subtitle: string;
    stats: {
      label: string;
      value: string;
    }[];
    cta: string;
  };
  services: {
    title: string;
    subtitle: string;
    items: {
      title: string;
      description: string;
      icon: string;
    }[];
  };
  about: {
    title: string;
    subtitle: string;
    text: string[];
    features: string[];
  };
  gallery: {
    title: string;
    subtitle: string;
  };
  contact: {
    title: string;
    address: string;
    phone: string;
    button: string;
    email: string;
  };
  nav: {
    home: string;
    services: string;
    about: string;
    gallery: string;
    contact: string;
    book: string;
  };
}

export type Translations = Record<Language, Content>;