import type { Bi } from "@/lib/products";

export interface Service {
  id: string;
  index: string;
  name: Bi;
  description: Bi;
  tags: string[];
}

/** The eight things Hamzah does for other people's products. */
export const services: Service[] = [
  {
    id: "staff-augmentation",
    index: "01",
    name: { en: "Staff Augmentation", ar: "تعزيز الفرق التقنية" },
    description: {
      en: "Vetted engineers who join your team, your tools and your stand-up. A first candidate within 24 hours of the brief.",
      ar: "مهندسون مُختارون ينضمّون إلى فريقك وأدواتك واجتماعاتك اليومية. وأول مرشّح خلال 24 ساعة من الطلب.",
    },
    tags: ["React", "Node.js", "Python", "AWS"],
  },
  {
    id: "software-development",
    index: "02",
    name: { en: "Software Development", ar: "تطوير البرمجيات" },
    description: {
      en: "Products built end to end: mobile, web and the APIs underneath. The same team that ships our own ten.",
      ar: "منتجات تُبنى من أولها إلى آخرها: الجوال والويب والواجهات البرمجية التي تحتها. الفريق نفسه الذي يبني منتجاتنا العشرة.",
    },
    tags: ["Mobile", "Web", "APIs"],
  },
  {
    id: "ui-ux-design",
    index: "03",
    name: { en: "UI/UX Design", ar: "تصميم واجهات وتجربة المستخدم" },
    description: {
      en: "Interfaces designed in Figma, tested as prototypes, and handed over as a system your developers can build from.",
      ar: "واجهات تُصمَّم في Figma، وتُختبر كنماذج أولية، وتُسلَّم كنظام تصميم يبني عليه مطوّروك.",
    },
    tags: ["Figma", "Design Systems", "Prototyping"],
  },
  {
    id: "cloud-devops",
    index: "04",
    name: { en: "Cloud & DevOps", ar: "السحابة و DevOps" },
    description: {
      en: "Infrastructure on AWS and GCP, packaged with Docker, and released by pipeline rather than by hand.",
      ar: "بنية سحابية على AWS و GCP، بحاويات Docker، وإصدارات تمرّ عبر خطوط نشر آلية لا باليد.",
    },
    tags: ["AWS", "GCP", "Docker"],
  },
  {
    id: "ai-automation",
    index: "05",
    name: { en: "AI & Automation", ar: "الذكاء الاصطناعي والأتمتة" },
    description: {
      en: "Machine learning, LLM features and process automation, added where they take real work off someone's desk.",
      ar: "تعلّم الآلة، ومزايا النماذج اللغوية، وأتمتة العمليات — حيث ترفع عملاً حقيقياً عن مكتب أحدهم.",
    },
    tags: ["ML", "LLMs", "RPA"],
  },
  {
    id: "branding",
    index: "06",
    name: { en: "Branding & Design", ar: "الهوية البصرية والتصميم" },
    description: {
      en: "Identity, strategy and guidelines for products that need a name and a face before they launch.",
      ar: "هوية واستراتيجية وإرشادات لمنتجات تحتاج اسماً ووجهاً قبل أن تُطلَق.",
    },
    tags: ["Identity", "Strategy", "Guidelines"],
  },
  {
    id: "qa",
    index: "07",
    name: { en: "Quality Assurance", ar: "ضمان الجودة والاختبار" },
    description: {
      en: "Automated suites, manual passes and performance tests, so that release day is an ordinary day.",
      ar: "اختبارات آلية ويدوية واختبارات أداء، كي يكون يوم الإصدار يوماً عادياً.",
    },
    tags: ["Automation", "Manual", "Performance"],
  },
  {
    id: "consultancy",
    index: "08",
    name: { en: "Tech Consultancy", ar: "الاستشارات التقنية" },
    description: {
      en: "Architecture reviews, technology strategy, and migrations off systems that have run out of road.",
      ar: "مراجعات للبنية التقنية، واستراتيجية تقنية، وترحيل عن أنظمة لم تعد تكفي.",
    },
    tags: ["Architecture", "Strategy", "Migration"],
  },
];

/** Names shown in the "trusted by" line, with the logo files the repo already holds. */
export const clients = [
  { name: "Burgan Bank", mark: "/clients/burgan-bank-mark.png", w: 44, h: 46 },
  { name: "Basathalak", mark: "/clients/basathalak-mark.png", w: 50, h: 50 },
  { name: "TaaleemX", mark: "/clients/taaleemx.svg", w: 38, h: 54 },
  { name: "KashNow", mark: "/clients/kashnow.svg", w: 58, h: 46 },
  { name: "Eva Pharma", mark: "/clients/eva-pharma.svg", w: 92, h: 52 },
  { name: "Cardix", mark: "/clients/cardix-mark.png", w: 106, h: 44 },
  { name: "Naqood Holding", mark: "/clients/naqood-holding.png", w: 124, h: 37 },
  { name: "Hive Studios", mark: "/clients/hive-studios.png", w: 112, h: 42 },
] as const;

/** Example time zones for the shared-hours instrument. Not a list of offices. */
export const overlapZones = [
  { id: "Africa/Cairo", name: { en: "Cairo", ar: "القاهرة" } },
  { id: "Asia/Amman", name: { en: "Amman", ar: "عمّان" } },
  { id: "Europe/Istanbul", name: { en: "Istanbul", ar: "إسطنبول" } },
  { id: "Asia/Karachi", name: { en: "Karachi", ar: "كراتشي" } },
  { id: "Europe/Lisbon", name: { en: "Lisbon", ar: "لشبونة" } },
  { id: "America/Sao_Paulo", name: { en: "São Paulo", ar: "ساو باولو" } },
  { id: "Asia/Kuala_Lumpur", name: { en: "Kuala Lumpur", ar: "كوالالمبور" } },
] as const;
