/* ============================================================
   CONTENT — كل النصوص والبيانات في مكان واحد
   Edit here only. AR + EN. No prices are stored (prices go on WhatsApp).
   ============================================================ */
const WA = 'https://wa.me/201207431172';
const WA_TEXT = encodeURIComponent('السلام عليكم كابتن راشد، حابب أعرف تفاصيل التدريب.');
const WA_BOOK = encodeURIComponent('السلام عليكم كابتن راشد، حابب أحجز استشارة.');
const WA_PACK = (name) => WA + '?text=' + encodeURIComponent('السلام عليكم كابتن راشد، حابب أعرف تفاصيل ' + name + '.');

const CONTENT = {
  ar: {
    dir: 'rtl',
    brand: { name: 'الكابتن راشد سعيد', role: 'مدرب شخصي معتمد' },
    nav: {
      about: 'عن الكابتن', method: 'المنهج', programs: 'البرامج', packages: 'الباقات',
      results: 'النتائج', credentials: 'الشهادات', reviews: 'آراء العملاء', faq: 'الأسئلة',
      contact: 'تواصل معنا', cta: 'احجز استشارة'
    },
    hero: {
      eyebrow: 'مدرب شخصي معتمد — NASM',
      h1a: 'القوة بتتبني بالالتزام.',
      h1b: 'والنتيجة بتثبت الفرق.',
      sub: 'تدريب شخصي مبني على هدفك ومستواك، ومتابعة لحد ما توصل للنتيجة اللي بتستحقها.',
      cta1: 'احجز استشارة', cta2: 'شوف البرامج',
      foot: 'تدريب شخصي · تغذية · متابعة', scroll: 'انزل'
    },
    marq: { 1: 'خطة على مقاسك', 2: 'متابعة مستمرة', 3: 'تطوير تدريجي', 4: 'التزام مش صدفة' },
    about: {
      eyebrow: 'عن الكابتن',
      h2: 'مش مجرد تمرين… دي منهجية.',
      body: 'أنا مش هدفي إنك تتمرن وخلاص. هدفي إنك تفهم جسمك، تطور مستواك، وتوصل لهدفك بخطة تدريب مناسبة ليك.',
      t1: 'تدريب مبني على هدفك ومستواك',
      t2: 'متابعة تساعدك تحافظ على التزامك',
      t3: 'تطوير تدريجي ونتائج تقدر تستمر عليها',
      f1k: 'الاعتماد', f1v: 'مدرب شخصي معتمد — NASM',
      f2k: 'التخصص', f2v: 'تدريب قوة · إعادة تشكيل الجسم · تغذية',
      f3k: 'اللغة', f3v: 'العربية والإنجليزية'
    },
    method: {
      eyebrow: 'المنهج',
      h2: 'من أول تقييم… لحد آخر تكرار.',
      sub: 'خمس خطوات واضحة، كل واحدة بتتبني على اللي قبلها.'
    },
    steps: [
      { n: '01', t: 'تقييم', d: 'نفهم مستواك الحالي وأهدافك قبل أي تمرين.' },
      { n: '02', t: 'استراتيجية', d: 'نبني خطة تدريب مناسبة لجسمك ووقتك.' },
      { n: '03', t: 'تنفيذ', d: 'نلتزم بالخطة خطوة بخطوة، من غير عشوائية.' },
      { n: '04', t: 'مراجعة', d: 'نتابع التقدم ونعدل اللي محتاج تعديل.' },
      { n: '05', t: 'تطور', d: 'نبني على النتائج ونرفع المستوى.' }
    ],
    programs: {
      eyebrow: 'البرامج',
      h2: 'اختار هدفك. والباقي علينا.',
      sub: 'كل برنامج بيتبني على مستواك ووقتك، وبيتعدل مع تقدمك.',
      fine: 'التقدم بيختلف من شخص لشخص، ومفيش نتائج مضمونة.',
      ask: 'اسأل عن البرنامج'
    },
    programList: [
      { n: '01', t: 'زيادة الكتلة العضلية', d: 'برنامج يركز على بناء العضلات بشكل تدريجي ومنظم.' },
      { n: '02', t: 'خسارة الدهون', d: 'خطة تدريب تساعدك تقلل الدهون مع الحفاظ على مستواك.' },
      { n: '03', t: 'إعادة تشكيل الجسم', d: 'توازن بين بناء العضل وتقليل الدهون في نفس الوقت.' },
      { n: '04', t: 'زيادة القوة', d: 'تمارين وأوزان تتطور معاك خطوة بخطوة.' },
      { n: '05', t: 'تحسين اللياقة البدنية', d: 'نشاط وتحمل أفضل في حياتك اليومية.' },
      { n: '06', t: 'بداية صحيحة للمبتدئين', d: 'تتعلم الحركات صح وتبدأ على أساس سليم.' }
    ],
    packages: {
      eyebrow: 'الباقات',
      h2: 'باقات على قد هدفك.',
      sub: 'الأسعار والتفاصيل بتتبعت على واتساب، عشان كل حد ياخد اللي يناسبه.',
      fine: 'الأسعار مش منشورة. ابعت رسالة وهتوصلك التفاصيل كاملة.',
      ask: 'اسأل عن الباقة',
      onRequest: 'السعر والتفاصيل على واتساب'
    },
    packList: [
      { name: 'متابعة أونلاين', tag: 'عن بعد', d: 'خطة تدريب مخصصة ومتابعة مستمرة، تتمرن في أي جيم قريب منك.', items: ['خطة تدريب مخصصة', 'متابعة وتعديل الخطة', 'توجيه تغذية'] },
      { name: 'باقة ٣ شهور', tag: 'الأكثر طلباً', featured: true, d: 'برنامج متكامل على ٣ شهور، كفاية إنك تشوف فرق حقيقي وتثبته.', items: ['خطة تدريب متكاملة', 'متابعة أسبوعية', 'تعديلات حسب تقدمك', 'توجيه تغذية'] },
      { name: 'تدريب حضوري', tag: 'في الجيم', d: 'تدريب مباشر مع الكابتن، تصحيح للحركة ومتابعة قريبة.', items: ['تدريب مباشر', 'تصحيح الحركة', 'خطة على مستواك'] }
    ],
    results: {
      eyebrow: 'النتائج',
      h2: 'تحول حقيقي، بالتدريج.',
      sub: 'اسحب المقارنة وشوف الفرق بنفسك.',
      after: 'بعد', before: 'قبل',
      cap: 'من رحلة الكابتن راشد نفسه — صور حقيقية.',
      shots: [
        { src: 'img/tr1.webp', cap: 'من رحلة التحول' },
        { src: 'img/tr2.webp', cap: 'تمرين وتقدم' },
        { src: 'img/tr3.webp', cap: 'الالتزام اليومي' }
      ]
    },
    creds: {
      eyebrow: 'الشهادات',
      h2: 'اعتماد موثّق.',
      sub: 'شهادة مدرب شخصي معتمد من الأكاديمية الوطنية للطب الرياضي (NASM).',
      k1: 'الشهادة', v1: 'Personal Fitness Trainer — NASM',
      k2: 'تاريخ الإتمام', k3: 'رقم الشهادة'
    },
    reviews: {
      eyebrow: 'آراء العملاء',
      h2: 'الكلام من الناس.',
      sub: 'رسائل حقيقية وصلت للكابتن — من غير أي تعديل.',
      items: [
        { src: 'img/client-message.webp', cap: 'رسالة من عميل' },
        { src: 'img/review2.webp', cap: 'رأي متابع' },
        { src: 'img/review3.webp', cap: 'رأي متابع' }
      ]
    },
    faq: {
      eyebrow: 'الأسئلة',
      h2: 'أسئلة بتتكرر.',
      sub: 'لو سؤالك مش هنا، ابعته على واتساب.',
      items: [
        { q: 'إزاي التدريب بيشتغل؟', a: 'بنبدأ بمحادثة نحدد فيها هدفك ومستواك ووقتك، وبعدها بتوصلك خطة التدريب، ونتابع معاك ونعدل الخطة على حسب تقدمك.' },
        { q: 'إزاي أختار البرنامج المناسب؟', a: 'مش لازم تختار لوحدك. ابعت هدفك على واتساب وهقولك أنهي برنامج يناسبك.' },
        { q: 'إزاي أحجز استشارة؟', a: 'اضغط على زر واتساب في الصفحة، ابعت رسالة، وهنحدد الميعاد.' },
        { q: 'إيه اللي محتاجه قبل ما أبدأ؟', a: 'وزنك وطولك الحاليين، هدفك، مستوى نشاطك، وأي إصابة أو حالة صحية.' },
        { q: 'المتابعة بتكون إزاي؟', a: 'متابعة دورية على واتساب، ومراجعة للخطة على حسب النتائج.' }
      ]
    },
    contact: {
      eyebrow: 'تواصل',
      h2: 'جاهز تبدأ رحلتك؟',
      sub: 'ابعت رسالة على واتساب، قول هدفك، وابدأ أول خطوة.',
      cta: 'تواصل على واتساب'
    },
    foot: { rights: 'كل الحقوق محفوظة.' }
  },

  en: {
    dir: 'ltr',
    brand: { name: 'Captain Rashed Said', role: 'NASM Certified Trainer' },
    nav: {
      about: 'About', method: 'Method', programs: 'Programs', packages: 'Packages',
      results: 'Results', credentials: 'Credentials', reviews: 'Reviews', faq: 'FAQ',
      contact: 'Contact', cta: 'Book a consultation'
    },
    hero: {
      eyebrow: 'NASM CERTIFIED PERSONAL TRAINER',
      h1a: 'BUILT THROUGH DISCIPLINE.',
      h1b: 'DEFINED BY RESULTS.',
      sub: 'Personal training built around your goal and your level, with follow-up until the result is real.',
      cta1: 'Book a consultation', cta2: 'Explore programs',
      foot: 'Personal training · Nutrition · Follow-up', scroll: 'Scroll'
    },
    marq: { 1: 'BUILT FOR YOU', 2: 'CONSTANT FOLLOW-UP', 3: 'STEADY PROGRESSION', 4: 'DISCIPLINE, NOT LUCK' },
    about: {
      eyebrow: 'About',
      h2: 'More than training. A method.',
      body: 'The goal is not that you train. The goal is that you understand your body, raise your level, and reach your target on a plan built for you.',
      t1: 'Training built on your goal and level',
      t2: 'Follow-up that keeps you consistent',
      t3: 'Steady progress you can sustain',
      f1k: 'Certification', f1v: 'NASM Certified Personal Trainer',
      f2k: 'Focus', f2v: 'Strength · Body recomposition · Nutrition',
      f3k: 'Languages', f3v: 'Arabic & English'
    },
    method: {
      eyebrow: 'The Method',
      h2: 'From first assessment to last rep.',
      sub: 'Five clear steps. Each one builds on the one before.'
    },
    steps: [
      { n: '01', t: 'Assessment', d: 'We establish your current level and your goal before any training.' },
      { n: '02', t: 'Strategy', d: 'We build a training approach that fits your body and your time.' },
      { n: '03', t: 'Execution', d: 'You follow the plan step by step, with no guesswork.' },
      { n: '04', t: 'Review', d: 'We track progress and adjust what needs adjusting.' },
      { n: '05', t: 'Progression', d: 'We build on the results and raise the level.' }
    ],
    programs: {
      eyebrow: 'Programs',
      h2: 'Pick your goal. We handle the rest.',
      sub: 'Every program is built around your level and your schedule, and adjusts as you progress.',
      fine: 'Progress differs from person to person. No result is guaranteed.',
      ask: 'Ask about this program'
    },
    programList: [
      { n: '01', t: 'Muscle Building', d: 'A program focused on building muscle gradually and methodically.' },
      { n: '02', t: 'Fat Loss', d: 'Training that helps you reduce fat while keeping your strength.' },
      { n: '03', t: 'Body Recomposition', d: 'A balance of building muscle and reducing fat at the same time.' },
      { n: '04', t: 'Strength', d: 'Lifts and loads that progress with you, step by step.' },
      { n: '05', t: 'Conditioning', d: 'Better activity and endurance in your daily life.' },
      { n: '06', t: 'Beginner Start', d: 'Learn the movements correctly and start on a solid base.' }
    ],
    packages: {
      eyebrow: 'Packages',
      h2: 'Packages built around your goal.',
      sub: 'Prices and details are sent on WhatsApp, so each person gets what fits them.',
      fine: 'Prices are not published. Send a message and you get the full details.',
      ask: 'Ask about this package',
      onRequest: 'Price and details on WhatsApp'
    },
    packList: [
      { name: 'Online Coaching', tag: 'Remote', d: 'A tailored training plan with ongoing follow-up, training at any gym near you.', items: ['Tailored training plan', 'Follow-up and plan adjustments', 'Nutrition guidance'] },
      { name: '3-Month Package', tag: 'Most requested', featured: true, d: 'A complete three-month program, long enough to see a real difference and hold it.', items: ['Full training plan', 'Weekly follow-up', 'Adjustments as you progress', 'Nutrition guidance'] },
      { name: 'In-Person Training', tag: 'At the gym', d: 'Direct training with the captain: movement correction and close follow-up.', items: ['Direct training sessions', 'Movement correction', 'A plan at your level'] }
    ],
    results: {
      eyebrow: 'Results',
      h2: 'Real change, built gradually.',
      sub: 'Drag the comparison and see the difference.',
      after: 'AFTER', before: 'BEFORE',
      cap: "From Captain Rashed's own journey — real photos.",
      shots: [
        { src: 'img/tr1.webp', cap: 'From the transformation' },
        { src: 'img/tr2.webp', cap: 'Training and progress' },
        { src: 'img/tr3.webp', cap: 'Daily discipline' }
      ]
    },
    creds: {
      eyebrow: 'Credentials',
      h2: 'Verified certification.',
      sub: 'Certified Personal Fitness Trainer, National Academy of Sports Medicine (NASM).',
      k1: 'Certificate', v1: 'Personal Fitness Trainer — NASM',
      k2: 'Completed', k3: 'Certificate no.'
    },
    reviews: {
      eyebrow: 'Reviews',
      h2: 'What people say.',
      sub: 'Real messages the captain received, unedited.',
      items: [
        { src: 'img/client-message.webp', cap: 'Client message' },
        { src: 'img/review2.webp', cap: 'Follower review' },
        { src: 'img/review3.webp', cap: 'Follower review' }
      ]
    },
    faq: {
      eyebrow: 'FAQ',
      h2: 'Questions that come up.',
      sub: 'If yours is not here, send it on WhatsApp.',
      items: [
        { q: 'How does the training work?', a: 'It starts with a conversation about your goal, level and schedule. Your plan follows, and we track and adjust it as you progress.' },
        { q: 'How do I choose the right program?', a: 'You do not have to choose alone. Send your goal on WhatsApp and I will tell you which program fits.' },
        { q: 'How do I book a consultation?', a: 'Use the WhatsApp button on this page, send a message, and we set a time.' },
        { q: 'What do I need before starting?', a: 'Your current weight and height, your goal, your activity level, and any injury or health condition.' },
        { q: 'How is the follow-up done?', a: 'Regular follow-up on WhatsApp, and a plan review based on your results.' }
      ]
    },
    contact: {
      eyebrow: 'Contact',
      h2: 'Ready to start?',
      sub: 'Send a message on WhatsApp, tell me your goal, and take the first step.',
      cta: 'Message on WhatsApp'
    },
    foot: { rights: 'All rights reserved.' }
  }
};

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/rashedsaid0', handle: '@rashedsaid0' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@rashedsaid', handle: '@rashedsaid' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1KncA6uycb/', handle: 'Rashed Said' },
  { label: 'WhatsApp', href: WA + '?text=' + WA_TEXT, handle: '+20 120 743 1172' }
];
