// كل محتوى الموقع هنا: عدّل النصوص أو ضيف مشروع جديد من الملف ده بس
// قسم المشاريع مخفي مؤقتاً. خليها true عشان يرجع هو ولينكاته (المشاريع نفسها في projects.js)
export const showProjects = false;

export const contact = {
  email: 'abdobarakat219@gmail.com',
  phone: '+201208217018',
  whatsapp: 'https://wa.me/201208217018',
  github: 'https://github.com/abdulrahman1285',
  cv: './Abdulrahman-Barakat-CV.pdf',
};

export const devSkills = [
  { name: 'HTML', level: 5 }, { name: 'CSS', level: 4 }, { name: 'JavaScript', level: 3 },
  { name: 'PHP', level: 3 }, { name: 'MySQL', level: 3 }, { name: 'Python', level: 2 },
];
export const tools = ['Salla', 'Zid', 'WordPress', 'React', 'Vue.js', 'Tailwind CSS', 'GSAP', 'Git & GitHub'];
export const accSkills = [
  { name: 'QuickBooks', level: 4 }, { name: 'Peachtree', level: 4 }, { name: 'ERP Systems', level: 4 },
  { name: 'Microsoft Office', level: 4 }, { name: 'Tax e-System', level: 4 },
];

export const text = {
  ar: {
    nav: { about: 'عنّي', skills: 'المهارات', services: 'الخدمات', ...(showProjects && { projects: 'المشاريع' }), journey: 'الرحلة', contact: 'تواصل' },
    menu: 'القائمة', theme: { dark: 'الوضع الفاتح', light: 'الوضع الغامق' }, toTop: 'ارجع لأول الصفحة', wa: 'كلمني على واتساب',
    build: {
      kicker: 'بشتغل إزاي', title: 'من تصميم Figma لموقع شغال',
      platforms: [['salla', 'متجر سلة / زد'], ['wp', 'ووردبريس']],
      steps: {
        salla: [
          ['مراجعة تصميم Figma', 'براجع الأول كل الصفحات: المقاسات والألوان والخطوط وشكل الموبايل، وبنتفق على أي تعديل قبل ما أبدأ.'],
          ['تجهيز الكود المناسب', 'بحدد إيه اللي الثيم بيعمله لوحده وإيه محتاج CSS و JavaScript مخصوص، وبجهز الكود على مقاس التصميم.'],
          ['تنفيذ المتجر', 'بركّب الكود على متجرك في سلة أو زد وأظبط الأقسام والمنتجات لحد ما يطابق التصميم.'],
          ['الاختبار والمراجعة', 'بجرّب المتجر على الموبايل والكمبيوتر، وبعمل طلب تجريبي من أول السلة لحد الدفع.'],
          ['التسليم والإطلاق', 'المتجر بيتنشر، وبشرحلك إزاي تضيف منتجاتك وتتابع طلباتك.'],
        ],
        wp: [
          ['مراجعة تصميم Figma', 'براجع الأول كل الصفحات: المقاسات والألوان والخطوط وشكل الموبايل، وبنتفق على أي تعديل قبل ما أبدأ.'],
          ['اختيار الإضافات (Plugins)', 'بعد المراجعة بشوف الموقع محتاج إضافات إيه، وبختار المناسب بس من غير زيادة تتقّل الموقع.'],
          ['تنفيذ الموقع', 'ببني الصفحات حسب التصميم، وبربط الإضافات وأظبط إعداداتها.'],
          ['الاختبار والمراجعة', 'بجرّب الموقع على الموبايل والكمبيوتر، وبتأكد إن النماذج والدفع والسرعة مظبوطين.'],
          ['التسليم والإطلاق', 'الموقع بيتنشر، وبشرحلك إزاي تديره من لوحة التحكم.'],
        ],
      },
      files: { salla: ['design.fig', 'custom.css', 'your-store.com', 'testing', 'your-store.com'], wp: ['design.fig', 'wp-admin / plugins', 'your-site.com', 'testing', 'your-site.com'] },
      notes: ['المسافة 24px', 'شكل الموبايل معتمد'],
      plugins: [['cart', 'WooCommerce', 'المتجر والمنتجات'], ['card', 'بوابة الدفع', 'استقبال الفلوس'], ['truck', 'الشحن', 'المناطق والأسعار'], ['search', 'SEO', 'الظهور في جوجل'], ['bolt', 'الكاش', 'سرعة الموقع']],
      checks: ['الموبايل والتابلت', 'الكمبيوتر', 'طلب تجريبي', 'الدفع', 'السرعة'],
      shop: 'متجرك', headline: 'تشكيلة الموسم وصلت', sub: 'شحن سريع ودفع آمن', buy: 'أضف للسلة', toast: 'طلب جديد!', stamp: 'اتطلق' },
    hero: {
      hello: 'أهلاً، أنا', first: 'عبدالرحمن', last: 'بركات',
      roles: ['مطوّر Front-end', 'مطوّر ووردبريس', 'مطوّر متاجر سلة وزد', 'محاسب بيكتب كود'],
      intro: 'عملت أكتر من 200 متجر على سلة وزد و70 موقع ووردبريس، وبفهم لغة الأرقام كمان. يعني مشروعك يطلع شكله حلو وحساباته مظبوطة.',
      work: 'شوف شغلي', start: 'ابدأ مشروعك', cv: 'حمّل الـ CV', available: 'متاح لمشاريع جديدة', scroll: 'انزل لتحت',
    },
    about: {
      kicker: 'عنّي', title: 'كود نضيف وعقلية محاسب',
      body: 'خريج تجارة قسم محاسبة من جامعة المنصورة، ودخلت البرمجة من باب الشغف. بصمم وببرمج مواقع من أول الواجهة لحد قاعدة البيانات، وخبرتي في المحاسبة وأنظمة ERP بتخليني أفهم احتياج الشركات مش بس أنفذ الطلب.',
      stats: ['متجر على سلة وزد', 'موقع ووردبريس', 'تقنيات برمجة', 'كورسات معتمدة'],
    },
    skills: { kicker: 'المهارات', title: 'عِدّة الشغل', dev: 'البرمجة', acc: 'المحاسبة والأنظمة', tools: 'وكمان بشتغل بـ' },
    services: {
      kicker: 'الخدمات', title: 'أقدر أساعدك في إيه',
      items: [
        ['store', 'متاجر سلة وزد', 'تجهيز وتصميم المتجر وتخصيص شكله عشان يبيع، من الثيم لحد الإطلاق.'],
        ['web', 'مواقع ووردبريس', 'مواقع شركات ومتاجر على ووردبريس، سهل تديرها بنفسك.'],
        ['code', 'مواقع وواجهات', 'لاندنج بيدج ومواقع شركات متجاوبة مع الموبايل وبحركات تشد العين.'],
        ['braces', 'تطبيقات ويب', 'لوحات تحكم وأنظمة بـ PHP و MySQL من الواجهة لقاعدة البيانات.'],
        ['sum', 'حلول محاسبية', 'فهم للدورة المستندية وأنظمة ERP و QuickBooks عشان النظام يخدم شغلك فعلاً.'],
      ],
    },
    projects: { kicker: 'المشاريع', title: 'دوس وجرّب', hint: 'دوس على أي مشروع وجرّبه', open: 'شغّل المشروع', more: 'عرض المزيد', ask: 'اطلب نماذج على واتساب', soon: 'النماذج بتتضاف قريب. تقدر تطلبها دلوقتي.',
      filters: { all: 'الكل', salla: 'سلة', zid: 'زد', wordpress: 'ووردبريس', code: 'برمجة' }, counts: { salla: 'سلة', zid: 'زد', wordpress: '+70' } },
    preview: { close: 'اقفل', reload: 'حدّث', external: 'افتح في تاب جديد', prev: 'السابق', next: 'التالي', desktop: 'كمبيوتر', tablet: 'تابلت', mobile: 'موبايل', loading: 'بيحمّل المشروع…', blocked: 'الموقع ده بيفتح في تاب مستقل.' },
    journey: {
      kicker: 'الرحلة', title: 'الخبرة والتعليم والكورسات',
      items: [
        ['مارس 2025 – حتى الآن', 'مطوّر Front-end', 'TAR-Group — المنصورة'],
        ['2022', 'بكالوريوس تجارة — محاسبة', 'كلية التجارة، جامعة المنصورة'],
        ['2023 – 2024', 'تكنولوجيا الذكاء الاصطناعي (المستوى الأول)', 'جامعة المنصورة'],
        ['Full Stack', 'بناء مواقع الويب', 'HTML · CSS · JavaScript · Vue.js · PHP · MySQL — المنصورة'],
        ['محاسبة', 'إعداد المحاسب الشامل والمحاسب المالي المحترف', 'جامعة المنصورة'],
        ['ERP', 'Onyx ERP — المسار المالي', 'جامعة المنصورة'],
        ['Office', 'Microsoft Office Specialist', 'جامعة المنصورة'],
      ],
    },
    contact: {
      kicker: 'تواصل', title: 'عندك فكرة؟ يلا ننفذها', place: 'المحلة الكبرى، الغربية — مصر',
      name: 'اسمك', msg: 'رسالتك', send: 'ابعت على واتساب', mail: 'الإيميل', call: 'اتصل بيا', copied: 'اتنسخ ✓', copy: 'انسخ الإيميل',
      greet: (n) => `أهلاً عبدالرحمن، أنا ${n}.`,
      order: 'اطلب مشروعك في خطوتين', change: 'غيّر', want: 'محتاج', types: [['store', 'متجر سلة أو زد'], ['web', 'موقع ووردبريس'], ['code', 'برمجة خاصة'], ['plus', 'حاجة تانية']],
    },
    footer: 'اتبنى بـ React و GSAP',
  },
  en: {
    nav: { about: 'About', skills: 'Skills', services: 'Services', ...(showProjects && { projects: 'Projects' }), journey: 'Journey', contact: 'Contact' },
    menu: 'Menu', theme: { dark: 'Light mode', light: 'Dark mode' }, toTop: 'Back to top', wa: 'Chat on WhatsApp',
    build: {
      kicker: 'How I work', title: 'From a Figma design to a live site',
      platforms: [['salla', 'Salla / Zid store'], ['wp', 'WordPress']],
      steps: {
        salla: [
          ['Reviewing the Figma design', 'First I go through every page: spacing, colours, fonts and the mobile layout. We agree on changes before I start.'],
          ['Preparing the right code', 'I work out what the theme already does and what needs custom CSS and JavaScript, then write it to match the design.'],
          ['Building the store', 'I apply the code to your Salla or Zid store and set up sections and products until it matches the design.'],
          ['Testing and review', 'I check the store on mobile and desktop and place a test order from cart to payment.'],
          ['Handover and launch', 'The store goes live and I show you how to add products and follow your orders.'],
        ],
        wp: [
          ['Reviewing the Figma design', 'First I go through every page: spacing, colours, fonts and the mobile layout. We agree on changes before I start.'],
          ['Choosing the plugins', 'After the review I list what the site needs and pick only those plugins, so nothing slows it down.'],
          ['Building the site', 'I build the pages to the design, then connect and configure the plugins.'],
          ['Testing and review', 'I check the site on mobile and desktop and make sure forms, payments and speed are right.'],
          ['Handover and launch', 'The site goes live and I show you how to manage it from the dashboard.'],
        ],
      },
      files: { salla: ['design.fig', 'custom.css', 'your-store.com', 'testing', 'your-store.com'], wp: ['design.fig', 'wp-admin / plugins', 'your-site.com', 'testing', 'your-site.com'] },
      notes: ['24px spacing', 'Mobile approved'],
      plugins: [['cart', 'WooCommerce', 'Shop and products'], ['card', 'Payment gateway', 'Getting paid'], ['truck', 'Shipping', 'Zones and rates'], ['search', 'SEO', 'Being found on Google'], ['bolt', 'Caching', 'Site speed']],
      checks: ['Mobile and tablet', 'Desktop', 'Test order', 'Payment', 'Speed'],
      shop: 'Your store', headline: 'The new collection is here', sub: 'Fast shipping, secure checkout', buy: 'Add to cart', toast: 'New order!', stamp: 'Live' },
    hero: {
      hello: "Hi, I'm", first: 'Abdulrahman', last: 'Barakat',
      roles: ['Front-end Developer', 'WordPress Developer', 'Salla & Zid store developer', 'An accountant who codes'],
      intro: "I've built 200+ Salla and Zid stores and 70 WordPress sites, and I speak numbers too. Your project looks great and its books add up.",
      work: 'See my work', start: 'Start a project', cv: 'Download CV', available: 'Open for new projects', scroll: 'Scroll down',
    },
    about: {
      kicker: 'About', title: "Clean code, accountant's mind",
      body: 'I hold a Commerce degree in Accounting from Mansoura University and came to programming out of passion. I design and build websites from interface to database, and my accounting and ERP background means I understand what a business needs, not just what it asks for.',
      stats: ['Salla & Zid stores', 'WordPress sites', 'programming technologies', 'certified courses'],
    },
    skills: { kicker: 'Skills', title: 'My toolbox', dev: 'Development', acc: 'Accounting & Systems', tools: 'I also work with' },
    services: {
      kicker: 'Services', title: 'How I can help',
      items: [
        ['store', 'Salla & Zid stores', 'Store setup, design and theme customisation built to sell, through to launch.'],
        ['web', 'WordPress sites', 'Company sites and shops on WordPress that you can manage yourself.'],
        ['code', 'Websites & UI', 'Responsive landing pages and company sites with motion that catches the eye.'],
        ['braces', 'Web applications', 'Dashboards and systems with PHP and MySQL, from interface to database.'],
        ['sum', 'Accounting solutions', 'I know the document cycle, ERP and QuickBooks, so the system really serves your work.'],
      ],
    },
    projects: { kicker: 'Projects', title: 'Click & try', hint: 'Click any project to try it', open: 'Run project', more: 'Show more', ask: 'Ask for samples on WhatsApp', soon: 'Samples are being added soon. You can ask for them now.',
      filters: { all: 'All', salla: 'Salla', zid: 'Zid', wordpress: 'WordPress', code: 'Code' }, counts: { salla: 'Salla', zid: 'Zid', wordpress: '70+' } },
    preview: { close: 'Close', reload: 'Reload', external: 'Open in new tab', prev: 'Previous', next: 'Next', desktop: 'Desktop', tablet: 'Tablet', mobile: 'Mobile', loading: 'Loading project…', blocked: 'This site opens in its own tab.' },
    journey: {
      kicker: 'Journey', title: 'Experience, education & courses',
      items: [
        ['March 2025 – Present', 'Front-end Developer', 'TAR-Group — Mansoura'],
        ['2022', 'Bachelor of Commerce — Accounting', 'Faculty of Commerce, Mansoura University'],
        ['2023 – 2024', 'Artificial Intelligence Technology (Level 1)', 'Mansoura University'],
        ['Full Stack', 'Building Web Sites', 'HTML · CSS · JavaScript · Vue.js · PHP · MySQL — Mansoura'],
        ['Accounting', 'Comprehensive & Professional Financial Accountant', 'Mansoura University'],
        ['ERP', 'Onyx ERP — Financial Track', 'Mansoura University'],
        ['Office', 'Microsoft Office Specialist', 'Mansoura University'],
      ],
    },
    contact: {
      kicker: 'Contact', title: "Got an idea? Let's build it", place: 'El-Mahalla El-Kubra, Gharbia — Egypt',
      name: 'Your name', msg: 'Your message', send: 'Send on WhatsApp', mail: 'Email', call: 'Call me', copied: 'Copied ✓', copy: 'Copy email',
      greet: (n) => `Hi Abdulrahman, I'm ${n}.`,
      order: 'Start your project in two steps', change: 'change', want: 'I need', types: [['store', 'Salla or Zid store'], ['web', 'WordPress site'], ['code', 'Custom development'], ['plus', 'Something else']],
    },
    footer: 'Built with React & GSAP',
  },
};
