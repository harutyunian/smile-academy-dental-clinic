import { Language, Translations } from './types';

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/smileacademy.dentalclinic',
  booking: 'https://n1368379.alteg.io',
  phone: '095 095 009',
  phoneFormatted: '+374 95 095 009',
  address: 'Khorenatsi 12, Yerevan',
  email: 'info@smileacademy.am'
};

export const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000',
  about: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=1200',
  gallery: [
    'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1629909615184-74f495363b63?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1588776813186-6f3b062534f3?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1600170486025-6cd603c4f744?auto=format&fit=crop&q=80&w=600'
  ]
};

export const TRANSLATIONS: Translations = {
  [Language.AM]: {
    nav: {
      home: 'Գլխավոր',
      services: 'Ծառայություններ',
      about: 'Մեր մասին',
      gallery: 'Նկարներ',
      contact: 'Կապ',
      book: 'Ամրագրել'
    },
    hero: {
      title: 'Կատարյալ Ժպիտի Ակադեմիա',
      subtitle: 'Պրոֆեսիոնալ ստոմատոլոգիա և անհատական մոտեցում յուրաքանչյուր այցելուին',
      stats: [
        { label: 'Տարվա Փորձ', value: '5+' },
        { label: 'Երջանիկ Այցելուներ', value: '1k+' },
        { label: 'Մասնագետներ', value: '10+' }
      ],
      cta: 'Գրանցվել Այցի'
    },
    services: {
      title: 'Մեր Ծառայությունները',
      subtitle: 'Բարձրորակ Բուժում',
      items: [
        { title: 'Ատամների Սպիտակեցում', description: 'Պրոֆեսիոնալ սպիտակեցում անվտանգ նյութերով և երաշխավորված արդյունքով', icon: 'Sparkles' },
        { title: 'Կերամիկական Վինիրներ', description: 'Հոլիվուդյան ժպիտ նորագույն կերամիկական վինիրների օգնությամբ', icon: 'Smile' },
        { title: 'Իմպլանտացիա', description: 'Բացակայող ատամների վերականգնում պրեմիում դասի իմպլանտներով', icon: 'Zap' },
        { title: 'Թերապևտիկ Բուժում', description: 'Ատամների կարիեսի և արմատախողովակների անցավ բուժում', icon: 'Stethoscope' },
        { title: 'Օրթոդոնտիա', description: 'Ատամնաշարի ուղղում բրեկետներով և էլայներներով', icon: 'Move' },
        { title: 'Մանկական Ստոմատոլոգիա', description: 'Հատուկ հոգեբանական և մասնագիտական մոտեցում փոքրիկներին', icon: 'Heart' },
      ]
    },
    about: {
      title: 'Մեր Կլինիկայի Մասին',
      subtitle: 'Ժամանակակից Մոտեցում',
      text: [
        'Smile Academy-ն առաջարկում է բարձրորակ ստոմատոլոգիական ծառայություններ Երևանի սրտում: Մենք համատեղում ենք փորձը և նորագույն տեխնոլոգիաները:',
        'Մեր թիմը բաղկացած է բարձր որակավորում ունեցող մասնագետներից, ովքեր անընդհատ վերապատրաստվում են արտերկրում:'
      ],
      features: ['Նորագույն սարքավորումներ', 'Փորձառու բժիշկներ', 'Ստերիլիզացիայի բարձր չափանիշներ']
    },
    gallery: {
      title: 'Մեր Աշխատանքները',
      subtitle: 'Պացիենտների Ժպիտները'
    },
    contact: {
      title: 'Կապ Մեզ Հետ',
      address: 'Խորենացի 12, Երևան',
      phone: '+374 95 095 009',
      email: 'info@smileacademy.am',
      button: 'Զանգահարել Հիմա'
    }
  },
  [Language.EN]: {
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About Us',
      gallery: 'Gallery',
      contact: 'Contact',
      book: 'Book Now'
    },
    hero: {
      title: 'Academy of Perfect Smiles',
      subtitle: 'Professional dental care with a personal touch for every patient',
      stats: [
        { label: 'Years Experience', value: '5+' },
        { label: 'Happy Patients', value: '1k+' },
        { label: 'Specialists', value: '10+' }
      ],
      cta: 'Book Appointment'
    },
    services: {
      title: 'Our Services',
      subtitle: 'High Quality Treatment',
      items: [
        { title: 'Teeth Whitening', description: 'Professional whitening with safe materials and guaranteed results', icon: 'Sparkles' },
        { title: 'Ceramic Veneers', description: 'Hollywood smile creation with advanced ceramic veneers', icon: 'Smile' },
        { title: 'Implantation', description: 'Restoration of missing teeth with premium implants', icon: 'Zap' },
        { title: 'Therapeutic Care', description: 'Painless treatment of caries and root canals', icon: 'Stethoscope' },
        { title: 'Orthodontics', description: 'Teeth alignment using braces and clear aligners', icon: 'Move' },
        { title: 'Pediatric Dentistry', description: 'Special psychological and professional approach for children', icon: 'Heart' },
      ]
    },
    about: {
      title: 'About Our Clinic',
      subtitle: 'Modern Approach',
      text: [
        'Smile Academy offers high-quality dental services in the heart of Yerevan. We combine experience with the latest technologies.',
        'Our team consists of highly qualified specialists who regularly train abroad to bring the best practices to our patients.'
      ],
      features: ['Latest Equipment', 'Experienced Doctors', 'High Sterilization Standards']
    },
    gallery: {
      title: 'Our Works',
      subtitle: 'Patient Smiles'
    },
    contact: {
      title: 'Contact Us',
      address: 'Khorenatsi 12, Yerevan',
      phone: '+374 95 095 009',
      email: 'info@smileacademy.am',
      button: 'Call Now'
    }
  },
  [Language.RU]: {
    nav: {
      home: 'Главная',
      services: 'Услуги',
      about: 'О нас',
      gallery: 'Галерея',
      contact: 'Контакты',
      book: 'Записаться'
    },
    hero: {
      title: 'Академия Идеальной Улыбки',
      subtitle: 'Профессиональная стоматология и индивидуальный подход к каждому пациенту',
      stats: [
        { label: 'Лет Опыта', value: '5+' },
        { label: 'Счастливых Пациентов', value: '1k+' },
        { label: 'Специалистов', value: '10+' }
      ],
      cta: 'Записаться на Прием'
    },
    services: {
      title: 'Наши Услуги',
      subtitle: 'Качественное Лечение',
      items: [
        { title: 'Отбеливание', description: 'Профессиональное отбеливание безопасными материалами', icon: 'Sparkles' },
        { title: 'Керамические Виниры', description: 'Создание голливудской улыбки с помощью виниров', icon: 'Smile' },
        { title: 'Имплантация', description: 'Восстановление отсутствующих зубов премиум имплантами', icon: 'Zap' },
        { title: 'Терапия', description: 'Безболезненное лечение кариеса и корневых каналов', icon: 'Stethoscope' },
        { title: 'Ортодонтия', description: 'Выравнивание зубов брекетами и элайнерами', icon: 'Move' },
        { title: 'Детская Стоматология', description: 'Особый подход к маленьким пациентам', icon: 'Heart' },
      ]
    },
    about: {
      title: 'О Нашей Клинике',
      subtitle: 'Современный Подход',
      text: [
        'Smile Academy предлагает высококачественные стоматологические услуги в центре Еревана. Мы сочетаем опыт с новейшими технологиями.',
        'Наша команда состоит из высококвалифицированных специалистов, регулярно проходящих обучение за рубежом.'
      ],
      features: ['Новейшее Оборудование', 'Опытные Врачи', 'Высокие Стандарты Стерилизации']
    },
    gallery: {
      title: 'Наши Работы',
      subtitle: 'Улыбки Пациентов'
    },
    contact: {
      title: 'Свяжитесь с Нами',
      address: 'Хоренаци 12, Ереван',
      phone: '+374 95 095 009',
      email: 'info@smileacademy.am',
      button: 'Позвонить'
    }
  }
};