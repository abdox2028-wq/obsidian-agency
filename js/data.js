/**
 * مصدر البيانات الموحد لموقع وكالة Obsidian (الإصدار الأول — ثنائي اللغة AR / EN)
 * جميع النصوص والأسعار والخدمات والمشاريع وبيانات التواصل مفصولة هنا
 * لتسهيل التعديل والانتقال لاحقاً إلى Cloud Firestore في الإصدار الثاني.
 */

const SITE_DATA = {
  brand: {
    name: "Obsidian",
    isTemporaryName: true,
    defaultLang: "ar"
  },

  contact: {
    phone: "01551205766",
    whatsapp: "201551205766"
  },

  translations: {
    ar: {
      dir: "rtl",
      lang: "ar",
      meta: {
        title: "Obsidian | خدمات Web Development وتصميم مواقع للأنشطة التجارية في مصر",
        description: "وكالة Obsidian لخدمات Web Development وبناء مواقع سريعة بأسلوب Mobile-First وResponsive Design للشركات الصغيرة والمتوسطة والكافيهات والأنشطة التجارية في جميع محافظات مصر.",
        servicesTitle: "خدماتنا | Obsidian — حلول Web Development للأنشطة التجارية في مصر",
        servicesDescription: "تعرف على خدمات Obsidian الفعلية: Business Websites، Restaurant & Cafe Websites، Landing Pages، Website Redesign، Website Maintenance، وCustom Booking Systems.",
        pricingTitle: "الباقات والأسعار | Obsidian — أسعار مبدئية واضحة في مصر",
        pricingDescription: "قارن بين باقات Obsidian المبدئية: Starter وBusiness وCustom Booking Systems وWebsite Maintenance بوضوح وشفافية بدون بنود مخفية."
      },
      pricingPage: {
        badge: "الباقات والأسعار",
        title: "أسعار افتتاحية واضحة",
        titleHighlight: "بدون بنود مخفية",
        description: "نوضح لك نطاق كل باقة، وما يشمله السعر وما لا يشمله قبل البدء، لتختار الأنسب لاحتياج نشاطك وميزانيتك.",
        comparisonEyebrow: "مقارنة سريعة",
        comparisonTitle: "قارن بين الباقات بسهولة",
        comparisonSubtitle: "نظرة سريعة تساعدك على تحديد الباقة الأقرب لمتطلبات مشروعك.",
        comparisonHeaders: {
          feature: "الميزة / النطاق",
          starter: "Starter",
          business: "Business",
          booking: "Custom Booking"
        },
        comparisonRows: [
          { feature: "عدد الصفحات", starter: "صفحة واحدة منظمة", business: "حتى 5 صفحات حسب الاتفاق", booking: "حسب دراسة المتطلبات" },
          { feature: "Responsive Design (Mobile-First)", starter: "✓", business: "✓", booking: "✓" },
          { feature: "ربط WhatsApp وGoogle Maps", starter: "✓", business: "✓", booking: "حسب النطاق" },
          { feature: "أساسيات SEO", starter: "—", business: "✓", booking: "حسب النطاق" },
          { feature: "نظام حجز وإدارة بيانات", starter: "—", business: "—", booking: "✓" },
          { feature: "Domain & Hosting", starter: "غير مشمول", business: "غير مشمول", booking: "غير مشمول" }
        ],
        maintenanceCta: "اطلب Website Maintenance عبر WhatsApp",
        maintenanceWaMessage: "مرحباً فريق Obsidian، أرغب في الاستفسار عن باقة Website Maintenance (الصيانة الشهرية).",
        ctaTitle: "هل لديك متطلبات خاصة لمشروعك؟",
        ctaSubtitle: "ابعت لنا تفاصيل نشاطك على WhatsApp وسنجهز لك عرض سعر مبدئي واضح يناسب احتياجاتك."
      },
      servicesPage: {
        badge: "خدمات Obsidian",
        title: "خدمات Web Development عملية",
        titleHighlight: "مصممة لنمو نشاطك",
        description: "نركز على تقديم الخدمات التي ننفذها بجودة عالية فعلياً، مع توضيح المشكلة التي تحلها كل خدمة والمميزات التي تحصل عليها قبل البدء.",
        ctaTitle: "مش متأكد أي خدمة تناسب نشاطك؟",
        ctaSubtitle: "ابعت لنا تفاصيل نشاطك على WhatsApp وهنساعدك تختار الحل الأنسب لميزانيتك وأهدافك بدون أي التزام."
      },
      brand: {
        tagline: "حلول Web Development عملية وسريعة للأنشطة التجارية في مصر",
        locationScope: "نخدم جميع محافظات مصر",
        tempNote: "الاسم التجاري مؤقت لحين الاعتماد النهائي.",
        rights: "جميع الحقوق محفوظة."
      },
      nav: {
        home: "الرئيسية",
        services: "الخدمات",
        portfolio: "Portfolio",
        pricing: "الباقات",
        workflow: "طريقة العمل",
        faq: "الأسئلة الشائعة",
        startProject: "ابدأ مشروعك",
        startProjectMobile: "ابدأ مشروعك عبر WhatsApp",
        menuLabel: "فتح القائمة",
        skipLink: "تخطى إلى المحتوى الرئيسي",
        langSwitchLabel: "Switch to English",
        langSwitchText: "EN"
      },
      whatsappDefaultMessage: "مرحباً فريق Obsidian، أرغب في الاستفسار عن إنشاء موقع إلكتروني لنشاطي.",
      hero: {
        badge: "حلول Web Development للأنشطة التجارية في مصر",
        title: "نصمم مواقع إلكترونية عملية تساعد نشاطك على",
        titleHighlight: "النمو والوصول لعملائك",
        description: "فريق تطوير رقمي يركز على تقديم UI/UX واضح وResponsive Design سريع ومتوافق مع الهاتف للشركات الصغيرة والمتوسطة، الكافيهات والمطاعم، والأنشطة التجارية المحلية.",
        primaryCta: "ابدأ مشروعك",
        secondaryCta: "شاهد الـ Portfolio",
        metaMobileFirst: "تصميم Mobile-First",
        metaTransparentPricing: "أسعار واضحة ومبدئية"
      },
      sections: {
        servicesEyebrow: "خدماتنا",
        servicesTitle: "حلول رقمية عملية مصممة لاحتياج نشاطك",
        servicesSubtitle: "نعرض بوضوح الخدمات المتاحة للبدء فوراً، والخدمات المخصصة التي تتطلب تحليل متطلبات قبل التنفيذ.",
        portfolioEyebrow: "Portfolio",
        portfolioTitle: "مشروع حقيقي منشور ويعمل على أرض الواقع",
        portfolioSubtitle: "يمكنك استعراض لقطات حقيقية من المشروع ومعاينة الرابط المباشر بنفسك على هاتفك.",
        pricingEyebrow: "الباقات والأسعار",
        pricingTitle: "باقات افتتاحية واضحة بدون بنود مخفية",
        pricingSubtitle: "اختر النقطة الأنسب لنشاطك، ونحدد التفاصيل النهائية معاً قبل البدء.",
        workflowEyebrow: "كيف نعمل",
        workflowTitle: "أربع خطوات واضحة من الفكرة حتى الإطلاق",
        faqEyebrow: "الأسئلة الشائعة",
        faqTitle: "إجابات مباشرة على أهم استفساراتك",
        ctaTitle: "جاهز تبدأ موقع نشاطك التجاري؟",
        ctaSubtitle: "تواصل معنا مباشرة عبر WhatsApp أو الاتصال لمناقشة تفاصيل مشروعك وتحديد النطاق والتكلفة المناسبة.",
        ctaWhatsapp: "تواصل عبر WhatsApp الآن",
        ctaCallPrefix: "اتصال مباشر:",
        footerQuickLinks: "روابط سريعة",
        footerContact: "تواصل معنا",
        contactPhoneLabel: "رقم التواصل:",
        callBtn: "اتصال"
      },
      labels: {
        problemLabel: "المشكلة التي تحلها:",
        featuresLabel: "أهم المميزات:",
        idealFor: "مناسبة لـ:",
        requestService: "اطلب الخدمة عبر WhatsApp",
        serviceWaPrefix: "مرحباً فريق Obsidian، أرغب في الاستفسار عن خدمة:",
        goal: "الهدف",
        solution: "الحل المنفذ",
        features: "الوظائف الفعلية",
        livePreview: "معاينة الموقع الحي",
        requestSimilar: "اطلب موقعاً مشابهاً",
        portfolioWaTemplate: "مرحباً فريق Obsidian، شاهدت مشروع ({title}) وأرغب في تنفيذ موقع مشابه لنشاطي.",
        included: "يشمل:",
        excluded: "لا يشمل:",
        requestPlan: "اطلب عرض سعر للباقة",
        planWaTemplate: "مرحباً فريق Obsidian، أرغب في الاستفسار عن باقة {name} ({nameAr})."
      },
      services: [
        {
          id: "business-websites",
          number: "01",
          title: "Business Websites",
          subtitle: "مواقع الشركات والأنشطة التجارية",
          status: "available",
          statusLabel: "متاحة للبدء",
          description: "نطور Business Websites احترافية تعرض هوية نشاطك التجاري وخدماتك بوضوح لتسهيل وصول العملاء إليك.",
          problem: "تشتت معلومات النشاط على السوشيال ميديا وصعوبة وصول العميل لخدماتك وطرق التواصل في مكان واحد موثوق.",
          features: [
            "Responsive Design يضمن تجربة استخدام ممتازة على الموبايل والتابلت والكمبيوتر",
            "عرض منظم للخدمات ومعلومات النشاط مع Call To Action (CTA) واضح",
            "ربط مباشر مع WhatsApp وGoogle Maps"
          ],
          idealFor: "الشركات الصغيرة والمتوسطة والأنشطة المحلية"
        },
        {
          id: "cafe-websites",
          number: "02",
          title: "Restaurant & Cafe Websites",
          subtitle: "مواقع الكافيهات والمطاعم",
          status: "available",
          statusLabel: "متاحة للبدء",
          description: "مواقع ومنيوهات إلكترونية سريعة التصفح بأسلوب Mobile-First، تسهّل على الزبائن استعراض الأصناف والأسعار والموقع الجغرافي.",
          problem: "تكلفة إعادة طباعة المنيو الورقي عند تغيير الأسعار، وبطء أو عدم وضوح ملفات الـ PDF على هاتف الزبون.",
          features: [
            "منيو رقمي منظم مع بحث وتصنيف للأصناف",
            "توافق سريع مع QR Code على الطاولات",
            "عرض الموقع الجغرافي ووسائل التواصل"
          ],
          idealFor: "الكافيهات، المطاعم، ومحلات الحلويات"
        },
        {
          id: "landing-pages",
          number: "03",
          title: "Landing Pages",
          subtitle: "صفحات الهبوط التسويقية",
          status: "available",
          statusLabel: "متاحة للبدء",
          description: "نصمم Landing Pages احترافية تساعد نشاطك التجاري على جذب العملاء وتحقيق أهدافه.",
          problem: "ضياع ميزانية الإعلانات الممولة بسبب توجيه الزوار لصفحات مشتتة أو بطيئة بدون Call To Action (CTA) واضح.",
          features: [
            "سرعة تحميل عالية على شبكات الهاتف",
            "ترتيب واضح للمعلومات وأزرار Call To Action (CTA)",
            "مناسبة للحملات الإعلانية الممولة"
          ],
          idealFor: "العروض الخاصة، المنتجات الجديدة، والخدمات المستقلة"
        },
        {
          id: "website-redesign",
          number: "04",
          title: "Website Redesign",
          subtitle: "إعادة تصميم وتطوير المواقع",
          status: "available",
          statusLabel: "متاحة للبدء",
          description: "خدمة Website Redesign لتحديث المواقع القديمة وتحسين الـ UI/UX وسرعتها وتجربة استخدامها على الهواتف الحديثة.",
          problem: "المواقع القديمة أو غير المتوافقة مع الموبايل تعطي انطباعاً غير احترافي وتجعل الزائر يغادر قبل التواصل.",
          features: [
            "تحسين تجربة المستخدم UI/UX على الموبايل",
            "تحديث الهوية البصرية وتنظيم المحتوى",
            "تحسين سرعة التحميل وبنية الـ Frontend"
          ],
          idealFor: "الأنشطة التي تمتلك موقعاً قديماً أو غير متوافق مع الهاتف"
        },
        {
          id: "website-maintenance",
          number: "05",
          title: "Website Maintenance",
          subtitle: "تحديث وصيانة المواقع",
          status: "available",
          statusLabel: "متاحة للبدء",
          description: "خدمة Website Maintenance لمتابعة دورية وتعديلات للمحتوى والأسعار والصور لضمان بقاء موقعك محدثاً ويعمل بكفاءة.",
          problem: "بقاء الأسعار أو الصور قديمة على الموقع لعدم وجود وقت أو خبرة تقنية لتعديل الكود بشكل دوري.",
          features: [
            "تحديث النصوص والأسعار والصور",
            "فحص الروابط والتأكد من استقرار العرض",
            "تبدأ من 500 EGP شهرياً حسب نطاق العمل"
          ],
          idealFor: "أصحاب المواقع الذين يحتاجون تحديثات مستمرة"
        },
        {
          id: "booking-systems",
          number: "06",
          title: "Custom Booking Systems",
          subtitle: "أنظمة الحجز المخصصة (بعد دراسة المتطلبات)",
          status: "custom",
          statusLabel: "بعد دراسة المتطلبات",
          description: "تطوير Custom Booking Systems مخصصة للأنشطة الخدمية بعد دراسة المتطلبات الفنية للـ Frontend والـ Backend والتأكد من نطاق التنفيذ.",
          problem: "تضارب المواعيد وكثرة الرسائل اليدوية لتأكيد الحجوزات اليومية مما يستهلك وقت الفريق ويسبب أخطاء.",
          features: [
            "تحليل دقيق لمتطلبات الحجز قبل التسعير",
            "واجهة مخصصة للعميل لإرسال وتنظيم المواعيد",
            "إمكانية إضافة لوحة إدارة حسب الاتفاق"
          ],
          idealFor: "العيادات، المكاتب، والأنشطة المعتمدة على المواعيد"
        }
      ],
      pricing: {
        disclaimer: "جميع الأسعار المذكورة مبدئية وقابلة للتعديل حسب متطلبات المشروع، كما أن Domain وHosting والخدمات الخارجية غير مشمولة ما لم يُتفق على خلاف ذلك.",
        plans: [
          {
            id: "starter",
            name: "Starter",
            nameAr: "الباقة التأسيسية",
            price: "3,000",
            currency: "EGP",
            priceNote: "سعر مبدئي",
            featured: false,
            description: "مناسبة للأنشطة التي تحتاج تواجداً رقمياً سريعاً وواضحاً على الهاتف.",
            included: [
              "موقع تعريفي أساسي (صفحة واحدة منظمة)",
              "Responsive Design متوافق بالكامل مع الهواتف",
              "عرض معلومات النشاط والخدمات",
              "ربط مباشر مع WhatsApp وGoogle Maps",
              "قسم تواصل وCall To Action (CTA) واضح للعملاء"
            ],
            excluded: [
              "حجز الـ Domain أو الـ Hosting المدفوع",
              "Booking Systems أو لوحات الإدارة",
              "الصفحات الإضافية خارج النطاق المتفق عليه"
            ]
          },
          {
            id: "business",
            name: "Business",
            nameAr: "باقة الأعمال",
            price: "5,000",
            currency: "EGP",
            priceNote: "سعر مبدئي",
            featured: true,
            badge: "الأكثر ملاءمة للأنشطة",
            description: "مناسبة للشركات والمشاريع التي تحتاج موقعاً متعدد الصفحات يعرض خدماتها والـ Portfolio بتفصيل.",
            included: [
              "موقع متعدد الصفحات (حتى 5 صفحات حسب الاتفاق)",
              "تصميم UI/UX مخصص يناسب هوية النشاط",
              "أقسام منظمة للخدمات والـ Portfolio",
              "وسائل تواصل متعددة ونموذج طلب عبر WhatsApp",
              "نجهز موقعك بأساسيات SEO لمساعدته على الظهور بشكل أفضل في محركات البحث"
            ],
            excluded: [
              "حجز الـ Domain أو الـ Hosting المدفوع",
              "قواعد البيانات أو أنظمة الـ Backend المعقدة",
              "كتابة محتوى تسويقي متخصص أو تصوير فوتوغرافي"
            ]
          },
          {
            id: "booking",
            name: "Custom Booking Systems",
            nameAr: "باقة أنظمة الحجز المخصصة",
            price: "يبدأ من 8,000",
            currency: "EGP",
            priceNote: "بعد دراسة المتطلبات",
            featured: false,
            description: "حل مخصص للأنشطة التي تحتاج Booking Systems لإدارة المواعيد وفق متطلبات فنية محددة.",
            included: [
              "جلسة تحليل للمتطلبات الفنية قبل البدء",
              "واجهة حجز Frontend مخصصة للعملاء",
              "تخزين وإدارة بيانات الحجوزات عند الحاجة",
              "لوحة إدارة في حال كانت ضمن نطاق الاتفاق",
              "تحديد السعر النهائي بوضوح قبل التنفيذ"
            ],
            excluded: [
              "تكاليف الـ Domain أو أي باقات Hosting/سيرفرات خارجية",
              "بوابات الدفع الإلكتروني (تُقيّم بشكل منفصل)",
              "أي وظائف إضافية غير متفق عليها في مرحلة التحليل"
            ]
          }
        ],
        maintenance: {
          title: "Website Maintenance (الصيانة الشهرية)",
          price: "تبدأ من 500 EGP شهرياً",
          description: "تُحدد التكلفة النهائية حسب حجم التعديلات الشهرية المطلوبة (تحديث أسعار، إضافة صور، تعديل نصوص، ومراجعة استقرار الموقع)."
        }
      },
      portfolio: [
        {
          id: "wust-el-balad-cafe",
          title: "كافيه وسط البلد",
          category: "كافيهات ومطاعم",
          status: "completed",
          statusLabel: "مشروع مكتمل (Live)",
          liveUrl: "https://abdox2028-wq.github.io/wust-el-balad-cafe/",
          goal: "توفير موقع إلكتروني ومنيو رقمي سريع الاستجابة بأسلوب Mobile-First لـ كافيه وسط البلد في عابدين، يتيح للزبائن تصفح المشروبات والأسعار والوصول للمكان بسهولة.",
          solution: "بناء واجهة Frontend متوافقة مع الهواتف تضم قائمة أصناف منظمة مع بحث وفلترة فورية، وخريطة تفاعلية عبر Google Maps، وأزرار تواصل مباشر عبر WhatsApp والاتصال.",
          features: [
            "منيو إلكتروني تفاعلي مع بحث وتصفية حسب الفئة (13 صنفاً)",
            "خريطة Google Maps مدمجة مع زر نسخ العنوان ومواعيد العمل",
            "تواصل مباشر عبر WhatsApp والاتصال مع دعم تبديل اللغة"
          ],
          technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
          images: [
            { src: "images/portfolio/wust-el-balad-home.jpg", webp: "images/portfolio/wust-el-balad-home.webp", alt: "الواجهة الرئيسية لموقع كافيه وسط البلد", caption: "الواجهة الرئيسية" },
            { src: "images/portfolio/wust-el-balad-menu.jpg", webp: "images/portfolio/wust-el-balad-menu.webp", alt: "المنيو الرقمي مع البحث والفلترة في موقع كافيه وسط البلد", caption: "البحث والفلترة" },
            { src: "images/portfolio/wust-el-balad-items.jpg", webp: "images/portfolio/wust-el-balad-items.webp", alt: "عرض الأصناف والصور والأسعار في منيو كافيه وسط البلد", caption: "عرض الأصناف" },
            { src: "images/portfolio/wust-el-balad-location.jpg", webp: "images/portfolio/wust-el-balad-location.webp", alt: "خريطة Google Maps والعنوان ومواعيد العمل في موقع كافيه وسط البلد", caption: "الخريطة والمواعيد" },
            { src: "images/portfolio/wust-el-balad-contact.jpg", webp: "images/portfolio/wust-el-balad-contact.webp", alt: "قسم عن الكافيه والتواصل المباشر في موقع كافيه وسط البلد", caption: "التواصل المباشر" }
          ]
        }
      ],
      workflow: [
        { step: "01", title: "فهم النشاط والمتطلبات", description: "نستمع لاحتياجات نشاطك التجاري ونحدد الصفحات والوظائف المطلوبة بوضوح." },
        { step: "02", title: "تصميم الـ UI/UX وهيكل الصفحة", description: "نجهّز تصوراً منظماً يركز على سهولة القراءة وتجربة الاستخدام على الهاتف." },
        { step: "03", title: "التطوير والمراجعة", description: "ننفذ الموقع بكود نظيف وسريع، ونراجع معك كل التفاصيل قبل الإطلاق." },
        { step: "04", title: "الإطلاق والتسليم", description: "ننشر الموقع ونتأكد من عمله بكفاءة على الهواتف والمتصفحات المختلفة." }
      ],
      faqs: [
        {
          question: "هل الأسعار المعروضة نهائية أم قابلة للتغيير؟",
          answer: "الأسعار المعروضة هي أسعار افتتاحية مبدئية لتوضيح متوسط التكلفة، ويتم تحديد السعر النهائي بدقة بعد مراجعة تفاصيل مشروعك والاتفاق على النطاق الكامل."
        },
        {
          question: "هل السعر يشمل الـ Domain والـ Hosting؟",
          answer: "لا، تكاليف الـ Domain والـ Hosting المدفوع وأي خدمات خارجية غير مشمولة في سعر التصميم والتطوير، ويمكننا إرشادك لاختيار الأنسب لميزانيتك."
        },
        {
          question: "كم تستغرق مدة تنفيذ الموقع؟",
          answer: "تُحدد مدة التنفيذ بدقة بعد مراجعة تفاصيل المشروع وعدد الصفحات والوظائف المطلوبة والاتفاق معك قبل البدء."
        },
        {
          question: "ما هي طريقة الدفع والدفعات؟",
          answer: "يتم الاتفاق على طريقة الدفع وتقسيم الدفعات بوضوح مع العميل قبل بدء العمل على المشروع."
        },
        {
          question: "هل المواقع تعمل بشكل ممتاز على الهواتف؟",
          answer: "نصمم المواقع بأسلوب Mobile-First، ونختبر توافقها مع أحجام الشاشات المختلفة قبل التسليم"
        }
      ]
    },

    en: {
      dir: "ltr",
      lang: "en",
      meta: {
        title: "Obsidian | Practical Web Development for Businesses in Egypt",
        description: "Obsidian builds fast, Mobile-First, Responsive Design websites for small and medium businesses, cafes, restaurants, and local ventures across Egypt.",
        servicesTitle: "Our Services | Obsidian — Practical Web Development in Egypt",
        servicesDescription: "Explore Obsidian's core services: Business Websites, Restaurant & Cafe Websites, Landing Pages, Website Redesign, Website Maintenance, and Custom Booking Systems.",
        pricingTitle: "Pricing & Packages | Obsidian — Transparent Starting Prices",
        pricingDescription: "Compare Obsidian starting packages: Starter, Business, Custom Booking Systems, and monthly Website Maintenance with clear scope and no hidden fees."
      },
      pricingPage: {
        badge: "Pricing & Packages",
        title: "Clear Starting Packages",
        titleHighlight: "With No Hidden Terms",
        description: "We clearly define what each package includes and excludes before starting, so you can choose the right fit for your business.",
        comparisonEyebrow: "Quick Comparison",
        comparisonTitle: "Compare Packages at a Glance",
        comparisonSubtitle: "A simple breakdown to help you pick the right starting point for your project.",
        comparisonHeaders: {
          feature: "Feature / Scope",
          starter: "Starter",
          business: "Business",
          booking: "Custom Booking"
        },
        comparisonRows: [
          { feature: "Page Count", starter: "1 structured page", business: "Up to 5 pages as agreed", booking: "Based on discovery" },
          { feature: "Responsive Design (Mobile-First)", starter: "✓", business: "✓", booking: "✓" },
          { feature: "WhatsApp & Google Maps", starter: "✓", business: "✓", booking: "As needed" },
          { feature: "Foundational SEO", starter: "—", business: "✓", booking: "As needed" },
          { feature: "Booking & Data Management", starter: "—", business: "—", booking: "✓" },
          { feature: "Domain & Hosting", starter: "Not included", business: "Not included", booking: "Not included" }
        ],
        maintenanceCta: "Request Website Maintenance via WhatsApp",
        maintenanceWaMessage: "Hello Obsidian team, I would like to inquire about monthly Website Maintenance.",
        ctaTitle: "Have custom requirements for your project?",
        ctaSubtitle: "Send us your project details on WhatsApp and we will prepare a clear starting quote tailored to your needs."
      },
      servicesPage: {
        badge: "Obsidian Services",
        title: "Practical Web Development Services",
        titleHighlight: "Built for Business Growth",
        description: "We focus strictly on services we execute reliably, clearly outlining the problem each service solves and what you get before we start.",
        ctaTitle: "Not sure which service fits your business?",
        ctaSubtitle: "Send us a quick message on WhatsApp with your business details and we will recommend the right scope for your goals."
      },
      brand: {
        tagline: "Practical, fast Web Development solutions for businesses in Egypt",
        locationScope: "Serving all governorates of Egypt",
        tempNote: "Provisional brand name pending final registration.",
        rights: "All rights reserved."
      },
      nav: {
        home: "Home",
        services: "Services",
        portfolio: "Portfolio",
        pricing: "Pricing",
        workflow: "Process",
        faq: "FAQ",
        startProject: "Start a Project",
        startProjectMobile: "Start a Project via WhatsApp",
        menuLabel: "Open menu",
        skipLink: "Skip to main content",
        langSwitchLabel: "التبديل إلى العربية",
        langSwitchText: "عربي"
      },
      whatsappDefaultMessage: "Hello Obsidian team, I would like to inquire about building a website for my business.",
      hero: {
        badge: "Web Development Solutions in Egypt",
        title: "We build practical websites that help your business",
        titleHighlight: "grow and reach customers",
        description: "A focused digital development team delivering clean UI/UX and fast Responsive Design for small businesses, cafes, restaurants, and local ventures.",
        primaryCta: "Start a Project",
        secondaryCta: "View Portfolio",
        metaMobileFirst: "Mobile-First Design",
        metaTransparentPricing: "Transparent Starting Prices"
      },
      sections: {
        servicesEyebrow: "Our Services",
        servicesTitle: "Practical digital solutions built around your business",
        servicesSubtitle: "We clearly distinguish between services ready to start immediately and custom solutions that require technical discovery first.",
        portfolioEyebrow: "Portfolio",
        portfolioTitle: "Real, live work built for real customers",
        portfolioSubtitle: "Browse actual screenshots of our work and test the live link directly on your phone.",
        pricingEyebrow: "Pricing & Packages",
        pricingTitle: "Clear starting packages with no hidden terms",
        pricingSubtitle: "Pick the best starting point for your business, and we will finalize the exact scope together before starting.",
        workflowEyebrow: "How We Work",
        workflowTitle: "Four clear steps from idea to launch",
        faqEyebrow: "FAQ",
        faqTitle: "Direct answers to your key questions",
        ctaTitle: "Ready to launch your business website?",
        ctaSubtitle: "Reach out directly via WhatsApp or phone to discuss your project requirements, scope, and timeline.",
        ctaWhatsapp: "Chat on WhatsApp Now",
        ctaCallPrefix: "Direct Call:",
        footerQuickLinks: "Quick Links",
        footerContact: "Contact Us",
        contactPhoneLabel: "Phone & WhatsApp:",
        callBtn: "Call"
      },
      labels: {
        problemLabel: "Problem It Solves:",
        featuresLabel: "Key Features:",
        idealFor: "Best for:",
        requestService: "Request via WhatsApp",
        serviceWaPrefix: "Hello Obsidian team, I would like to inquire about:",
        goal: "Goal",
        solution: "Solution",
        features: "Implemented Features",
        livePreview: "View Live Site",
        requestSimilar: "Request a Similar Site",
        portfolioWaTemplate: "Hello Obsidian team, I saw your project ({title}) and would like a similar website for my business.",
        included: "Included:",
        excluded: "Not Included:",
        requestPlan: "Request a Quote",
        planWaTemplate: "Hello Obsidian team, I would like to inquire about the {name} package."
      },
      services: [
        {
          id: "business-websites",
          number: "01",
          title: "Business Websites",
          subtitle: "Company & Local Business Sites",
          status: "available",
          statusLabel: "Available Now",
          description: "Clean, structured Business Websites that present your brand, services, and contact channels clearly to potential clients.",
          problem: "Scattered business info across social media makes it harder for clients to trust your brand or find your services quickly.",
          features: [
            "Responsive Design tailored for mobile, tablet, and desktop",
            "Organized service sections with clear Call To Action (CTA)",
            "Direct WhatsApp and Google Maps integration"
          ],
          idealFor: "Small & medium businesses and local ventures"
        },
        {
          id: "cafe-websites",
          number: "02",
          title: "Restaurant & Cafe Websites",
          subtitle: "Digital Menus & Cafe Sites",
          status: "available",
          statusLabel: "Available Now",
          description: "Fast, Mobile-First digital menus and cafe websites that let guests browse items, prices, and your exact location effortlessly.",
          problem: "Repeated printing costs whenever prices change, and slow, hard-to-read PDF menus on guests’ mobile phones.",
          features: [
            "Interactive digital menu with instant search and category filters",
            "Ready for table QR Codes with fast mobile loading",
            "Embedded location map and direct contact links"
          ],
          idealFor: "Cafes, restaurants, and dessert shops"
        },
        {
          id: "landing-pages",
          number: "03",
          title: "Landing Pages",
          subtitle: "Focused Conversion Pages",
          status: "available",
          statusLabel: "Available Now",
          description: "High-clarity Landing Pages built to showcase a specific offer or service and convert visitors into leads.",
          problem: "Wasted ad spend when sending paid traffic to cluttered pages without a focused message or clear Call To Action (CTA).",
          features: [
            "Lightweight, fast loading on Egyptian mobile networks",
            "Focused layout with clear Call To Action (CTA) buttons",
            "Ideal for paid ad campaigns and product launches"
          ],
          idealFor: "Special offers, new services, and ad campaigns"
        },
        {
          id: "website-redesign",
          number: "04",
          title: "Website Redesign",
          subtitle: "Modernizing Existing Sites",
          status: "available",
          statusLabel: "Available Now",
          description: "Upgrade outdated websites with cleaner UI/UX, faster loading speeds, and full mobile compatibility.",
          problem: "Outdated or non-responsive websites create a weak first impression and cause mobile visitors to leave before contacting you.",
          features: [
            "Improved Mobile-First UI/UX experience",
            "Refreshed visual hierarchy and structured content",
            "Cleaner Frontend code and better performance"
          ],
          idealFor: "Businesses with outdated or non-responsive websites"
        },
        {
          id: "website-maintenance",
          number: "05",
          title: "Website Maintenance",
          subtitle: "Ongoing Updates & Care",
          status: "available",
          statusLabel: "Available Now",
          description: "Regular content, price, and image updates to keep your website accurate, fast, and reliable.",
          problem: "Outdated prices, broken links, or old photos staying live because you lack the time or technical setup to update the site.",
          features: [
            "Text, price, and image updates",
            "Link checks and layout stability monitoring",
            "Starts from 500 EGP/month based on scope"
          ],
          idealFor: "Site owners who need ongoing updates"
        },
        {
          id: "booking-systems",
          number: "06",
          title: "Custom Booking Systems",
          subtitle: "Tailored Scheduling (After Discovery)",
          status: "custom",
          statusLabel: "Discovery Required",
          description: "Tailored Custom Booking Systems built after analyzing your technical Frontend and Backend requirements.",
          problem: "Double-booked slots and time-consuming manual message threads just to confirm daily customer appointments.",
          features: [
            "Detailed technical discovery before quoting",
            "Custom customer booking interface",
            "Optional admin dashboard if included in scope"
          ],
          idealFor: "Clinics, offices, and appointment-based businesses"
        }
      ],
      pricing: {
        disclaimer: "All listed prices are starting estimates and subject to change based on project requirements. Domain, Hosting, and external services are not included unless agreed otherwise.",
        plans: [
          {
            id: "starter",
            name: "Starter",
            nameAr: "Starter Package",
            price: "3,000",
            currency: "EGP",
            priceNote: "Starting price",
            featured: false,
            description: "Ideal for businesses that need a clean, fast online presence on mobile.",
            included: [
              "Essential single-page business website",
              "Full Mobile-First Responsive Design",
              "Business info and services overview",
              "Direct WhatsApp & Google Maps integration",
              "Clear contact section and Call To Action (CTA)"
            ],
            excluded: [
              "Domain registration or paid Hosting",
              "Booking Systems or admin dashboards",
              "Extra pages outside the agreed scope"
            ]
          },
          {
            id: "business",
            name: "Business",
            nameAr: "Business Package",
            price: "5,000",
            currency: "EGP",
            priceNote: "Starting price",
            featured: true,
            badge: "Best Fit for Growing Businesses",
            description: "Ideal for companies that need a multi-page site showcasing services and Portfolio in detail.",
            included: [
              "Multi-page website (up to 5 pages as agreed)",
              "Custom UI/UX aligned with your brand",
              "Dedicated Services and Portfolio sections",
              "Multiple contact options & WhatsApp request flow",
              "Foundational SEO setup for better search visibility"
            ],
            excluded: [
              "Domain registration or paid Hosting",
              "Databases or complex Backend systems",
              "Specialized copywriting or photography"
            ]
          },
          {
            id: "booking",
            name: "Custom Booking Systems",
            nameAr: "Custom Booking Package",
            price: "From 8,000",
            currency: "EGP",
            priceNote: "After requirements study",
            featured: false,
            description: "Custom solution for businesses that need Booking Systems tailored to their workflow.",
            included: [
              "Technical requirements discovery before starting",
              "Custom Frontend booking interface for clients",
              "Booking data storage and management as needed",
              "Admin dashboard if included in the agreed scope",
              "Clear final quote before development begins"
            ],
            excluded: [
              "Domain or paid Hosting/server costs",
              "Online payment gateways (quoted separately)",
              "Features added outside the discovery scope"
            ]
          }
        ],
        maintenance: {
          title: "Website Maintenance (Monthly)",
          price: "Starts from 500 EGP / month",
          description: "Final monthly cost depends on the volume of updates needed (prices, images, text edits, and stability checks)."
        }
      },
      portfolio: [
        {
          id: "wust-el-balad-cafe",
          title: "Wust El-Balad Cafe",
          category: "Cafes & Restaurants",
          status: "completed",
          statusLabel: "Completed (Live)",
          liveUrl: "https://abdox2028-wq.github.io/wust-el-balad-cafe/",
          goal: "Deliver a fast, Mobile-First digital menu and location website for Wust El-Balad Cafe in Abdeen so guests can browse drinks, prices, and directions easily.",
          solution: "Built a lightweight Frontend with instant menu search and category filters, an embedded Google Maps location card, and direct WhatsApp and call buttons.",
          features: [
            "Interactive digital menu with live search and category filtering (13 items)",
            "Embedded Google Maps with address copy button and working hours",
            "Direct WhatsApp and phone contact with language toggle support"
          ],
          technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
          images: [
            { src: "images/portfolio/wust-el-balad-home.jpg", webp: "images/portfolio/wust-el-balad-home.webp", alt: "Wust El-Balad Cafe homepage preview", caption: "Homepage" },
            { src: "images/portfolio/wust-el-balad-menu.jpg", webp: "images/portfolio/wust-el-balad-menu.webp", alt: "Wust El-Balad Cafe digital menu search and filters", caption: "Menu & Filters" },
            { src: "images/portfolio/wust-el-balad-items.jpg", webp: "images/portfolio/wust-el-balad-items.webp", alt: "Wust El-Balad Cafe menu items and prices", caption: "Menu Items" },
            { src: "images/portfolio/wust-el-balad-location.jpg", webp: "images/portfolio/wust-el-balad-location.webp", alt: "Wust El-Balad Cafe Google Maps location and hours", caption: "Map & Hours" },
            { src: "images/portfolio/wust-el-balad-contact.jpg", webp: "images/portfolio/wust-el-balad-contact.webp", alt: "Wust El-Balad Cafe about and direct contact", caption: "Direct Contact" }
          ]
        }
      ],
      workflow: [
        { step: "01", title: "Discovery & Scope", description: "We understand your business goals and clearly define the required pages and features." },
        { step: "02", title: "UI/UX & Structure", description: "We plan a clean layout focused on readability and effortless mobile browsing." },
        { step: "03", title: "Development & Review", description: "We build with clean, fast code and review every detail with you before launch." },
        { step: "04", title: "Launch & Handover", description: "We deploy your website and verify smooth performance across mobile devices and browsers." }
      ],
      faqs: [
        {
          question: "Are the listed prices final or subject to change?",
          answer: "Listed prices are starting estimates to give you a clear baseline. The final price is confirmed after reviewing your exact project scope and requirements."
        },
        {
          question: "Do prices include Domain and Hosting?",
          answer: "No. Domain registration, paid Hosting, and third-party services are not included in design and development prices, though we can guide you to the best option for your budget."
        },
        {
          question: "How long does it take to build a website?",
          answer: "The delivery timeline is determined and agreed upon with you after reviewing the project details, page count, and required features."
        },
        {
          question: "What is the payment structure?",
          answer: "Payment terms and milestones are clearly agreed upon with the client before starting the project."
        },
        {
          question: "Do the websites work well on mobile phones?",
          answer: "We design websites using a Mobile-First approach and test compatibility across different screen sizes before handover."
        }
      ]
    }
  }
};
