// ===== ضيف مشاريعك هنا: سطر لكل مشروع =====
// add('النوع', 'الاسم', 'الرابط', { image, ar, en, tags, color, embed })
//   النوع: salla | zid | wordpress | code
//   image: صورة في public/projects (اختياري، من غيرها بيتعمل غلاف تلقائي)
//   embed: false  لو الموقع رافض يفتح جوه البورتفوليو (بيفتح في تاب جديد)
const colors = { salla: '#8fb8a8', zid: '#c98f6b', wordpress: '#7fa6c9', code: '#d4a95a' };

/* @__NO_SIDE_EFFECTS__ */
const add = (type, name, url, o = {}) => ({
  id: url, type, name, url, color: colors[type], tags: [], ar: '', en: '', embed: true, ...o,
});

/* @__NO_SIDE_EFFECTS__ */
const demo = (n, name, color, tags, ar, en) =>
  add('code', name, `https://abdulrahman1285.github.io/temp${n}/`, { image: `./projects/temp${n}.webp`, color, tags, ar, en });

// الرابط بشكل مقروء (من غير https ومع فك ترميز العربي)
export const shortUrl = (url) => decodeURI(url.replace('https://', ''));

export const projects = [
  // سلة وزد بيمنعوا فتح المتجر جوه موقع تاني، فلازم embed: false
  add('zid', 'Figabs', 'https://figabs-sa.com/', { image: './projects/figabs.webp', embed: false, ar: 'فيقابس: متجر عود ودهن عود وعطور ومباخر فاخرة.', en: 'Store for oud, oud oil, perfumes and luxury incense burners.' }),
  add('salla', 'Ajeep Store', 'https://ajeepstore.com/ar', { image: './projects/ajeep.webp', embed: false, ar: 'عجيب ستور: متجر إلكترونيات وأدوات منزلية واكسسوارات جوال.', en: 'Store for electronics, home tools and phone accessories.' }),
  add('wordpress', 'Alekhtyar Alamthal', 'https://alekhtyar-alamthal.com/', { image: './projects/alekhtyar.webp', embed: false, ar: 'الاختيار الأمثل: موقع حجز فنادق في مكة والمدينة.', en: 'Hotel booking site for Makkah and Madinah.' }),
  add('zid', 'Awani Alasala', 'https://awanialasala.com/', { image: './projects/awani.webp', embed: false, ar: 'أواني الأصالة: متجر أواني ومستلزمات طبخ.', en: 'Store for cookware and kitchen supplies.' }),
  add('salla', 'Naab3 Alkhair', 'https://naab3alkhair.sa/', { image: './projects/naab3.webp', embed: false, ar: 'جمعية نبع الخير لسقيا الماء بعسير: موقع للتبرع لمشاريع المياه.', en: 'Donation site for a water charity in Asir, Saudi Arabia.' }),
  add('salla', 'Wdwh', 'https://wdwh2030.com/ar/', { image: './projects/wdwh.webp', embed: false, ar: 'متجر وضوح للمستهلك السعودي.', en: 'Online store for shoppers in Saudi Arabia.' }),
  add('wordpress', 'Alabanos', 'https://alabanos-sa.com/', { image: './projects/alabanos.webp', ar: 'الأبنوس: صفحة هبوط لخدمات الديكور والتشطيب والخزائن.', en: 'Landing page for decor, finishing and cabinet services.' }),
  add('salla', 'Fan Lamea', 'https://fan-lamea.com/%D8%A7%D8%AD%D8%B3%D8%A8-%D8%A7%D9%84%D8%AA%D9%83%D9%84%D9%81%D8%A9-%D8%A8%D9%86%D9%81%D8%B3%D9%83/page-270738813', { image: './projects/fanlamea.webp', embed: false, ar: 'الفن اللامع: حاسبة تكلفة خدمات حمامات السباحة جوه المتجر.', en: 'Swimming pool service cost calculator inside the store.' }),
  add('wordpress', 'Alam Altatweriah', 'https://alam-altatweriah.com/', { embed: false }),
  add('code', 'SVG Host', 'https://svg-host.abdobarakat385.workers.dev/', { image: './projects/svghost.webp', ar: 'أداة ويب ترفع عليها ملف SVG وتاخد لينك مباشر.', en: 'Web tool that turns an uploaded SVG into a direct link.' }),

  demo(1, 'Leon Agency', '#19c8a5', ['HTML', 'CSS'], 'قالب بسيط وأنيق لوكالة إبداعية.', 'A clean, minimal template for a creative agency.'),
  demo(2, 'Kasper', '#10a8d8', ['HTML', 'CSS'], 'موقع شركة متكامل: خدمات ومعرض أعمال وأسعار وتواصل.', 'Full company site: services, portfolio, pricing and contact.'),
  demo(3, 'Barakat World', '#2aa4f4', ['HTML', 'CSS'], 'موقع شخصي للمقالات والمعرض والمميزات.', 'Personal site with articles, a gallery and features.'),
  demo(5, 'Amelia Portfolio', '#22e6d0', ['HTML', 'CSS', 'JavaScript'], 'بورتفوليو داكن لمطوّر ويب بتأثيرات مضيئة.', 'A dark developer portfolio with glowing effects.'),
  demo(7, 'Coffee House', '#f3961c', ['HTML', 'CSS', 'JavaScript'], 'موقع كافيه: منيو وآراء العملاء ومعرض صور.', 'Coffee shop site with menu, testimonials and gallery.'),
];
