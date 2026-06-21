const body = document.body;
const header = document.querySelector('.site-header');
const progressBar = document.querySelector('.site-progress span');
const hero = document.querySelector('.hero');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
const navLinks = Array.from(document.querySelectorAll('.main-nav a'));
const revealItems = document.querySelectorAll('.reveal');
const yearEl = document.getElementById('year');
const form = document.getElementById('leadForm');
const filterButtons = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('.project-card');
const statNumbers = document.querySelectorAll('.stat-number');
const langToggle = document.getElementById('langToggle');
const themeToggle = document.getElementById('themeToggle');
const floatingWhatsapp = document.querySelector('.floating-whatsapp');
const contactSection = document.getElementById('contact');
const portfolioSection = document.getElementById('portfolio');
const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
const lightbox = document.getElementById('projectLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
const lightboxClose = document.querySelector('[data-lightbox-close]');
const lightboxPrev = document.querySelector('[data-lightbox-prev]');
const lightboxNext = document.querySelector('[data-lightbox-next]');

const whatsappNumber = '201000019616';
const languageStorageKey = 'oplus-language';
const themeStorageKey = 'oplus-theme';
const supportedLanguages = ['ar', 'en'];
const supportedThemes = ['dark', 'light'];
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const heroMotionEnabled =
  document.documentElement.dataset.motion === 'on' ||
  (document.documentElement.dataset.motion !== 'off' && !reducedMotionQuery.matches);
const heroSlideInterval = 5500;
let activeHeroSlideIndex = 0;

function setHeroSlide(index) {
  heroSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle('is-active', slideIndex === index);
  });
}

if (heroSlides.length) {
  heroSlides.forEach((slide) => {
    const preload = new Image();
    preload.src = slide.currentSrc || slide.src;
  });
  setHeroSlide(0);
}

if (heroSlides.length > 1 && heroMotionEnabled) {
  setInterval(() => {
    const next = (activeHeroSlideIndex + 1) % heroSlides.length;
    activeHeroSlideIndex = next;
    setHeroSlide(activeHeroSlideIndex);
  }, heroSlideInterval);
}

function readStoredLanguage() {
  try {
    return localStorage.getItem(languageStorageKey);
  } catch (error) {
    return null;
  }
}

function writeStoredLanguage(language) {
  try {
    localStorage.setItem(languageStorageKey, language);
  } catch (error) {
    // Browsers can block storage in strict privacy modes; the page still works.
  }
}

function readStoredTheme() {
  try {
    return localStorage.getItem(themeStorageKey);
  } catch (error) {
    return null;
  }
}

function writeStoredTheme(theme) {
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch (error) {
    // Browsers can block storage in strict privacy modes; the page still works.
  }
}

const urlParams = new URLSearchParams(window.location.search);
const requestedLanguage = urlParams.get('lang');
const requestedTheme = urlParams.get('theme');
const storedLanguage = readStoredLanguage();
const storedTheme = readStoredTheme();
let currentLanguage = supportedLanguages.includes(requestedLanguage)
  ? requestedLanguage
  : supportedLanguages.includes(storedLanguage)
    ? storedLanguage
    : 'en';
let currentTheme = supportedThemes.includes(requestedTheme)
  ? requestedTheme
  : supportedThemes.includes(storedTheme)
    ? storedTheme
    : document.documentElement.dataset.theme || 'light';
let lightboxItems = [];
let activeLightboxIndex = 0;
let lastFocusedElement = null;

const translations = {
  ar: {
    pageTitle: 'Oplus | تصميم وتنفيذ ديكورات داخلية',
    metaDescription: 'Oplus شركة متخصصة في تصميم وتنفيذ الديكورات الداخلية للشقق السكنية والمكاتب والمشاريع التجارية.',
    brandName: 'Oplus',
    brandTagline: 'Interior Design & Fit-Out',
    navAbout: 'عن الشركة',
    navServices: 'الخدمات',
    navPortfolio: 'أعمالنا',
    navProcess: 'الخطوات',
    navContact: 'تواصل',
    instagram: 'إنستجرام',
    themeToggle: 'تبديل الوضع البصري',
    themeToLight: 'تفعيل الوضع الفاتح',
    themeToDark: 'تفعيل الوضع الداكن',
    lightboxOpen: 'فتح الصورة',
    lightboxClose: 'إغلاق المعرض',
    lightboxPrev: 'الصورة السابقة',
    lightboxNext: 'الصورة التالية',
    eyebrow: 'تصميم / تنفيذ / مقاولات',
    heroStatement: 'تصميم وتنفيذ ديكورات داخلية للشقق والمكاتب والمشاريع التجارية.',
    heroLead: 'نقدم حلولًا تصميمية مبتكرة تجمع بين الجمال العملي والاستغلال الأمثل للمساحات، مع تنفيذ احترافي يضيف قيمة حقيقية للمكان.',
    bookConsultation: 'احجز استشارة',
    viewWork: 'شاهد الأعمال',
    proofLabelDesign: 'اتجاه التصميم',
    proofLabelExecution: 'تنفيذ الموقع',
    proofLabelValue: 'قيمة مستقبلية',
    proofDesign: 'حلول تصميمية مبتكرة وعملية',
    proofExecution: 'تنفيذ مطابق للتصميمات المعتمدة',
    proofValue: 'قيمة حقيقية للمكان واحتياجاته المستقبلية',
    stripArchitecture: 'تصميم معماري داخلي',
    stripExecution: 'تنفيذ داخلي',
    stripMaterials: 'اختيار الخامات',
    stripSpace: 'استغلال المساحات',
    aboutKicker: 'عن Oplus',
    aboutTitle: 'نصمم مساحات عصرية ووظيفية تضيف قيمة حقيقية للمكان.',
    aboutCopy1: 'Oplus شركة متخصصة في تصميم وتنفيذ الديكورات الداخلية للشقق السكنية والمكاتب والمشاريع التجارية، نعمل على تقديم حلول تصميمية مبتكرة تجمع بين الجمال العملي والاستغلال الأمثل للمساحات.',
    aboutCopy2: 'نلتزم بأعلى معايير الجودة في التنفيذ مع الحرص على مطابقة الأعمال للتصميمات المعتمدة باحترافية. هدفنا هو تحقيق رضا العميل من خلال تقديم حلول عصرية ووظيفية تضيف قيمة حقيقية للمكان وتلبي احتياجاته الحالية والمستقبلية.',
    signatureResidential: 'سكني',
    signatureCommercial: 'تجاري',
    signatureExterior: 'خارجي',
    impactKicker: 'خبرة وأرقام',
    impactTitle: 'خبرة تنفيذ حقيقية تظهر في التفاصيل قبل الصور.',
    impactIntro: 'الأرقام هنا هدفها توضيح حجم الخبرة والثقة: مشاريع منفذة، سنوات عمل، وقطاعات نخدمها من أول التصميم حتى التسليم.',
    impactProjectsLabel: 'مشروع منفذ',
    impactProjectsText: 'خبرة عملية في شقق ومكاتب ومساحات تجارية.',
    impactYearsLabel: 'سنوات خبرة',
    impactYearsText: 'تراكم في التصميم، التشطيب، وإدارة تفاصيل الموقع.',
    impactSectorsLabel: 'قطاعات عمل',
    impactSectorsText: 'سكني، إداري، وتجاري بنفس مستوى العناية.',
    servicesKicker: 'خدماتنا',
    servicesTitle: 'حلول متكاملة من أول التصور لحد آخر لمسة.',
    servicesIntro: 'كل خدمة مصممة لتقليل التعقيد على العميل، وضمان أن التصميم والتنفيذ يتحركان في اتجاه واحد.',
    service1Title: 'تصميم داخلي',
    service1Text: 'توزيع مساحات، مود بورد، اختيار ألوان وخامات، وتصور متكامل لهوية المكان.',
    service2Title: 'تنفيذ وتشطيبات',
    service2Text: 'تنفيذ الأعمال بدقة واحترافية مع الالتزام بالتصميمات المعتمدة ومعايير الجودة.',
    service3Title: 'إدارة المشروع',
    service3Text: 'تنسيق البنود وفرق العمل ومتابعة الموقع لضمان تسليم منظم وواضح للعميل.',
    service4Title: 'مشاريع تجارية',
    service4Text: 'حلول تصميم وتنفيذ للمكاتب والمحلات والمشاريع التجارية بما يخدم الهوية والاستخدام.',
    service5Title: 'تفاصيل وخامات',
    service5Text: 'اختيار خامات، إضاءة، حوائط، أرضيات، وأعمال خشبية بما يخدم النتيجة النهائية.',
    service6Title: 'إشراف وتسليم',
    service6Text: 'متابعة جودة ومراجعة بنود وحل تفاصيل الموقع قبل التسليم النهائي للعميل.',
    portfolioKicker: 'أعمالنا',
    portfolioTitle: 'مشاريع منفذة توضح جودة التشطيب وقوة التفاصيل.',
    portfolioIntro: 'مساحة مخصصة لعرض الأعمال السابقة حسب نوع المشروع، بحيث يرى العميل الصور والتفاصيل المهمة بسرعة قبل التواصل.',
    filterAll: 'الكل',
    filterLiving: 'ريسبشن',
    filterKitchen: 'مطابخ',
    filterBedroom: 'غرف نوم',
    filterBathroom: 'حمامات',
    filterExterior: 'خارجي',
    filterDetails: 'تفاصيل',
    categoryLiving: 'ريسبشن',
    categoryKitchen: 'مطابخ',
    categoryBathroom: 'حمامات',
    categoryDetails: 'تفاصيل',
    categoryBedroom: 'غرفة نوم',
    categoryExterior: 'خارجي',
    categoryFinishing: 'تشطيب',
    project1Title: 'ريسبشن فاخر بتفاصيل متوازنة',
    project1Text: 'توزيع واسع، خامات هادئة، وإضاءة تخدم الإحساس العام للمكان.',
    project2Title: 'مطبخ حديث بتفاصيل عملية',
    project3Title: 'تفاصيل حمام وإضاءة',
    project4Title: 'غرفة نوم بخامات هادئة',
    project5Title: 'مساحة خارجية ومسبح',
    project6Title: 'غرفة طعام بتفاصيل معدنية',
    project6Text: 'إضاءة، تقسيمات، وخامات نهائية ترفع قيمة التجربة.',
    project7Title: 'صالون كلاسيك بإضاءة دافئة',
    project8Title: 'مطبخ فاتح بتوزيع عملي',
    project9Title: 'حمام فاخر بتفاصيل ذهبية',
    project10Title: 'غرفة نوم بلوح خلفي مميز',
    project11Title: 'إضاءة وممرات داخلية',
    project12Title: 'ممر خارجي بتنسيق أخضر',
    processKicker: 'طريقة العمل',
    processTitle: 'رحلة واضحة للعميل من أول مكالمة لحد التسليم.',
    process1Title: 'فهم المشروع',
    process1Text: 'نحدد نوع المساحة، احتياجات العميل، الميزانية المتوقعة، وأسلوب التصميم المناسب.',
    process2Title: 'التصميم والتصور',
    process2Text: 'نحوّل الأفكار إلى اتجاه بصري واضح يساعد العميل على تخيل النتيجة قبل التنفيذ.',
    process3Title: 'تجهيز التنفيذ',
    process3Text: 'مراجعة البنود والخامات وتنسيق التوريدات وفريق العمل لضمان بداية منظمة.',
    process4Title: 'إدارة الموقع',
    process4Text: 'متابعة مراحل التنفيذ، ضبط الجودة، ومعالجة التفاصيل اليومية داخل المشروع.',
    process5Title: 'التسليم النهائي',
    process5Text: 'مراجعة التشطيبات، اللمسات النهائية، وتسليم مساحة جاهزة للاستخدام.',
    whyKicker: 'لماذا Oplus؟',
    whyTitle: 'لأن العميل لا يحتاج مقاول فقط؛ يحتاج شريك يفهم التصميم والتنفيذ معًا.',
    why1Title: 'تناسق بين التصميم والموقع',
    why1Text: 'القرارات التصميمية لا تكون منفصلة عن التنفيذ، مما يقلل التعديلات والمفاجآت.',
    why2Title: 'تفاصيل فاخرة بدون ازدحام',
    why2Text: 'لغة بصرية نظيفة، خامات مختارة، وتفاصيل محسوبة بدل العشوائية.',
    why3Title: 'تجربة عميل أوضح',
    why3Text: 'أقسام الصفحة والـCTA مصممة لتحويل الزائر من متفرج إلى عميل محتمل.',
    contactKicker: 'ابدأ مشروعك',
    contactTitle: 'احجز استشارة وخلّي أول خطوة واضحة.',
    contactIntro: 'املأ البيانات وسيتم تجهيز رسالة واتساب تلقائيًا بالتفاصيل الأساسية للمشروع.',
    mobile: 'موبايل',
    secondPhone: 'رقم إضافي',
    formName: 'الاسم',
    formNamePlaceholder: 'اكتب اسمك',
    formPhone: 'رقم الهاتف',
    formPhonePlaceholder: '010...',
    formProject: 'نوع المشروع',
    formProjectPlaceholder: 'اختر نوع المشروع',
    projectOption1: 'شقة / فيلا',
    projectOption2: 'مكتب / عيادة / محل',
    projectOption3: 'تصميم داخلي فقط',
    projectOption4: 'تشطيب وتنفيذ كامل',
    projectOption5: 'استشارة مبدئية',
    formMessage: 'تفاصيل سريعة',
    formMessagePlaceholder: 'مثال: مساحة المشروع، الموقع، المرحلة الحالية...',
    sendWhatsapp: 'إرسال على واتساب',
    rights: 'جميع الحقوق محفوظة.',
    backTop: 'العودة للأعلى',
    whatsapp: 'واتساب',
    whatsappIntro: 'مرحبًا Oplus، محتاج استشارة بخصوص مشروع تصميم / تنفيذ ديكور داخلي.',
    whatsappName: 'الاسم',
    whatsappPhone: 'رقم الهاتف',
    whatsappProject: 'نوع المشروع',
    whatsappDetails: 'التفاصيل',
    fallbackName: 'عميل جديد',
    fallbackUnknown: 'غير محدد',
    fallbackNoDetails: 'لا يوجد تفاصيل إضافية'
  },
  en: {
    pageTitle: 'Oplus | Interior Design & Fit-Out',
    metaDescription: 'Oplus specializes in interior design and execution for residential apartments, offices, and commercial projects.',
    brandName: 'Oplus',
    brandTagline: 'Interior Design & Fit-Out',
    navAbout: 'About',
    navServices: 'Services',
    navPortfolio: 'Our Work',
    navProcess: 'Process',
    navContact: 'Contact',
    instagram: 'Instagram',
    themeToggle: 'Toggle visual mode',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    lightboxOpen: 'Open image',
    lightboxClose: 'Close gallery',
    lightboxPrev: 'Previous image',
    lightboxNext: 'Next image',
    eyebrow: 'Design / Fit-Out / Contracting',
    heroStatement: 'Interior design and execution for apartments, offices, and commercial projects.',
    heroLead: 'We deliver innovative design solutions that combine practical beauty with optimal use of space, backed by professional execution that adds real value.',
    bookConsultation: 'Book Consultation',
    viewWork: 'View Work',
    proofLabelDesign: 'Design Direction',
    proofLabelExecution: 'Site Execution',
    proofLabelValue: 'Future Value',
    proofDesign: 'Innovative and practical design solutions',
    proofExecution: 'Execution aligned with approved designs',
    proofValue: 'Real value for current and future needs',
    stripArchitecture: 'Interior Architecture',
    stripExecution: 'Interior Execution',
    stripMaterials: 'Material Selection',
    stripSpace: 'Space Optimization',
    aboutKicker: 'About Oplus',
    aboutTitle: 'We design modern, functional spaces that add real value.',
    aboutCopy1: 'Oplus specializes in designing and executing interiors for residential apartments, offices, and commercial projects. We provide innovative design solutions that combine practical beauty with optimal use of space.',
    aboutCopy2: 'We follow high execution standards while ensuring that the delivered work matches the approved designs professionally. Our goal is client satisfaction through modern, functional solutions that add real value and meet current and future needs.',
    signatureResidential: 'Residential',
    signatureCommercial: 'Commercial',
    signatureExterior: 'Exterior',
    impactKicker: 'Experience In Numbers',
    impactTitle: 'Real execution experience that shows before the photos do.',
    impactIntro: 'These numbers frame the trust behind the work: completed projects, years in the field, and sectors served from design to handover.',
    impactProjectsLabel: 'Completed projects',
    impactProjectsText: 'Practical experience across homes, offices, and commercial spaces.',
    impactYearsLabel: 'Years of experience',
    impactYearsText: 'Accumulated know-how in design, finishing, and site detail management.',
    impactSectorsLabel: 'Project sectors',
    impactSectorsText: 'Residential, administrative, and commercial with the same level of care.',
    servicesKicker: 'Services',
    servicesTitle: 'Integrated solutions from concept to final detail.',
    servicesIntro: 'Every service is built to reduce complexity and keep design and execution moving in one clear direction.',
    service1Title: 'Interior Design',
    service1Text: 'Space planning, mood boards, color and material selection, and a complete visual direction for the space.',
    service2Title: 'Fit-Out Execution',
    service2Text: 'Precise and professional execution while following approved designs and quality standards.',
    service3Title: 'Project Management',
    service3Text: 'Coordinating scopes, teams, and site progress to ensure organized, transparent delivery.',
    service4Title: 'Commercial Projects',
    service4Text: 'Design and execution solutions for offices, stores, and commercial spaces that support identity and usability.',
    service5Title: 'Materials & Details',
    service5Text: 'Material, lighting, wall, flooring, and woodwork selections that serve the final result.',
    service6Title: 'Supervision & Handover',
    service6Text: 'Quality follow-up, scope review, and site detail resolution before final handover.',
    portfolioKicker: 'Our Work',
    portfolioTitle: 'Completed projects that show finish quality and detail strength.',
    portfolioIntro: 'A dedicated space for previous work, filtered by project type so clients can scan images and key details before contacting the team.',
    filterAll: 'All',
    filterLiving: 'Living',
    filterKitchen: 'Kitchens',
    filterBedroom: 'Bedrooms',
    filterBathroom: 'Bathrooms',
    filterExterior: 'Exterior',
    filterDetails: 'Details',
    categoryLiving: 'Living',
    categoryKitchen: 'Kitchen',
    categoryBathroom: 'Bathroom',
    categoryDetails: 'Details',
    categoryBedroom: 'Bedroom',
    categoryExterior: 'Exterior',
    categoryFinishing: 'Finishing',
    project1Title: 'Elegant reception with balanced details',
    project1Text: 'A generous layout, calm materials, and lighting that supports the full atmosphere.',
    project2Title: 'Modern kitchen with practical details',
    project3Title: 'Bathroom and lighting details',
    project4Title: 'Calm bedroom material palette',
    project5Title: 'Outdoor lounge and pool area',
    project6Title: 'Dining room with metallic details',
    project6Text: 'Lighting, divisions, and finishing materials that elevate the experience.',
    project7Title: 'Classic salon with warm lighting',
    project8Title: 'Bright kitchen with practical planning',
    project9Title: 'Luxury bathroom with gold details',
    project10Title: 'Bedroom with a distinctive headboard',
    project11Title: 'Interior lighting and corridors',
    project12Title: 'Green exterior walkway',
    processKicker: 'Process',
    processTitle: 'A clear client journey from first call to handover.',
    process1Title: 'Project Understanding',
    process1Text: 'We define the space type, client needs, expected budget, and suitable design direction.',
    process2Title: 'Design Direction',
    process2Text: 'We turn ideas into a clear visual direction before execution starts.',
    process3Title: 'Execution Setup',
    process3Text: 'We review scopes and materials, then coordinate suppliers and the execution team.',
    process4Title: 'Site Management',
    process4Text: 'We follow execution stages, quality, and daily site details.',
    process5Title: 'Final Handover',
    process5Text: 'We review finishing details and hand over a ready-to-use space.',
    whyKicker: 'Why Oplus?',
    whyTitle: 'Because the client needs more than a contractor; they need a partner who understands design and execution together.',
    why1Title: 'Design and site alignment',
    why1Text: 'Design decisions stay connected to execution, reducing revisions and surprises.',
    why2Title: 'Luxury without clutter',
    why2Text: 'Clean visual language, selected materials, and measured details.',
    why3Title: 'Clearer client experience',
    why3Text: 'The page structure and calls to action are designed to turn visitors into qualified leads.',
    contactKicker: 'Start Your Project',
    contactTitle: 'Book a consultation and make the first step clear.',
    contactIntro: 'Fill in the details and a WhatsApp message will be prepared automatically.',
    mobile: 'Mobile',
    secondPhone: 'Second number',
    formName: 'Name',
    formNamePlaceholder: 'Your name',
    formPhone: 'Phone number',
    formPhonePlaceholder: '+20...',
    formProject: 'Project type',
    formProjectPlaceholder: 'Choose project type',
    projectOption1: 'Apartment / Villa',
    projectOption2: 'Office / Clinic / Store',
    projectOption3: 'Interior design only',
    projectOption4: 'Full fit-out execution',
    projectOption5: 'Initial consultation',
    formMessage: 'Quick details',
    formMessagePlaceholder: 'Example: project area, location, current stage...',
    sendWhatsapp: 'Send on WhatsApp',
    rights: 'All rights reserved.',
    backTop: 'Back to top',
    whatsapp: 'WhatsApp',
    whatsappIntro: 'Hello Oplus, I need a consultation for an interior design / fit-out project.',
    whatsappName: 'Name',
    whatsappPhone: 'Phone',
    whatsappProject: 'Project type',
    whatsappDetails: 'Details',
    fallbackName: 'New client',
    fallbackUnknown: 'Not specified',
    fallbackNoDetails: 'No additional details'
  }
};

function translate(key) {
  const activeCopy = translations[currentLanguage] || translations.ar;
  return activeCopy[key] || translations.ar[key] || '';
}

function updateMeta(selector, content) {
  const tag = document.querySelector(selector);
  if (tag && content) tag.setAttribute('content', content);
}

function updateThemeControl() {
  if (!themeToggle) return;

  const isLight = currentTheme === 'light';
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeToggle.setAttribute('aria-label', translate(isLight ? 'themeToDark' : 'themeToLight'));
}

function syncProjectCards() {
  projectCards.forEach((card) => {
    const image = card.querySelector('img');
    const title = card.querySelector('h3')?.textContent?.trim() || '';
    const category = card.querySelector('.project-overlay span')?.textContent?.trim() || '';

    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${translate('lightboxOpen')}: ${title || image?.alt || category}`);
  });
}

function getVisibleProjectCards() {
  return Array.from(projectCards).filter((card) => !card.classList.contains('is-hidden'));
}

function updateLightbox() {
  if (!lightbox || !lightboxImage || !lightboxTitle || !lightboxCategory || !lightboxItems.length) return;

  const item = lightboxItems[activeLightboxIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt || item.title;
  lightboxTitle.textContent = item.title;
  lightboxCategory.textContent = item.category;
}

function openLightbox(card) {
  if (!lightbox || !card) return;

  lightboxItems = getVisibleProjectCards().map((projectCard) => {
    const image = projectCard.querySelector('img');
    return {
      card: projectCard,
      src: image?.currentSrc || image?.src || '',
      alt: image?.alt || '',
      title: projectCard.querySelector('h3')?.textContent?.trim() || '',
      category: projectCard.querySelector('.project-overlay span')?.textContent?.trim() || ''
    };
  }).filter((item) => item.src);

  activeLightboxIndex = Math.max(0, lightboxItems.findIndex((item) => item.card === card));
  lastFocusedElement = document.activeElement;
  updateLightbox();
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  body.classList.add('lightbox-open');
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox) return;

  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  body.classList.remove('lightbox-open');

  if (lightboxImage) {
    lightboxImage.removeAttribute('src');
    lightboxImage.alt = '';
  }

  lastFocusedElement?.focus?.();
}

function moveLightbox(step) {
  if (!lightboxItems.length) return;
  activeLightboxIndex = (activeLightboxIndex + step + lightboxItems.length) % lightboxItems.length;
  updateLightbox();
}

function animateStatNumber(element) {
  const target = Number(element.dataset.count || 0);
  const suffix = element.dataset.suffix || '';
  const duration = 1300;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    element.textContent = `${Math.round(target * eased)}${suffix}`;

    if (progress < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

function setTheme(theme, shouldPersist = false) {
  if (!supportedThemes.includes(theme)) return;

  currentTheme = theme;
  document.documentElement.dataset.theme = currentTheme;
  updateMeta('meta[name="theme-color"]', currentTheme === 'light' ? '#f4efe2' : '#0b0f12');
  updateThemeControl();

  if (shouldPersist) writeStoredTheme(currentTheme);
}

function setLanguage(language, shouldPersist = false) {
  if (!supportedLanguages.includes(language)) return;

  currentLanguage = language;
  const isArabic = language === 'ar';
  const activeCopy = translations[currentLanguage];

  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  document.title = activeCopy.pageTitle;

  updateMeta('meta[name="description"]', activeCopy.metaDescription);
  updateMeta('meta[property="og:title"]', activeCopy.pageTitle);
  updateMeta('meta[property="og:description"]', activeCopy.metaDescription);
  updateMeta('meta[property="og:locale"]', isArabic ? 'ar_EG' : 'en_US');

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = translate(element.dataset.i18n);
    if (value) element.textContent = value;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const value = translate(element.dataset.i18nPlaceholder);
    if (value) element.setAttribute('placeholder', value);
  });

  if (nav) nav.setAttribute('aria-label', isArabic ? 'القائمة الرئيسية' : 'Main navigation');
  if (menuToggle) menuToggle.setAttribute('aria-label', isArabic ? 'فتح القائمة' : 'Open menu');

  if (floatingWhatsapp) {
    floatingWhatsapp.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(activeCopy.whatsappIntro)}`;
    floatingWhatsapp.setAttribute('aria-label', isArabic ? 'تواصل عبر واتساب' : 'Contact on WhatsApp');
  }

  if (langToggle) {
    langToggle.textContent = isArabic ? 'EN' : 'AR';
    langToggle.setAttribute('aria-label', isArabic ? 'Switch to English' : 'التبديل إلى العربية');
    langToggle.setAttribute('aria-pressed', String(!isArabic));
  }

  if (lightboxClose) lightboxClose.setAttribute('aria-label', translate('lightboxClose'));
  if (lightboxPrev) lightboxPrev.setAttribute('aria-label', translate('lightboxPrev'));
  if (lightboxNext) lightboxNext.setAttribute('aria-label', translate('lightboxNext'));

  updateThemeControl();
  syncProjectCards();

  if (shouldPersist) writeStoredLanguage(language);
}

setTheme(currentTheme);
setLanguage(currentLanguage);

if (langToggle) {
  langToggle.addEventListener('click', () => {
    setLanguage(currentLanguage === 'ar' ? 'en' : 'ar', true);
  });
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    setTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
  });
}

if (hero && window.matchMedia('(pointer: fine)').matches && heroMotionEnabled) {
  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * -18;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -12;

    hero.style.setProperty('--hero-pan-x', `${x.toFixed(2)}px`);
    hero.style.setProperty('--hero-pan-y', `${y.toFixed(2)}px`);
  }, { passive: true });

  hero.addEventListener('pointerleave', () => {
    hero.style.setProperty('--hero-pan-x', '0px');
    hero.style.setProperty('--hero-pan-y', '0px');
  });
}

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function updateScrollState() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const progress = max > 0 ? (window.scrollY / max) * 100 : 0;

  if (progressBar) progressBar.style.width = `${progress}%`;
  if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
}

window.addEventListener('scroll', updateScrollState, { passive: true });
updateScrollState();

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = body.classList.toggle('menu-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      body.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
}

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16, rootMargin: '0px 0px -40px 0px' });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('in-view'));
}

const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { threshold: 0.35 });

sections.forEach((section) => navObserver.observe(section));

if (floatingWhatsapp && 'IntersectionObserver' in window) {
  const hiddenFloatingSections = new Set();
  const floatingObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        hiddenFloatingSections.add(entry.target);
      } else {
        hiddenFloatingSections.delete(entry.target);
      }
    });

    floatingWhatsapp.classList.toggle('is-hidden', hiddenFloatingSections.size > 0);
  }, { threshold: 0.12 });

  [hero, contactSection, portfolioSection].filter(Boolean).forEach((section) => floatingObserver.observe(section));
}

if (statNumbers.length) {
  if ('IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateStatNumber(entry.target);
        statObserver.unobserve(entry.target);
      });
    }, { threshold: 0.55 });

    statNumbers.forEach((stat) => statObserver.observe(stat));
  } else {
    statNumbers.forEach((stat) => animateStatNumber(stat));
  }
}

projectCards.forEach((card) => {
  card.addEventListener('click', () => openLightbox(card));
  card.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    openLightbox(card);
  });
});

lightboxClose?.addEventListener('click', closeLightbox);
lightboxPrev?.addEventListener('click', () => moveLightbox(-1));
lightboxNext?.addEventListener('click', () => moveLightbox(1));

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (!lightbox?.classList.contains('is-open')) return;

  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') moveLightbox(document.documentElement.dir === 'rtl' ? 1 : -1);
  if (event.key === 'ArrowRight') moveLightbox(document.documentElement.dir === 'rtl' ? -1 : 1);
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    projectCards.forEach((card) => {
      const isVisible = selected === 'all' || card.dataset.category === selected;
      card.classList.toggle('is-hidden', !isVisible);
      if (isVisible) {
        requestAnimationFrame(() => card.classList.add('in-view'));
      }
    });

    syncProjectCards();
  });
});

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const activeCopy = translations[currentLanguage] || translations.ar;
    const name = data.get('name')?.trim() || activeCopy.fallbackName;
    const phone = data.get('phone')?.trim() || activeCopy.fallbackUnknown;
    const project = data.get('project')?.trim() || activeCopy.fallbackUnknown;
    const message = data.get('message')?.trim() || activeCopy.fallbackNoDetails;

    const lines = [
      activeCopy.whatsappIntro,
      `${activeCopy.whatsappName}: ${name}`,
      `${activeCopy.whatsappPhone}: ${phone}`,
      `${activeCopy.whatsappProject}: ${project}`,
      `${activeCopy.whatsappDetails}: ${message}`
    ];

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  });
}
