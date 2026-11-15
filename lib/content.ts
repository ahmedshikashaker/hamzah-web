import { Locale } from "@/lib/i18n/config";
import {
  brandIdentity,
  getProductsForLocale,
  getServicesForLocale,
  productsSuite,
  coreServicesSuite,
} from "@/lib/products-data";
import { siteConfig } from "@/lib/site";

export { siteConfig };

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Careers", href: "/careers" },
];

export const hero = {
  badge: "Elite Remote Talent · Software House · Venture Studio",
  headline: brandIdentity.heroHeadline.en,
  headlineAccent: brandIdentity.heroHeadlineAccent.en,
  subheadline: brandIdentity.valueProposition.en,
  stats: brandIdentity.metrics.map((m) => ({
    value: m.value,
    label: m.label.en,
  })),
  primaryCta: {
    label: "Hire Elite Talent",
    href: "#contact",
  },
  secondaryCta: {
    label: "Explore 10 Products",
    href: "/en/products",
  },
};

export const trustedClients: {
  name: string;
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
  mark: { src: string; w: number; h: number };
  wordmark?: boolean;
}[] = [
  {
    name: "Burgan Bank",
    logoSrc: "/clients/burgan-bank.webp",
    logoWidth: 460,
    logoHeight: 460,
    mark: { src: "/clients/burgan-bank-mark.png", w: 44, h: 46 },
  },
  {
    name: "Basathalak",
    logoSrc: "/clients/basathalak.png",
    logoWidth: 128,
    logoHeight: 128,
    mark: { src: "/clients/basathalak-mark.png", w: 50, h: 50 },
  },
  {
    name: "TaaleemX",
    logoSrc: "/clients/taaleemx.svg",
    logoWidth: 88,
    logoHeight: 123,
    mark: { src: "/clients/taaleemx.svg", w: 38, h: 54 },
  },
  {
    name: "KashNow",
    logoSrc: "/clients/kashnow.svg",
    logoWidth: 75,
    logoHeight: 60,
    mark: { src: "/clients/kashnow.svg", w: 58, h: 46 },
    wordmark: true,
  },
  {
    name: "Eva Pharma",
    logoSrc: "/clients/eva-pharma.svg",
    logoWidth: 97,
    logoHeight: 54,
    mark: { src: "/clients/eva-pharma.svg", w: 92, h: 52 },
    wordmark: true,
  },
  {
    name: "Cardix",
    logoSrc: "/clients/cardix.png",
    logoWidth: 1280,
    logoHeight: 575,
    mark: { src: "/clients/cardix-mark.png", w: 106, h: 44 },
    wordmark: true,
  },
  {
    name: "Naqood Holding",
    logoSrc: "/clients/naqood-holding.png",
    logoWidth: 146,
    logoHeight: 43,
    mark: { src: "/clients/naqood-holding.png", w: 124, h: 37 },
    wordmark: true,
  },
  {
    name: "Hive Studios",
    logoSrc: "/clients/hive-studios.png",
    logoWidth: 107,
    logoHeight: 40,
    mark: { src: "/clients/hive-studios.png", w: 112, h: 42 },
    wordmark: true,
  },
];

export const howItWorks = [
  {
    step: "01",
    title: "Architecture & Scope Brief",
    description:
      "Share your engineering roadmap, target roles, or platform requirements. Our principal architects align on stack, SLA, and time-zone overlap.",
    icon: "clipboard",
  },
  {
    step: "02",
    title: "24-Hour Vetted Match",
    description:
      "Receive a curated shortlist from our top 3% global talent network — or configure one of our 10 ready-to-launch enterprise platforms.",
    icon: "search",
  },
  {
    step: "03",
    title: "Technical Deep-Dive & Trial",
    description:
      "Meet pre-vetted senior specialists, review live code & architecture walkthroughs, or test-drive a white-labeled platform sandbox.",
    icon: "users",
  },
  {
    step: "04",
    title: "Ship Fast & Scale Cleanly",
    description:
      "Embed engineers into your Slack/GitHub on day one while Hamzah handles global payroll, compliance, QA, and cloud scaling.",
    icon: "rocket",
  },
];

export const whyHamzah = [
  {
    title: "Top 3% Engineering Bar",
    description:
      "Every specialist passes live system design, algorithmic code reviews, and communication assessments before joining.",
    icon: "shield",
    stat: "3%",
    statLabel: "Acceptance Rate",
  },
  {
    title: "Synchronous Time Zones",
    description:
      "Guaranteed 4+ hours of live workday overlap across MENA, Europe, and US East/West engineering schedules.",
    icon: "clock",
    stat: "4+",
    statLabel: "Hours Overlap",
  },
  {
    title: "Transparent Zero-Markup Billing",
    description:
      "Predictable monthly retainers and milestone structures with zero hidden placement or compliance fees.",
    icon: "dollar",
    stat: "0%",
    statLabel: "Hidden Fees",
  },
  {
    title: "Elastic Squad Scaling",
    description:
      "Scale from 1 principal engineer to a full cross-functional product squad with flexible 30-day agility.",
    icon: "layers",
    stat: "30",
    statLabel: "Day Flexibility",
  },
  {
    title: "Dedicated Delivery Partner",
    description:
      "A senior technical delivery lead monitors velocity, code quality, and onboarding continuity around the clock.",
    icon: "star",
    stat: "24/7",
    statLabel: "Partner Support",
  },
  {
    title: "Global Talent & Venture Ecosystem",
    description:
      "1,000+ engineers across 80+ countries powering 10 battle-tested SaaS platforms in production.",
    icon: "globe",
    stat: "80+",
    statLabel: "Countries",
  },
];

export const services = coreServicesSuite.map((s, idx) => ({
  id: s.id,
  title: s.title.en,
  description: s.description.en,
  icon: s.icon,
  featured: idx < 4,
  tags: s.tags,
}));

export const products = productsSuite.map((p) => ({
  id: p.id,
  index: p.index,
  title: p.title.en,
  category: p.category.en,
  description: p.summary.en,
  features: p.features.map((f) => f.en),
  imageSrc: p.imageSrc ?? "/products/hrms.jpg",
  imageAlt: p.imageAlt.en,
  liveUrl: p.liveUrl,
  accentHex: p.accentHex,
}));

export const testimonials = [
  {
    quote:
      "Hamzah LLC transformed our engineering velocity. Their remote specialists integrated into our core squad in 48 hours and shipped critical fintech infrastructure ahead of schedule.",
    author: "Mohammed Al-Ahmad",
    role: "Chief Technology Officer",
    company: "KashNow",
    avatar: "MA",
  },
  {
    quote:
      "Between their 24-hour talent matching and ready-to-launch platforms, Hamzah saved us months of R&D and recruitment. We have since scaled five more senior engineers with them.",
    author: "Sarah Mohamed",
    role: "Chief Executive Officer",
    company: "Haven",
    avatar: "SM",
  },
];

export const careersBenefits = [
  {
    title: "Career Growth",
    description: "Clear growth paths with skill development, mentorship, and advancement opportunities.",
    icon: "trending",
  },
  {
    title: "Remote-First Culture",
    description: "Work from anywhere with flexible hours that respect your personal life.",
    icon: "home",
  },
  {
    title: "Global Projects",
    description: "Work on exciting projects with innovative companies across industries.",
    icon: "globe",
  },
  {
    title: "Competitive Compensation",
    description: "Top-tier pay that reflects your skills and experience level.",
    icon: "dollar",
  },
];

export interface OpenPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  applyHref: string;
}

export const openPositions: OpenPosition[] = [];

export const serviceTypes = [
  "Product Demo",
  "Staff Augmentation",
  "Software Development",
  "UI/UX Design",
  "Cloud & DevOps",
  "AI & Automation",
  "Branding & Design",
  "Quality Assurance",
  "Tech Consultancy",
  "Other",
];

const arHowItWorks = [
  {
    title: "تحديد المتطلبات والبنية التقنية",
    description:
      "شاركنا خارطة طريق منتجك أو المهارات المطلوبة أو المنصة المستهدفة ليحدد مهندسونا الرئيسيون أفضل نموذج تنفيذ.",
  },
  {
    title: "ترشيح نخبة الكفاءات خلال 24 ساعة",
    description:
      "احصل على قائمة مرشحين مختارة من أفضل 3% عالمياً، أو اختر إحدى منصاتنا العشر الجاهزة للإطلاق الفوري.",
  },
  {
    title: "مقابلة تقنية وتجربة عملية",
    description:
      "قابل المهندسين المرشحين وراجع نماذج أعمالهم، أو اختبر نسخة حية مخصصة بهوية شركتك من منصاتنا.",
  },
  {
    title: "انطلق بسرعة وتوسّع بثبات",
    description:
      "يندمج الفريق مع أدواتك منذ اليوم الأول، بينما تتولى حمزة العقود والرواتب وضمان الجودة والتوسع السحابي.",
  },
];

const arWhyHamzah = [
  {
    title: "أفضل 3% من الكفاءات الهندسية",
    description: "يمر كل مهندس باختبارات تصميم الأنظمة ومراجعة الكود وتقييم التواصل قبل الانضمام.",
    statLabel: "معدل القبول",
  },
  {
    title: "توافق حي مع منطقتك الزمنية",
    description: "تداخل مضمون لأكثر من 4 ساعات عمل يومية مع فرق الخليج والشرق الأوسط وأوروبا وأمريكا.",
    statLabel: "ساعات تداخل",
  },
  {
    title: "تسعير واضح وشفاف",
    description: "تكلفة شهرية واضحة ومحددة مسبقاً بدون أي رسوم توظيف أو تكاليف مخفية.",
    statLabel: "رسوم مخفية",
  },
  {
    title: "مرونة عالية في التوسع",
    description: "وسّع فريقك من مهندس واحد إلى فريق منتج متكامل بمرونة تعاقدية مدتها 30 يوماً.",
    statLabel: "يوم مرونة",
  },
  {
    title: "شريك نجاح تقني مخصص",
    description: "مدير تسليم هندسي يتابع جودة الكود وسرعة الإنجاز واستقرار الفريق على مدار الساعة.",
    statLabel: "دعم متواصل",
  },
  {
    title: "منظومة عالمية للمواهب والمنتجات",
    description: "أكثر من 1,000 مهندس في 80+ دولة يطورون ويشغلون 10 منصات برمجية رائدة.",
    statLabel: "دولة",
  },
];

const arTestimonials = [
  {
    quote:
      "نقلت Hamzah LLC سرعة الإنجاز الهندسي لدينا إلى مستوى جديد كلياً. اندمج مهندسوهم خلال 48 ساعة وأطلقوا بنية تقنية مالية حيوية قبل الموعد المحدد.",
  },
  {
    quote:
      "ما بين سرعة الترشيح خلال 24 ساعة والمنصات الجاهزة للإطلاق، وفرت علينا حمزة أشهراً من البحث والتطوير، وقمنا بتوظيف 5 مهندسين إضافيين معهم.",
  },
];

const arCareersBenefits = [
  {
    title: "نمو مهني",
    description: "مسارات نمو واضحة مع تطوير مهارات وإرشاد وفرص تقدم حقيقية.",
  },
  {
    title: "ثقافة عمل عن بُعد",
    description: "مرونة في العمل من أي مكان مع توازن أفضل بين الحياة والعمل.",
  },
  {
    title: "مشاريع عالمية",
    description: "فرصة للعمل على مشاريع مؤثرة مع شركات مبتكرة في قطاعات متنوعة.",
  },
  {
    title: "تعويضات تنافسية",
    description: "مكافآت عادلة تعكس خبرتك وقيمة تأثيرك في الفريق.",
  },
];

export function getLocalizedHowItWorks(lang: Locale) {
  if (lang !== "ar") return howItWorks;
  return howItWorks.map((item, index) => ({ ...item, ...arHowItWorks[index] }));
}

export function getLocalizedWhyHamzah(lang: Locale) {
  if (lang !== "ar") return whyHamzah;
  return whyHamzah.map((item, index) => ({ ...item, ...arWhyHamzah[index] }));
}

export function getLocalizedServices(lang: Locale) {
  return getServicesForLocale(lang);
}

export function getLocalizedProducts(lang: Locale) {
  return getProductsForLocale(lang);
}

export function getLocalizedTestimonials(lang: Locale) {
  if (lang !== "ar") return testimonials;
  return testimonials.map((item, index) => ({ ...item, ...arTestimonials[index] }));
}

export function getLocalizedCareersBenefits(lang: Locale) {
  if (lang !== "ar") return careersBenefits;
  return careersBenefits.map((item, index) => ({ ...item, ...arCareersBenefits[index] }));
}
