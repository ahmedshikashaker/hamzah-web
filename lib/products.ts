import type { Locale } from "@/lib/i18n/config";

/**
 * The day. Ten products, each built for one moment of an ordinary day in the
 * Gulf, listed in the order the day reaches them. `index` is the catalogue
 * number (01-10); `time` is where the product sits on the clock.
 *
 * Names, categories, summaries and features are the company's own product copy.
 * `moment` and `line` are the editorial layer the site and the film share.
 */
export type ProductGroup = "hr-enterprise" | "education-mobility" | "loyalty-consumer";

export interface Bi {
  en: string;
  ar: string;
}

export interface ProductImage {
  src: string;
  width: number;
  height: number;
}

export interface Product {
  id: string;
  index: string;
  time: string;
  group: ProductGroup;
  name: Bi;
  /** Short form for lists and links, where the full name does not fit. */
  short?: Bi;
  category: Bi;
  moment: Bi;
  line: Bi;
  summary: Bi;
  features: Bi[];
  platform: Bi;
  where?: Bi;
  liveUrl?: string;
  liveDomain?: string;
  /** The product's own brand mark, from its site. */
  logo?: string;
  /** Imagery taken from the product's own site. */
  gallery: ProductImage[];
  /** Page ground at this hour, and whether text on it is light or dark. */
  ground: string;
  tone: "light" | "dark";
  /** object-position for the moment film when it is cropped tall. */
  focus: string;
}

export const products: Product[] = [
  {
    id: "wasal",
    index: "06",
    time: "06:40",
    group: "education-mobility",
    name: { en: "Wasal", ar: "وصل" },
    category: { en: "Smart Mobility & Student Transit", ar: "النقل الذكي للطلاب والأساطيل" },
    moment: { en: "The school run", ar: "مشوار المدرسة" },
    line: { en: "The bus is two stops away. His mother already knows.", ar: "الحافلة على بُعد محطتين. وأمّه تعرف ذلك الآن." },
    summary: { en: "White-label student transportation and fleet management platform built for schools, universities, and transport operators.", ar: "منصة ذكية بعلامة تجارية مخصصة (White-Label) لإدارة نقل الطلاب والجامعات وشركات النقل بأعلى معايير الأمان." },
    features: [
      { en: "White-Label Apps for Schools, Universities & Transport Fleets", ar: "تطبيقات مخصصة بهوية المدرسة أو الجامعة أو شركة النقل" },
      { en: "Real-Time Bus GPS Tracking & Route Optimization", ar: "تتبع مباشر للحافلات وتحسين المسارات الذكي" },
      { en: "Instant Parent Boarding/Drop-off Alerts", ar: "إشعارات فورية لأولياء الأمور عند صعود ونزول الطالب" },
      { en: "Driver Dispatch & Safety Compliance Dashboard", ar: "لوحة تحكم للسائقين والتقارير التشغيلية والأمان" },
    ],
    platform: { en: "Parent · Driver · Fleet OS", ar: "ولي الأمر · السائق · الأسطول" },
    where: { en: "Schools & fleets", ar: "المدارس والأساطيل" },
    liveUrl: "https://www.getwasal.com/ar",
    liveDomain: "getwasal.com",
    logo: "/products/logos/wasal-logo.png",
    gallery: [
      { src: "/products/live/wasal-schools.jpg", width: 1024, height: 768 },
      { src: "/products/live/wasal-whitelabel.jpg", width: 1024, height: 768 },
      { src: "/products/live/wasal-hero-light.jpg", width: 1280, height: 1024 },
    ],
    ground: "#F8E7CC",
    tone: "light",
    focus: "50% 40%",
  },
  {
    id: "bambini",
    index: "05",
    time: "07:30",
    group: "education-mobility",
    name: { en: "Bambini", ar: "بامبيني" },
    category: { en: "EdTech & Nursery Management", ar: "التعليم وإدارة الحضانات" },
    moment: { en: "Nursery drop-off", ar: "الوصول إلى الحضانة" },
    line: { en: "Drop-off. By noon, a photo and a nap report.", ar: "وصلت إلى الحضانة. وقبل الظهر تصل صورتها وتقرير قيلولتها." },
    summary: { en: "Arabic-first nursery and early-childhood management platform for the Gulf & MENA, replacing scattered WhatsApp groups and spreadsheets.", ar: "منصة متكاملة باللغة العربية أولاً لإدارة الحضانات ورياض الأطفال في الخليج والشرق الأوسط، تجمع الإدارة وأولياء الأمور في تطبيق واحد." },
    features: [
      { en: "Real-Time Attendance & Daily Child Reports", ar: "تسجيل الحضور والتقارير اليومية للأطفال لحظياً" },
      { en: "Direct Parent Messaging & Photo Updates", ar: "تواصل فوري مع أولياء الأمور ومشاركة الصور" },
      { en: "Mobile Tuition Invoicing & Online Payments", ar: "تحصيل الرسوم والفواتير إلكترونياً عبر الجوال" },
      { en: "Native iOS & Android Apps with 1-Tap SMS Login", ar: "تطبيقات iOS و Android مع دخول سريع عبر الرسائل النصية" },
    ],
    platform: { en: "iOS · Android · Web Admin", ar: "تطبيقات جوال · لوحة إدارة" },
    where: { en: "Gulf & MENA", ar: "الخليج والشرق الأوسط" },
    liveUrl: "https://getbambini.com/en",
    liveDomain: "getbambini.com",
    logo: "/products/logos/bambini-mark.svg",
    gallery: [
      { src: "/products/live/bambini-hero.webp", width: 1280, height: 720 },
      { src: "/products/live/bambini-parents.webp", width: 1280, height: 719 },
      { src: "/products/live/bambini-report.webp", width: 1280, height: 714 },
    ],
    ground: "#F6F1E9",
    tone: "light",
    focus: "60% 50%",
  },
  {
    id: "hrms",
    index: "02",
    time: "08:00",
    group: "hr-enterprise",
    name: { en: "HRMS", ar: "نظام الموارد البشرية" },
    short: { en: "HRMS", ar: "الموارد البشرية" },
    category: { en: "Human Resources", ar: "الموارد البشرية" },
    moment: { en: "Clocking in", ar: "تسجيل الحضور" },
    line: { en: "A city clocks in. Nobody fills in a sheet.", ar: "مدينةٌ كاملة تسجّل حضورها، ولا أحد يملأ ورقة." },
    summary: { en: "Comprehensive human resources management system that streamlines operations and maximizes team efficiency.", ar: "نظام شامل لإدارة الموارد البشرية يبسّط العمليات ويرفع كفاءة فرق العمل." },
    features: [
      { en: "Employee Management", ar: "إدارة الموظفين" },
      { en: "Recruitment & Onboarding", ar: "التوظيف وتهيئة الموظفين" },
      { en: "Attendance & Time Tracking", ar: "الحضور وتتبع الوقت" },
      { en: "Payroll Integration", ar: "تكامل الرواتب" },
    ],
    platform: { en: "Cloud HR · Self-Service", ar: "سحابي · خدمة ذاتية للموظف" },
    gallery: [],
    ground: "#F6F1E9",
    tone: "light",
    focus: "50% 50%",
  },
  {
    id: "crm",
    index: "03",
    time: "10:15",
    group: "hr-enterprise",
    name: { en: "Hamzah CRM", ar: "نظام إدارة العملاء (Hamzah CRM)" },
    short: { en: "Hamzah CRM", ar: "إدارة العملاء" },
    category: { en: "Customer Management", ar: "إدارة العملاء" },
    moment: { en: "The handshake", ar: "المصافحة" },
    line: { en: "A handshake at ten. The pipeline moves before lunch.", ar: "مصافحةٌ في العاشرة، والصفقة تتقدّم قبل الغداء." },
    summary: { en: "Enterprise CRM system for businesses of all sizes to organize sales pipelines and boost team productivity.", ar: "نظام CRM مؤسسي للشركات بمختلف أحجامها لتنظيم المبيعات وتحسين الإنتاجية." },
    features: [
      { en: "Lead & Opportunity Management", ar: "إدارة العملاء المحتملين والفرص" },
      { en: "Contact & Account Management", ar: "إدارة جهات الاتصال والعملاء" },
      { en: "Activity Tracking", ar: "تتبع الأنشطة" },
      { en: "Sales Automation", ar: "أتمتة المبيعات" },
    ],
    platform: { en: "Kanban · Analytics · API", ar: "مراحل بيع · تحليلات · أتمتة" },
    gallery: [],
    ground: "#F3EDE2",
    tone: "light",
    focus: "50% 50%",
  },
  {
    id: "zacircle",
    index: "09",
    time: "11:40",
    group: "hr-enterprise",
    name: { en: "ZaCircle", ar: "زا سيركل" },
    category: { en: "GCC Enterprise HRMS & AI Operations", ar: "إدارة الموارد البشرية والرواتب للخليج" },
    moment: { en: "The paperwork", ar: "الأوراق الرسمية" },
    line: { en: "A residency permit expires in ninety days. HR hears about it today.", ar: "إقامةٌ تنتهي بعد تسعين يوماً، والموارد البشرية تعلم اليوم." },
    summary: { en: "All-in-one GCC HR, payroll, and attendance platform featuring living multi-company org charts, WPS/SARIE bank files, and human-in-the-loop AI assistance.", ar: "منصة موحدة لإدارة الموارد البشرية والرواتب والحضور لفرق العمل في دول الخليج مع هيكل تنظيمي تفاعلي وذكاء اصطناعي مدمج." },
    features: [
      { en: "GCC Labor Law Payroll, Gratuity & WPS/SARIE Exports", ar: "رواتب ومكافأة نهاية الخدمة متوافقة مع قوانين الخليج وملفات WPS/SARIE" },
      { en: "Living Multi-Company Org Charts & Approval Chains", ar: "هيكل تنظيمي حي وسلاسل موافقات مرنة للشركات المتعددة" },
      { en: "Visa, Residency, Passport & Contract Expiry Watch", ar: "تنبيهات استباقية لانتهاء الإقامات، الجوازات، والعقود" },
      { en: "ZaCircle AI Copilot for Appraisals & Evidence-Cited CV Screening", ar: "مساعد ذكي لصياغة تقييمات الأداء وفرز المرشحين بالأدلة" },
    ],
    platform: { en: "WPS/SARIE · Org OS · AI", ar: "ملفات بنكية · هيكل حي · AI" },
    where: { en: "GCC", ar: "دول الخليج" },
    liveUrl: "https://zacircle.com/en/",
    liveDomain: "zacircle.com",
    logo: "/products/logos/zacircle-logo.png",
    gallery: [
      { src: "/products/live/zacircle-og.png", width: 1200, height: 630 },
    ],
    ground: "#F3EDE2",
    tone: "light",
    focus: "60% 40%",
  },
  {
    id: "sarj",
    index: "08",
    time: "13:00",
    group: "hr-enterprise",
    name: { en: "SARJ (SarjHR)", ar: "سرج للموارد البشرية" },
    short: { en: "SARJ", ar: "سرج" },
    category: { en: "Saudi Cloud HR & Payroll", ar: "الموارد البشرية والرواتب السحابية (السعودية)" },
    moment: { en: "Payday", ar: "يوم الرواتب" },
    line: { en: "Payday in Riyadh. Checked against Saudi labour law first.", ar: "يوم الرواتب في الرياض، بعد مطابقتها مع نظام العمل السعودي." },
    summary: { en: "Arabic-first cloud HR and payroll platform built specifically around Saudi Labour Law, managing the full employee lifecycle from check-in to WPS payday.", ar: "منصة سحابية سعودية لإدارة الموارد البشرية والرواتب متوافقة مع نظام العمل السعودي، تدير رحلة الموظف بالكامل في منصة واحدة." },
    features: [
      { en: "Native Saudi Gov Integrations (Mudad مدد, GOSI التأمينات, Muqeem مقيم)", ar: "ربط حكومي مباشر مع مدد والتأمينات الاجتماعية ومقيم" },
      { en: "Automated Payroll & WPS Transfers", ar: "مسيرات رواتب آلية واعتمادات إلكترونية وتحويل حماية الأجور" },
      { en: "Biometric/Geo Attendance, Leave & KPI Performance", ar: "الحضور الجغرافي والبيومتري، الإجازات، وتقييم الأداء" },
      { en: "\"Ask SARJ\" Permission-Scoped Bilingual AI Assistant", ar: "مساعد ذكي (AI) باللغتين العربية والإنجليزية لفرز السير الذاتية وطلبات الموظفين" },
    ],
    platform: { en: "Mudad · GOSI · Muqeem · AI", ar: "مدد · التأمينات · مقيم · ذكاء اصطناعي" },
    where: { en: "Saudi Arabia", ar: "السعودية" },
    liveUrl: "https://www.sarj.sa/",
    liveDomain: "sarj.sa",
    logo: "/products/logos/sarj-logo.png",
    gallery: [
      { src: "/products/live/sarj-onboarding.webp", width: 1600, height: 1073 },
      { src: "/products/live/sarj-role-hr.webp", width: 960, height: 1192 },
      { src: "/products/live/sarj-riyadh.webp", width: 1920, height: 1072 },
    ],
    ground: "#F1E9DB",
    tone: "light",
    focus: "40% 50%",
  },
  {
    id: "loyalty-cards",
    index: "01",
    time: "16:10",
    group: "loyalty-consumer",
    name: { en: "Loyalty Cards", ar: "بطاقات الولاء" },
    category: { en: "Loyalty", ar: "الولاء" },
    moment: { en: "The tenth coffee", ar: "القهوة العاشرة" },
    line: { en: "The tenth coffee is free. The phone kept count.", ar: "القهوة العاشرة مجاناً، والهاتف هو من أحصى." },
    summary: { en: "Advanced loyalty management platform with native Apple Wallet integration to build sustainable customer relationships.", ar: "منصة متقدمة لإدارة الولاء مع تكامل Apple Wallet لبناء علاقات مستدامة مع العملاء." },
    features: [
      { en: "Loyalty Program Management", ar: "إدارة برامج الولاء" },
      { en: "Customer Tracking & Profiles", ar: "تتبع العملاء والملفات الشخصية" },
      { en: "Points & Rewards Engine", ar: "نقاط ومكافآت" },
      { en: "Native Apple Wallet Integration", ar: "تكامل Apple Wallet" },
    ],
    platform: { en: "iOS Wallet · POS · Web", ar: "محفظة رقمية · نقاط بيع · ويب" },
    gallery: [],
    ground: "#F6E4C6",
    tone: "light",
    focus: "50% 50%",
  },
  {
    id: "lms",
    index: "04",
    time: "17:30",
    group: "education-mobility",
    name: { en: "Learning Management System (LMS)", ar: "منصة إدارة التعلم" },
    short: { en: "LMS", ar: "منصة التعلم" },
    category: { en: "Education", ar: "التعليم" },
    moment: { en: "The evening lesson", ar: "درس المساء" },
    line: { en: "Lesson four, after hours, at her own pace.", ar: "الدرس الرابع، بعد الدوام، وبالسرعة التي تناسبها." },
    summary: { en: "All-in-one digital classroom and learning platform to create educational content, deliver courses, and measure student progress.", ar: "حل متكامل لإنشاء المحتوى التعليمي وتقديمه وقياس التقدم والمتابعة." },
    features: [
      { en: "Online Courses", ar: "دورات عبر الإنترنت" },
      { en: "Recorded Content Library", ar: "محتوى مسجل" },
      { en: "Quizzes & Assessments", ar: "اختبارات وتقييمات" },
      { en: "Student Progress Tracking", ar: "تتبع التقدم" },
    ],
    platform: { en: "Web · Mobile · Live Exams", ar: "ويب · جوال · اختبارات ذكية" },
    gallery: [],
    ground: "#F3D5A8",
    tone: "light",
    focus: "65% 50%",
  },
  {
    id: "kingwash",
    index: "10",
    time: "18:20",
    group: "loyalty-consumer",
    name: { en: "King Wash KW", ar: "كينغ واش الكويت" },
    category: { en: "On-Demand Automotive Care", ar: "خدمات العناية بالسيارات والحجز الفوري" },
    moment: { en: "The wash", ar: "غسيل السيارة" },
    line: { en: "A car gets its shine back, booked from the sofa.", ar: "سيارةٌ تستعيد لمعانها، والحجز تمّ من الأريكة." },
    summary: { en: "Premium digital booking platform and luxury automotive care experience for car washing, detailing, and polishing in Kuwait.", ar: "منصة رقمية فاخرة لحجز خدمات غسيل، تلميع، والعناية المتكاملة بالسيارات في الكويت." },
    features: [
      { en: "Seamless Mobile Booking & Package Selection", ar: "حجز فوري وسلس للباقات والمواعيد عبر الجوال" },
      { en: "Luxury Detailing, Polishing & Protection Tiers", ar: "باقات متخصصة للغسيل الفاخر، التلميع، وحماية السيارات" },
      { en: "Customer Scheduling & Service Tracking", ar: "إدارة المواعيد وتتبع حالة الخدمة" },
    ],
    platform: { en: "Kuwait · Mobile Web · CRM", ar: "الكويت · حجز جوال · تتبع مباشر" },
    where: { en: "Kuwait", ar: "الكويت" },
    liveUrl: "https://kingwashkw.com/",
    liveDomain: "kingwashkw.com",
    logo: "/products/logos/kingwash-logo.jpg",
    gallery: [
      { src: "/products/live/kingwash-detail.jpg", width: 1280, height: 853 },
      { src: "/products/live/kingwash-van.png", width: 669, height: 373 },
    ],
    ground: "#FFB951",
    tone: "light",
    focus: "55% 55%",
  },
  {
    id: "petlife",
    index: "07",
    time: "19:10",
    group: "loyalty-consumer",
    name: { en: "PetLife", ar: "بت لايف" },
    category: { en: "Consumer Ecosystem & Pet Care", ar: "رعاية الحيوانات الأليفة والسجلات الذكية" },
    moment: { en: "The evening walk", ar: "نزهة المساء" },
    line: { en: "Evening walk: done. The whole house can see it.", ar: "نزهة المساء: تمّت. وكلّ من في البيت يرى ذلك." },
    summary: { en: "Multi-language (5 languages including RTL Arabic) pet care, provenance-backed veterinary records, household task sharing, and QR lost-pet recovery ecosystem.", ar: "منظومة شاملة بخمس لغات (تتضمن العربية) لإدارة حياة الحيوانات الأليفة، السجلات البيطرية الموثقة، مهام الرعاية اليومية، واستعادة الحيوانات المفقودة عبر QR." },
    features: [
      { en: "Shared Household Care (\"Today\" Checklist & Reminders)", ar: "جدولة ومشاركة مهام الرعاية اليومية بين أفراد العائلة" },
      { en: "Provenance Medical Records & \"Show the Vet\" Mode", ar: "سجلات صحية موثقة المصدر مع وضع العرض السريع للطبيب البيطري" },
      { en: "Expiring Care Packets for Sitters & Boarding", ar: "روابط رعاية مؤقتة ومحددة الصلاحية لمقدمي الرعاية" },
      { en: "Privacy-First QR Lost Mode & Private \"Pack\" Feed", ar: "بطاقة QR ذكية لاستعادة الحيوان المفقود مع حماية خصوصية المالك" },
    ],
    platform: { en: "Household · Vet · QR Recovery", ar: "العائلة · العيادة · طوارئ QR" },
    where: { en: "Five languages", ar: "خمس لغات" },
    liveUrl: "https://petlife-landing.vercel.app/",
    liveDomain: "petlife-landing.vercel.app",
    logo: "/products/logos/petlife-icon.svg",
    gallery: [
      { src: "/products/live/petlife-og.png", width: 1200, height: 630 },
    ],
    ground: "#4A1F6E",
    tone: "dark",
    focus: "50% 45%",
  },
];

export const productGroups: { id: ProductGroup | "all"; label: Bi }[] = [
  { id: "all", label: { en: "All", ar: "الكل" } },
  { id: "hr-enterprise", label: { en: "HR & Enterprise", ar: "الموارد البشرية والأعمال" } },
  { id: "education-mobility", label: { en: "Education & Mobility", ar: "التعليم والنقل" } },
  { id: "loyalty-consumer", label: { en: "Loyalty & Consumer", ar: "الولاء وخدمات الأفراد" } },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

/** The product the day reaches next (wraps from the evening walk back to the school run). */
export function nextProduct(id: string): Product {
  const at = products.findIndex((product) => product.id === id);
  return products[(at + 1) % products.length];
}

/** Name for lists and links: the short form if there is one, else the name without its parenthesis. */
export const shortName = (product: Product, lang: Locale) =>
  product.short?.[lang] ?? product.name[lang].replace(/ \(.*\)$/, "");

/** Name for headings: in full, without the parenthesis. */
export const fullName = (product: Product, lang: Locale) => product.name[lang].replace(/ \(.*\)$/, "");

export const momentVideo = (id: string) => `/film/moments/${id}.mp4`;
export const momentPoster = (id: string) => `/film/moments/${id}.jpg`;

export const pick = (value: Bi, lang: Locale) => value[lang];
