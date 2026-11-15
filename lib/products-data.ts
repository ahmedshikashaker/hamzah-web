import type { Locale } from "@/lib/i18n/config";

export type ProductFilterCategory =
  | "all"
  | "hr-enterprise"
  | "education-mobility"
  | "loyalty-consumer";

export type ProductTier = "enterprise" | "flagship";

export interface BilingualText {
  en: string;
  ar: string;
}

export interface ProductFeature {
  en: string;
  ar: string;
}

export interface ProductCtaConfig {
  label: BilingualText;
  type: "internal" | "external" | "demo";
}

export interface ProductRecord {
  index: string;
  id: string;
  tier: ProductTier;
  filterGroup: Exclude<ProductFilterCategory, "all">;
  title: BilingualText;
  category: BilingualText;
  summary: BilingualText;
  features: ProductFeature[];
  liveUrl?: string;
  liveDomain?: string;
  imageSrc: string;
  secondaryImageSrc?: string;
  logoSrc?: string;
  imageAlt: BilingualText;
  accentHex: string;
  accentSecondaryHex: string;
  badgeLabel: BilingualText;
  primaryCta: ProductCtaConfig;
  secondaryCta: ProductCtaConfig;
  highlights: {
    metric: string;
    metricLabel: BilingualText;
    platformTag: BilingualText;
  };
}

export interface ServiceRecord {
  index: string;
  id: string;
  title: BilingualText;
  description: BilingualText;
  tags: string[];
  icon: string;
  accentHex: string;
  bentoSpan: "wide" | "tall" | "standard";
}

export const brandIdentity = {
  valueProposition: {
    en: "Build your product with a team that ships fast and scales cleanly. Ready-to-launch platforms & elite remote talent.",
    ar: "ابنِ منتجك مع فريق ينجز بسرعة ويتوسع بثبات. منصات جاهزة للإطلاق وأفضل المواهب التقنية حول العالم.",
  },
  heroHeadline: {
    en: "Where Elite Global Talent Meets",
    ar: "ابنِ منتجك مع فريق ينجز بسرعة",
  },
  heroHeadlineAccent: {
    en: "Ready-to-Launch Platforms",
    ar: "ومواهب تقنية عالمية ومنصات جاهزة للإطلاق",
  },
  metrics: [
    {
      value: "1,000+",
      label: {
        en: "Pre-Vetted Engineers & Specialists",
        ar: "مهندس ومتخصص تقني موثوق",
      },
      sublabel: {
        en: "Top 3% Global Talent",
        ar: "أفضل 3% معدل قبول",
      },
    },
    {
      value: "80+",
      label: {
        en: "Countries Worldwide",
        ar: "دولة حول العالم",
      },
      sublabel: {
        en: "4+ Hours Time-Zone Overlap",
        ar: "+4 ساعات تداخل زمني",
      },
    },
    {
      value: "24h",
      label: {
        en: "First Candidate Match",
        ar: "أول ترشيح مطابق",
      },
      sublabel: {
        en: "AI + Senior Architect Vetting",
        ar: "فرز ذكي ومراجعة هندسية",
      },
    },
    {
      value: "98%",
      label: {
        en: "Client Success Rate",
        ar: "نسبة نجاح ورضا العملاء",
      },
      sublabel: {
        en: "Zero-Friction Integration",
        ar: "اندماج سلس مع فريقك",
      },
    },
    {
      value: "10",
      label: {
        en: "Flagship Software Platforms",
        ar: "منصات برمجية رائدة",
      },
      sublabel: {
        en: "Enterprise & Live Ventures",
        ar: "أنظمة مؤسسية ومنتجات حية",
      },
    },
  ],
} as const;

export const productCategoryTabs: {
  id: ProductFilterCategory;
  label: BilingualText;
}[] = [
  {
    id: "all",
    label: { en: "All", ar: "الكل" },
  },
  {
    id: "hr-enterprise",
    label: { en: "HR & Enterprise", ar: "الموارد البشرية والأعمال" },
  },
  {
    id: "education-mobility",
    label: { en: "Education & Mobility", ar: "التعليم والنقل" },
  },
  {
    id: "loyalty-consumer",
    label: { en: "Loyalty & Consumer", ar: "الولاء وخدمات الأفراد" },
  },
];

export const productsSuite: ProductRecord[] = [
  {
    index: "01",
    id: "loyalty-cards",
    tier: "enterprise",
    filterGroup: "loyalty-consumer",
    title: {
      en: "Loyalty Cards",
      ar: "بطاقات الولاء",
    },
    category: {
      en: "Loyalty",
      ar: "الولاء",
    },
    summary: {
      en: "Advanced loyalty management platform with native Apple Wallet integration to build sustainable customer relationships.",
      ar: "منصة متقدمة لإدارة الولاء مع تكامل Apple Wallet لبناء علاقات مستدامة مع العملاء.",
    },
    features: [
      { en: "Loyalty Program Management", ar: "إدارة برامج الولاء" },
      { en: "Customer Tracking & Profiles", ar: "تتبع العملاء والملفات الشخصية" },
      { en: "Points & Rewards Engine", ar: "نقاط ومكافآت" },
      { en: "Native Apple Wallet Integration", ar: "تكامل Apple Wallet" },
    ],
    imageSrc: "/products/loyalty-cards.jpg",
    imageAlt: {
      en: "Loyalty Cards platform with native Apple Wallet pass integration",
      ar: "منصة بطاقات الولاء مع تكامل محفظة Apple Wallet",
    },
    accentHex: "#EC4899",
    accentSecondaryHex: "#FFB951",
    badgeLabel: {
      en: "Enterprise Ready · Apple Wallet",
      ar: "منصة مؤسسية · Apple Wallet",
    },
    primaryCta: {
      label: { en: "View Details", ar: "عرض التفاصيل" },
      type: "internal",
    },
    secondaryCta: {
      label: { en: "Book a Demo", ar: "احجز عرضاً" },
      type: "demo",
    },
    highlights: {
      metric: "3.4x",
      metricLabel: { en: "Repeat Retention Lift", ar: "مضاعفة ولاء وتكرار العملاء" },
      platformTag: { en: "iOS Wallet · POS · Web", ar: "محفظة رقمية · نقاط بيع · ويب" },
    },
  },
  {
    index: "02",
    id: "hrms",
    tier: "enterprise",
    filterGroup: "hr-enterprise",
    title: {
      en: "HRMS",
      ar: "نظام الموارد البشرية",
    },
    category: {
      en: "Human Resources",
      ar: "الموارد البشرية",
    },
    summary: {
      en: "Comprehensive human resources management system that streamlines operations and maximizes team efficiency.",
      ar: "نظام شامل لإدارة الموارد البشرية يبسّط العمليات ويرفع كفاءة فرق العمل.",
    },
    features: [
      { en: "Employee Management", ar: "إدارة الموظفين" },
      { en: "Recruitment & Onboarding", ar: "التوظيف وتهيئة الموظفين" },
      { en: "Attendance & Time Tracking", ar: "الحضور وتتبع الوقت" },
      { en: "Payroll Integration", ar: "تكامل الرواتب" },
    ],
    imageSrc: "/products/hrms.jpg",
    imageAlt: {
      en: "Hamzah HRMS workforce analytics and onboarding dashboard",
      ar: "لوحة تحكم نظام الموارد البشرية من حمزة",
    },
    accentHex: "#A76FD9",
    accentSecondaryHex: "#6366F1",
    badgeLabel: {
      en: "Core Enterprise Suite",
      ar: "نظام مؤسسي متكامل",
    },
    primaryCta: {
      label: { en: "View Details", ar: "عرض التفاصيل" },
      type: "internal",
    },
    secondaryCta: {
      label: { en: "Book a Demo", ar: "احجز عرضاً" },
      type: "demo",
    },
    highlights: {
      metric: "68%",
      metricLabel: { en: "Faster HR Operations", ar: "تسريع العمليات الإدارية" },
      platformTag: { en: "Cloud HR · Self-Service", ar: "سحابي · خدمة ذاتية للموظف" },
    },
  },
  {
    index: "03",
    id: "crm",
    tier: "enterprise",
    filterGroup: "hr-enterprise",
    title: {
      en: "Hamzah CRM",
      ar: "نظام إدارة العملاء (Hamzah CRM)",
    },
    category: {
      en: "Customer Management",
      ar: "إدارة العملاء",
    },
    summary: {
      en: "Enterprise CRM system for businesses of all sizes to organize sales pipelines and boost team productivity.",
      ar: "نظام CRM مؤسسي للشركات بمختلف أحجامها لتنظيم المبيعات وتحسين الإنتاجية.",
    },
    features: [
      { en: "Lead & Opportunity Management", ar: "إدارة العملاء المحتملين والفرص" },
      { en: "Contact & Account Management", ar: "إدارة جهات الاتصال والعملاء" },
      { en: "Activity Tracking", ar: "تتبع الأنشطة" },
      { en: "Sales Automation", ar: "أتمتة المبيعات" },
    ],
    imageSrc: "/products/crm.jpg",
    imageAlt: {
      en: "Hamzah CRM sales pipeline and revenue forecasting interface",
      ar: "واجهة نظام إدارة علاقات العملاء والمبيعات Hamzah CRM",
    },
    accentHex: "#38BDF8",
    accentSecondaryHex: "#818CF8",
    badgeLabel: {
      en: "Revenue & Pipeline OS",
      ar: "محرك المبيعات ونمو الإيرادات",
    },
    primaryCta: {
      label: { en: "View Details", ar: "عرض التفاصيل" },
      type: "internal",
    },
    secondaryCta: {
      label: { en: "Book a Demo", ar: "احجز عرضاً" },
      type: "demo",
    },
    highlights: {
      metric: "+42%",
      metricLabel: { en: "Pipeline Close Velocity", ar: "تسريع إغلاق الصفقات" },
      platformTag: { en: "Kanban · Analytics · API", ar: "مراحل بيع · تحليلات · أتمتة" },
    },
  },
  {
    index: "04",
    id: "lms",
    tier: "enterprise",
    filterGroup: "education-mobility",
    title: {
      en: "Learning Management System (LMS)",
      ar: "منصة إدارة التعلم",
    },
    category: {
      en: "Education",
      ar: "التعليم",
    },
    summary: {
      en: "All-in-one digital classroom and learning platform to create educational content, deliver courses, and measure student progress.",
      ar: "حل متكامل لإنشاء المحتوى التعليمي وتقديمه وقياس التقدم والمتابعة.",
    },
    features: [
      { en: "Online Courses", ar: "دورات عبر الإنترنت" },
      { en: "Recorded Content Library", ar: "محتوى مسجل" },
      { en: "Quizzes & Assessments", ar: "اختبارات وتقييمات" },
      { en: "Student Progress Tracking", ar: "تتبع التقدم" },
    ],
    imageSrc: "/products/lms.webp",
    imageAlt: {
      en: "Hamzah LMS digital classroom and interactive course player",
      ar: "منصة إدارة التعلم والفصول الرقمية التفاعلية",
    },
    accentHex: "#818CF8",
    accentSecondaryHex: "#34D399",
    badgeLabel: {
      en: "Digital Academy Platform",
      ar: "أكاديمية وفصول رقمية",
    },
    primaryCta: {
      label: { en: "View Details", ar: "عرض التفاصيل" },
      type: "internal",
    },
    secondaryCta: {
      label: { en: "Book a Demo", ar: "احجز عرضاً" },
      type: "demo",
    },
    highlights: {
      metric: "99.9%",
      metricLabel: { en: "HD Streaming Uptime", ar: "استقرار البث والاختبارات" },
      platformTag: { en: "Web · Mobile · Live Exams", ar: "ويب · جوال · اختبارات ذكية" },
    },
  },
  {
    index: "05",
    id: "bambini",
    tier: "flagship",
    filterGroup: "education-mobility",
    title: {
      en: "Bambini",
      ar: "بامبيني",
    },
    category: {
      en: "EdTech & Nursery Management",
      ar: "التعليم وإدارة الحضانات",
    },
    summary: {
      en: "Arabic-first nursery and early-childhood management platform for the Gulf & MENA, replacing scattered WhatsApp groups and spreadsheets.",
      ar: "منصة متكاملة باللغة العربية أولاً لإدارة الحضانات ورياض الأطفال في الخليج والشرق الأوسط، تجمع الإدارة وأولياء الأمور في تطبيق واحد.",
    },
    features: [
      {
        en: "Real-Time Attendance & Daily Child Reports",
        ar: "تسجيل الحضور والتقارير اليومية للأطفال لحظياً",
      },
      {
        en: "Direct Parent Messaging & Photo Updates",
        ar: "تواصل فوري مع أولياء الأمور ومشاركة الصور",
      },
      {
        en: "Mobile Tuition Invoicing & Online Payments",
        ar: "تحصيل الرسوم والفواتير إلكترونياً عبر الجوال",
      },
      {
        en: "Native iOS & Android Apps with 1-Tap SMS Login",
        ar: "تطبيقات iOS و Android مع دخول سريع عبر الرسائل النصية",
      },
    ],
    liveUrl: "https://getbambini.com/en",
    liveDomain: "getbambini.com",
    imageSrc: "/products/live/bambini-report.webp",
    secondaryImageSrc: "/products/live/bambini-og.png",
    logoSrc: "/products/logos/bambini-mark.svg",
    imageAlt: {
      en: "Bambini nursery management mobile and web platform for Gulf & MENA",
      ar: "منصة بامبيني لإدارة الحضانات ورياض الأطفال في الخليج والشرق الأوسط",
    },
    accentHex: "#FB7185",
    accentSecondaryHex: "#FBBF24",
    badgeLabel: {
      en: "Live Venture · Gulf & MENA",
      ar: "منصة حية · الخليج والشرق الأوسط",
    },
    primaryCta: {
      label: { en: "Visit Live Platform", ar: "زيارة المنصة" },
      type: "external",
    },
    secondaryCta: {
      label: { en: "Book a Demo", ar: "احجز عرضاً" },
      type: "demo",
    },
    highlights: {
      metric: "1-Tap",
      metricLabel: { en: "SMS Login & Tuition Pay", ar: "دخول سريع ودفع الرسوم" },
      platformTag: { en: "iOS · Android · Web Admin", ar: "تطبيقات جوال · لوحة إدارة" },
    },
  },
  {
    index: "06",
    id: "wasal",
    tier: "flagship",
    filterGroup: "education-mobility",
    title: {
      en: "Wasal",
      ar: "وصل",
    },
    category: {
      en: "Smart Mobility & Student Transit",
      ar: "النقل الذكي للطلاب والأساطيل",
    },
    summary: {
      en: "White-label student transportation and fleet management platform built for schools, universities, and transport operators.",
      ar: "منصة ذكية بعلامة تجارية مخصصة (White-Label) لإدارة نقل الطلاب والجامعات وشركات النقل بأعلى معايير الأمان.",
    },
    features: [
      {
        en: "White-Label Apps for Schools, Universities & Transport Fleets",
        ar: "تطبيقات مخصصة بهوية المدرسة أو الجامعة أو شركة النقل",
      },
      {
        en: "Real-Time Bus GPS Tracking & Route Optimization",
        ar: "تتبع مباشر للحافلات وتحسين المسارات الذكي",
      },
      {
        en: "Instant Parent Boarding/Drop-off Alerts",
        ar: "إشعارات فورية لأولياء الأمور عند صعود ونزول الطالب",
      },
      {
        en: "Driver Dispatch & Safety Compliance Dashboard",
        ar: "لوحة تحكم للسائقين والتقارير التشغيلية والأمان",
      },
    ],
    liveUrl: "https://www.getwasal.com/ar",
    liveDomain: "getwasal.com",
    imageSrc: "/products/live/wasal-hero-dark.jpg",
    secondaryImageSrc: "/products/live/wasal-whitelabel.jpg",
    logoSrc: "/products/logos/wasal-logo.png",
    imageAlt: {
      en: "Wasal live GPS school bus telemetry and white-label parent alerts",
      ar: "منصة وصل للتتبع المباشر لحافلات الطلاب وإشعارات أولياء الأمور",
    },
    accentHex: "#10B981",
    accentSecondaryHex: "#38BDF8",
    badgeLabel: {
      en: "Live Venture · White-Label GPS",
      ar: "منصة حية · تتبع ذكي White-Label",
    },
    primaryCta: {
      label: { en: "Visit Live Platform", ar: "زيارة المنصة" },
      type: "external",
    },
    secondaryCta: {
      label: { en: "Book a Demo", ar: "احجز عرضاً" },
      type: "demo",
    },
    highlights: {
      metric: "<1.5s",
      metricLabel: { en: "Live GPS Telemetry Latency", ar: "تحديث فوري لموقع الحافلة" },
      platformTag: { en: "Parent · Driver · Fleet OS", ar: "ولي الأمر · السائق · الأسطول" },
    },
  },
  {
    index: "07",
    id: "petlife",
    tier: "flagship",
    filterGroup: "loyalty-consumer",
    title: {
      en: "PetLife",
      ar: "بت لايف",
    },
    category: {
      en: "Consumer Ecosystem & Pet Care",
      ar: "رعاية الحيوانات الأليفة والسجلات الذكية",
    },
    summary: {
      en: "Multi-language (5 languages including RTL Arabic) pet care, provenance-backed veterinary records, household task sharing, and QR lost-pet recovery ecosystem.",
      ar: "منظومة شاملة بخمس لغات (تتضمن العربية) لإدارة حياة الحيوانات الأليفة، السجلات البيطرية الموثقة، مهام الرعاية اليومية، واستعادة الحيوانات المفقودة عبر QR.",
    },
    features: [
      {
        en: 'Shared Household Care ("Today" Checklist & Reminders)',
        ar: "جدولة ومشاركة مهام الرعاية اليومية بين أفراد العائلة",
      },
      {
        en: 'Provenance Medical Records & "Show the Vet" Mode',
        ar: "سجلات صحية موثقة المصدر مع وضع العرض السريع للطبيب البيطري",
      },
      {
        en: "Expiring Care Packets for Sitters & Boarding",
        ar: "روابط رعاية مؤقتة ومحددة الصلاحية لمقدمي الرعاية",
      },
      {
        en: 'Privacy-First QR Lost Mode & Private "Pack" Feed',
        ar: "بطاقة QR ذكية لاستعادة الحيوان المفقود مع حماية خصوصية المالك",
      },
    ],
    liveUrl: "https://petlife-landing.vercel.app/",
    liveDomain: "petlife-landing.vercel.app",
    imageSrc: "/products/live/petlife-og.png",
    logoSrc: "/products/logos/petlife-icon.svg",
    imageAlt: {
      en: "PetLife 5-language pet care app, vet records, and QR lost mode",
      ar: "منظومة بت لايف لرعاية الحيوانات الأليفة والسجلات البيطرية وبطاقة QR",
    },
    accentHex: "#F59E0B",
    accentSecondaryHex: "#10B981",
    badgeLabel: {
      en: "Live Ecosystem · 5 Languages + QR",
      ar: "منظومة حية · 5 لغات + استعادة QR",
    },
    primaryCta: {
      label: { en: "Explore PetLife", ar: "استكشف المنصة" },
      type: "external",
    },
    secondaryCta: {
      label: { en: "View Case Study", ar: "عرض التفاصيل" },
      type: "internal",
    },
    highlights: {
      metric: "5 Langs",
      metricLabel: { en: "Native RTL/LTR + QR Tag", ar: "دعم 5 لغات وبطاقة QR ذكية" },
      platformTag: { en: "Household · Vet · QR Recovery", ar: "العائلة · العيادة · طوارئ QR" },
    },
  },
  {
    index: "08",
    id: "sarj",
    tier: "flagship",
    filterGroup: "hr-enterprise",
    title: {
      en: "SARJ (SarjHR)",
      ar: "سرج للموارد البشرية",
    },
    category: {
      en: "Saudi Cloud HR & Payroll",
      ar: "الموارد البشرية والرواتب السحابية (السعودية)",
    },
    summary: {
      en: "Arabic-first cloud HR and payroll platform built specifically around Saudi Labour Law, managing the full employee lifecycle from check-in to WPS payday.",
      ar: "منصة سحابية سعودية لإدارة الموارد البشرية والرواتب متوافقة مع نظام العمل السعودي، تدير رحلة الموظف بالكامل في منصة واحدة.",
    },
    features: [
      {
        en: "Native Saudi Gov Integrations (Mudad مدد, GOSI التأمينات, Muqeem مقيم)",
        ar: "ربط حكومي مباشر مع مدد والتأمينات الاجتماعية ومقيم",
      },
      {
        en: "Automated Payroll & WPS Transfers",
        ar: "مسيرات رواتب آلية واعتمادات إلكترونية وتحويل حماية الأجور",
      },
      {
        en: "Biometric/Geo Attendance, Leave & KPI Performance",
        ar: "الحضور الجغرافي والبيومتري، الإجازات، وتقييم الأداء",
      },
      {
        en: '"Ask SARJ" Permission-Scoped Bilingual AI Assistant',
        ar: "مساعد ذكي (AI) باللغتين العربية والإنجليزية لفرز السير الذاتية وطلبات الموظفين",
      },
    ],
    liveUrl: "https://www.sarj.sa/",
    liveDomain: "sarj.sa",
    imageSrc: "/products/live/sarj-og.jpg",
    secondaryImageSrc: "/products/live/sarj-role-hr.webp",
    logoSrc: "/products/logos/sarj-logo.png",
    imageAlt: {
      en: "SARJ Saudi Cloud HR & Payroll with Mudad, GOSI, and Muqeem integrations",
      ar: "منصة سرج السحابية للموارد البشرية والرواتب المتوافقة مع نظام العمل السعودي",
    },
    accentHex: "#14B8A6",
    accentSecondaryHex: "#10B981",
    badgeLabel: {
      en: "Saudi Cloud HR · Mudad · GOSI · Muqeem",
      ar: "متوافق مع نظام العمل السعودي · مدد · مقيم",
    },
    primaryCta: {
      label: { en: "Visit SARJ.sa", ar: "زيارة منصة سرج" },
      type: "external",
    },
    secondaryCta: {
      label: { en: "Book a Demo", ar: "احجز عرضاً" },
      type: "demo",
    },
    highlights: {
      metric: "100%",
      metricLabel: { en: "Saudi Labour Law & WPS Ready", ar: "توافق كامل مع حماية الأجور" },
      platformTag: { en: "Mudad · GOSI · Muqeem · AI", ar: "مدد · التأمينات · مقيم · ذكاء اصطناعي" },
    },
  },
  {
    index: "09",
    id: "zacircle",
    tier: "flagship",
    filterGroup: "hr-enterprise",
    title: {
      en: "ZaCircle",
      ar: "زا سيركل",
    },
    category: {
      en: "GCC Enterprise HRMS & AI Operations",
      ar: "إدارة الموارد البشرية والرواتب للخليج",
    },
    summary: {
      en: "All-in-one GCC HR, payroll, and attendance platform featuring living multi-company org charts, WPS/SARIE bank files, and human-in-the-loop AI assistance.",
      ar: "منصة موحدة لإدارة الموارد البشرية والرواتب والحضور لفرق العمل في دول الخليج مع هيكل تنظيمي تفاعلي وذكاء اصطناعي مدمج.",
    },
    features: [
      {
        en: "GCC Labor Law Payroll, Gratuity & WPS/SARIE Exports",
        ar: "رواتب ومكافأة نهاية الخدمة متوافقة مع قوانين الخليج وملفات WPS/SARIE",
      },
      {
        en: "Living Multi-Company Org Charts & Approval Chains",
        ar: "هيكل تنظيمي حي وسلاسل موافقات مرنة للشركات المتعددة",
      },
      {
        en: "Visa, Residency, Passport & Contract Expiry Watch",
        ar: "تنبيهات استباقية لانتهاء الإقامات، الجوازات، والعقود",
      },
      {
        en: "ZaCircle AI Copilot for Appraisals & Evidence-Cited CV Screening",
        ar: "مساعد ذكي لصياغة تقييمات الأداء وفرز المرشحين بالأدلة",
      },
    ],
    liveUrl: "https://zacircle.com/en/",
    liveDomain: "zacircle.com",
    imageSrc: "/products/live/zacircle-og.png",
    secondaryImageSrc: "/products/live/zacircle-hero.svg",
    logoSrc: "/products/logos/zacircle-logo.png",
    imageAlt: {
      en: "ZaCircle GCC multi-company HRMS, living org charts, and AI copilot",
      ar: "منصة زا سيركل لإدارة الموارد البشرية والرواتب في دول الخليج بالذكاء الاصطناعي",
    },
    accentHex: "#6366F1",
    accentSecondaryHex: "#22D3EE",
    badgeLabel: {
      en: "GCC Multi-Entity HRMS · AI Copilot",
      ar: "منصة خليجية متعددة الشركات · AI Copilot",
    },
    primaryCta: {
      label: { en: "Visit ZaCircle", ar: "زيارة المنصة" },
      type: "external",
    },
    secondaryCta: {
      label: { en: "Book a Demo", ar: "احجز عرضاً" },
      type: "demo",
    },
    highlights: {
      metric: "6 GCC",
      metricLabel: { en: "Multi-Entity Labor Compliance", ar: "تغطية قوانين دول الخليج الست" },
      platformTag: { en: "WPS/SARIE · Org OS · AI", ar: "ملفات بنكية · هيكل حي · AI" },
    },
  },
  {
    index: "10",
    id: "kingwash",
    tier: "flagship",
    filterGroup: "loyalty-consumer",
    title: {
      en: "King Wash KW",
      ar: "كينغ واش الكويت",
    },
    category: {
      en: "On-Demand Automotive Care",
      ar: "خدمات العناية بالسيارات والحجز الفوري",
    },
    summary: {
      en: "Premium digital booking platform and luxury automotive care experience for car washing, detailing, and polishing in Kuwait.",
      ar: "منصة رقمية فاخرة لحجز خدمات غسيل، تلميع، والعناية المتكاملة بالسيارات في الكويت.",
    },
    features: [
      {
        en: "Seamless Mobile Booking & Package Selection",
        ar: "حجز فوري وسلس للباقات والمواعيد عبر الجوال",
      },
      {
        en: "Luxury Detailing, Polishing & Protection Tiers",
        ar: "باقات متخصصة للغسيل الفاخر، التلميع، وحماية السيارات",
      },
      {
        en: "Customer Scheduling & Service Tracking",
        ar: "إدارة المواعيد وتتبع حالة الخدمة",
      },
    ],
    liveUrl: "https://kingwashkw.com/",
    liveDomain: "kingwashkw.com",
    imageSrc: "/products/live/kingwash-detail.jpg",
    secondaryImageSrc: "/products/live/kingwash-van.png",
    logoSrc: "/products/logos/kingwash-logo.jpg",
    imageAlt: {
      en: "King Wash KW luxury car detailing and mobile booking platform in Kuwait",
      ar: "منصة كينغ واش الكويت لحجز خدمات الغسيل الفاخر وتلميع السيارات",
    },
    accentHex: "#FFB951",
    accentSecondaryHex: "#F59E0B",
    badgeLabel: {
      en: "Live Platform · Luxury Mobility KW",
      ar: "منصة حية · عناية فاخرة بالسيارات (الكويت)",
    },
    primaryCta: {
      label: { en: "Visit KingWashKW", ar: "زيارة الموقع" },
      type: "external",
    },
    secondaryCta: {
      label: { en: "View Details", ar: "عرض التفاصيل" },
      type: "internal",
    },
    highlights: {
      metric: "VIP",
      metricLabel: { en: "Instant Slot & Tier Booking", ar: "حجز فوري للباقات الملكية" },
      platformTag: { en: "Kuwait · Mobile Web · CRM", ar: "الكويت · حجز جوال · تتبع مباشر" },
    },
  },
];

export const coreServicesSuite: ServiceRecord[] = [
  {
    index: "01",
    id: "staff-augmentation",
    title: {
      en: "Staff Augmentation",
      ar: "تعزيز الفرق التقنية",
    },
    description: {
      en: "Scale your engineering organization within 24 hours with pre-vetted top 3% senior engineers aligned to your time zone.",
      ar: "وسّع فريقك الهندسي خلال 24 ساعة بنخبة أفضل 3% من المطورين المتوافقين مع منطقتك الزمنية وثقافة عملك.",
    },
    tags: ["React", "Node.js", "Python", "AWS"],
    icon: "users",
    accentHex: "#10B981",
    bentoSpan: "wide",
  },
  {
    index: "02",
    id: "software-development",
    title: {
      en: "Software Development",
      ar: "تطوير البرمجيات",
    },
    description: {
      en: "End-to-end product engineering from architecture to launch — high-throughput SaaS platforms, native apps, and APIs.",
      ar: "تطوير برمجي متكامل من هندسة النظام حتى الإطلاق — منصات سحابية، تطبيقات جوال أصلية، وواجهات برمجية فائقة الأداء.",
    },
    tags: ["Mobile", "Web", "APIs"],
    icon: "code",
    accentHex: "#A76FD9",
    bentoSpan: "wide",
  },
  {
    index: "03",
    id: "ui-ux-design",
    title: {
      en: "UI/UX Design",
      ar: "تصميم واجهات وتجربة المستخدم",
    },
    description: {
      en: "Awwwards-caliber product interfaces, interactive prototypes, and tokenized multi-brand design systems in Figma.",
      ar: "واجهات رقمية عالمية المستوى، نماذج تفاعلية، وأنظمة تصميم متكاملة ترفع معدلات التحويل وتجربة المستخدم.",
    },
    tags: ["Figma", "Design Systems", "Prototyping"],
    icon: "palette",
    accentHex: "#EC4899",
    bentoSpan: "standard",
  },
  {
    index: "04",
    id: "cloud-devops",
    title: {
      en: "Cloud & DevOps",
      ar: "السحابة و DevOps",
    },
    description: {
      en: "Zero-downtime CI/CD pipelines, multi-region cloud infrastructure, Kubernetes auto-scaling, and security hardening.",
      ar: "بنية سحابية فائقة الاعتمادية، أنابيب نشر مستمر CI/CD، توسع تلقائي، ومراقبة لحظية للأداء والتكلفة.",
    },
    tags: ["AWS", "GCP", "Docker"],
    icon: "cloud",
    accentHex: "#38BDF8",
    bentoSpan: "standard",
  },
  {
    index: "05",
    id: "ai-automation",
    title: {
      en: "AI & Automation",
      ar: "الذكاء الاصطناعي والأتمتة",
    },
    description: {
      en: "Production LLM copilots, RAG knowledge engines, permission-scoped agents, and intelligent workflow automation.",
      ar: "مساعدات ذكية مبنية على النماذج اللغوية الكبيرة (LLMs)، محركات معرفة مؤسسية، وأتمتة ذكية للعمليات.",
    },
    tags: ["ML", "LLMs", "RPA"],
    icon: "cpu",
    accentHex: "#FFB951",
    bentoSpan: "wide",
  },
  {
    index: "06",
    id: "branding",
    title: {
      en: "Branding & Design",
      ar: "الهوية البصرية والتصميم",
    },
    description: {
      en: "Distinctive verbal and visual brand architectures crafted for ambitious ventures and enterprise products.",
      ar: "صياغة هويات بصرية واستراتيجيات علامة تجارية متفردة تمنح منتجاتك حضوراً لا يُنسى في السوق.",
    },
    tags: ["Identity", "Strategy", "Guidelines"],
    icon: "star",
    accentHex: "#F59E0B",
    bentoSpan: "standard",
  },
  {
    index: "07",
    id: "qa",
    title: {
      en: "Quality Assurance",
      ar: "ضمان الجودة والاختبار",
    },
    description: {
      en: "Automated end-to-end regression suites, load testing, security audits, and release certification.",
      ar: "اختبارات آلية شاملة، فحص الأداء تحت الضغط العالي، وضمان خلو الإطلاقات من الأخطاء.",
    },
    tags: ["Automation", "Manual", "Performance"],
    icon: "check",
    accentHex: "#14B8A6",
    bentoSpan: "standard",
  },
  {
    index: "08",
    id: "consultancy",
    title: {
      en: "Tech Consultancy",
      ar: "الاستشارات التقنية",
    },
    description: {
      en: "Principal-level technical due diligence, legacy modernization roadmaps, and scalable system architecture.",
      ar: "استشارات هندسية معمقة لتحديث الأنظمة المؤسسية، بناء خرائط الطريق التقنية، وتصميم البنى القابلة للتوسع.",
    },
    tags: ["Architecture", "Strategy", "Migration"],
    icon: "message",
    accentHex: "#6366F1",
    bentoSpan: "standard",
  },
];

export interface LocalizedProduct {
  index: string;
  id: string;
  tier: ProductTier;
  filterGroup: Exclude<ProductFilterCategory, "all">;
  title: string;
  category: string;
  description: string;
  features: string[];
  liveUrl?: string;
  liveDomain?: string;
  imageSrc?: string;
  imageAlt: string;
  accentHex: string;
  accentSecondaryHex: string;
  badgeLabel: string;
  primaryCta: {
    label: string;
    href: string;
    external: boolean;
  };
  secondaryCta: {
    label: string;
    href: string;
    external: boolean;
  };
  detailHref: string;
  demoHref: string;
  highlights: {
    metric: string;
    metricLabel: string;
    platformTag: string;
  };
}

export interface LocalizedService {
  index: string;
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
  accentHex: string;
  bentoSpan: "wide" | "tall" | "standard";
  featured: boolean;
}

function resolveCtaHref(
  cta: ProductCtaConfig,
  lang: Locale,
  product: ProductRecord,
): { href: string; external: boolean } {
  if (cta.type === "external" && product.liveUrl) {
    return { href: product.liveUrl, external: true };
  }
  if (cta.type === "demo") {
    return { href: `/${lang}/products/${product.id}#book-demo`, external: false };
  }
  return { href: `/${lang}/products/${product.id}`, external: false };
}

export function getProductsForLocale(lang: Locale): LocalizedProduct[] {
  return productsSuite.map((product) => {
    const primary = resolveCtaHref(product.primaryCta, lang, product);
    const secondary = resolveCtaHref(product.secondaryCta, lang, product);
    return {
      index: product.index,
      id: product.id,
      tier: product.tier,
      filterGroup: product.filterGroup,
      title: product.title[lang],
      category: product.category[lang],
      description: product.summary[lang],
      features: product.features.map((f) => f[lang]),
      liveUrl: product.liveUrl,
      liveDomain: product.liveDomain,
      imageSrc: product.imageSrc,
      imageAlt: product.imageAlt[lang],
      accentHex: product.accentHex,
      accentSecondaryHex: product.accentSecondaryHex,
      badgeLabel: product.badgeLabel[lang],
      primaryCta: {
        label: product.primaryCta.label[lang],
        href: primary.href,
        external: primary.external,
      },
      secondaryCta: {
        label: product.secondaryCta.label[lang],
        href: secondary.href,
        external: secondary.external,
      },
      detailHref: `/${lang}/products/${product.id}`,
      demoHref: `/${lang}/products/${product.id}#book-demo`,
      highlights: {
        metric: product.highlights.metric,
        metricLabel: product.highlights.metricLabel[lang],
        platformTag: product.highlights.platformTag[lang],
      },
    };
  });
}

export function getServicesForLocale(lang: Locale): LocalizedService[] {
  return coreServicesSuite.map((service, idx) => ({
    index: service.index,
    id: service.id,
    title: service.title[lang],
    description: service.description[lang],
    tags: service.tags,
    icon: service.icon,
    accentHex: service.accentHex,
    bentoSpan: service.bentoSpan,
    featured: idx < 4,
  }));
}
