export type Language = "en" | "ar";

export const translations = {
  en: {
    nav: {
      home: "Home",
      services: "Services",
      about: "About",
      whyUs: "Why Us",
      learn: "Learn",
      contact: "Contact",
      getStarted: "Get Started",
      switchToArabic: "العربية",
      lightMode: "Light Mode",
      darkMode: "Dark Mode",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      titleStart: "Building",
      titleHighlight: "Intelligent",
      titleEnd: "Software for the Future",
      description:
        "Rubrix Software Solutions LLP delivers AI-powered and scalable software solutions for modern businesses looking to lead in the digital era.",
      primaryCta: "Book a Consultation",
      secondaryCta: "Explore Services",
    },
    services: {
      titleStart: "Digital",
      titleHighlight: "Core",
      titleEnd: "Services",
      subtitle:
        "We provide a comprehensive suite of technology solutions designed to propel your business into the future of intelligence and efficiency.",
      cards: [
        {
          title: "AI Software Solutions",
          description:
            "Developing intelligent algorithms and models that power next-generation software experiences.",
        },
        {
          title: "Custom Software Development",
          description:
            "Tailored digital products built with scalable architecture to meet your specific business needs.",
        },
        {
          title: "Business Automation",
          description:
            "Streamline operations and eliminate manual bottlenecks with intelligent workflow automation.",
        },
        {
          title: "Web Development",
          description:
            "Responsive, high-performance web applications with modern architecture and seamless UX.",
        },
        {
          title: "Mobile App Development",
          description:
            "Native and cross-platform mobile solutions designed for maximum engagement and performance.",
        },
        {
          title: "AI Integration",
          description:
            "Seamlessly integrate AI capabilities into your existing systems to enhance productivity.",
        },
        {
          title: "SaaS Product Development",
          description:
            "End-to-end development of cloud-based software platforms with multi-tenancy support.",
        },
        {
          title: "Modern UI/UX Design",
          description:
            "Breath-taking visual experiences focused on usability, accessibility, and brand identity.",
        },
      ],
    },
    why: {
      titleStart: "Why Businesses",
      titleHighlight: "Choose Rubrix",
      subtitle:
        "In a rapidly evolving digital landscape, partner with a company that understands the intersection of high-end engineering and strategic business growth.",
      bullets: [
        "100% Client Satisfaction",
        "Cutting-edge AI Integration",
        "Agile Development Process",
        "Enterprise-grade Security",
      ],
      reasons: [
        {
          title: "Innovative Technology",
          description:
            "We stay at the bleeding edge of AI and software engineering to provide you with tomorrow's tools today.",
        },
        {
          title: "Scalable Architecture",
          description:
            "Our systems are built to grow with your business, handling increased loads effortlessly and reliably.",
        },
        {
          title: "Business-Focused Solutions",
          description:
            "We don't just build code; we solve business problems with practical, ROI-driven technology.",
        },
        {
          title: "Fast Delivery",
          description:
            "Efficient development cycles and agile methodologies ensure your products reach the market faster.",
        },
        {
          title: "Modern UI/UX",
          description:
            "Design is at our core. We create interfaces that are not just functional, but a joy to use.",
        },
        {
          title: "Reliable Support",
          description:
            "Dedicated post-launch support and maintenance to ensure your systems run smoothly 24/7.",
        },
      ],
    },
    contact: {
      titleStart: "Let's Build the",
      titleHighlight: "Future Together",
      subtitle:
        "Have a project in mind? Or just want to explore how AI can transform your business? Reach out to our expert team.",
      labels: {
        phone: "Phone",
        email: "Email",
        location: "Location",
        name: "Name",
        emailField: "Email",
        subject: "Subject",
        message: "Message",
      },
      placeholders: {
        name: "John Doe",
        email: "john@example.com",
        subject: "AI Integration Project",
        message: "Tell us about your project...",
      },
      status: {
        configMissing:
          "Contact form is not configured yet. Add VITE_WEB3FORMS_ACCESS_KEY to your .env file.",
        sending: "Sending...",
        send: "Send Message",
        success: "Thanks! Your message has been sent. We will get back to you soon.",
        error: "Something went wrong. Please try again.",
        generalError: "Unable to send your message right now.",
      },
      map: {
        title: "Our Hyderabad Office",
        location: "Knowledge Park, HITEC City, Hyderabad, India",
        button: "Open in Google Maps",
      },
    },
    footer: {
      intro:
        "Delivering high-end AI software solutions and digital transformation for modern enterprises. Based in the heart of technology, Hyderabad.",
      quickLinks: "Quick Links",
      servicesTitle: "Our Services",
      contact: "Contact Us",
      headquarters: "Headquarters",
      legalPrivacy: "Privacy Policy",
      legalTerms: "Terms of Service",
      learnPage: "Learn Page",
      copyright: "All rights reserved.",
    },
    home: {
      aboutTitleStart: "Modernizing Business",
      aboutTitleBreak: "through",
      aboutTitleHighlight: "Intelligent Innovation",
      aboutParagraph:
        "Rubrix Software Solutions LLP is a Hyderabad-based technology company specializing in AI-driven software solutions, intelligent automation, and scalable digital products. We help businesses modernize operations with cutting-edge technology and practical innovation.",
    },
    learn: {
      bannerTag: "Featured Course",
      titleStart: "Intro to",
      titleHighlight: "AI",
      subtitle:
        "Master the world of Artificial Intelligence from basics to advanced application building. A comprehensive guide for the next generation of engineers.",
      stats: {
        modules: "10 Modules",
        hours: "3 Hours 20 Mins",
        students: "1.2k Students",
      },
      cta: "Enroll Now",
      curriculum: "Curriculum Structure",
      outcomesTitle: "Learning Outcomes",
      modules: [
        { title: "Course Introduction", duration: "20 mins", level: "Beginner" },
        { title: "Fundamentals of Data", duration: "20 mins", level: "Beginner" },
        { title: "Basics of Machine Learning", duration: "20 mins", level: "Beginner" },
        { title: "Intro to Deep Learning", duration: "20 mins", level: "Beginner" },
        { title: "Basics of Computer Vision", duration: "20 mins", level: "Beginner" },
        { title: "Basics of NLP", duration: "20 mins", level: "Beginner" },
        { title: "Generative AI Introduction", duration: "20 mins", level: "Beginner" },
        { title: "Basics of Prompt Engineering", duration: "20 mins", level: "Beginner" },
        { title: "AI in Different Domains", duration: "20 mins", level: "Beginner" },
        { title: "Course Summary", duration: "20 mins", level: "Beginner" },
      ],
      outcomes: [
        "Understand the core math behind AI",
        "Build practical ML models",
        "Master prompt engineering techniques",
        "Deploy AI applications to cloud",
        "Ethical considerations in AI design",
        "Master AI-driven automation workflows",
        "Apply neural networks to real-world datasets",
      ],
    },
    privacy: {
      tag: "Privacy Policy",
      title: "Privacy Policy for Rubrix Software Solutions LLP",
      intro:
        "We build AI software and digital products for businesses, and we handle client and website information with care. This policy explains how we collect, use, and protect information when you visit our website or work with us.",
      metaLocation: "Hyderabad, India",
      metaService: "AI software development services",
      sections: [
        {
          title: "Information we collect",
          body:
            "We may collect contact details, business information, project requirements, support messages, website usage data, and technical information such as device type, browser version, and IP address. We collect only the information needed to deliver our services, improve our platform, and respond to enquiries.",
        },
        {
          title: "How we use information",
          body:
            "Rubrix Software Solutions LLP uses information to provide AI software development services, build and maintain client solutions, communicate about projects, improve performance, detect abuse, comply with legal obligations, and send administrative updates related to our services.",
        },
        {
          title: "Sharing and disclosure",
          body:
            "We do not sell personal information. We may share information with trusted service providers who support our operations, with clients and team members involved in a project, or where required by law, court order, or lawful request from a government authority.",
        },
        {
          title: "Data retention and security",
          body:
            "We retain personal information only for as long as necessary for the purpose it was collected, unless a longer period is required by law or contract. We use reasonable administrative, technical, and physical safeguards to protect information, but no system can be guaranteed to be completely secure.",
        },
        {
          title: "Your rights and choices",
          body:
            "Depending on applicable law, you may request access to, correction of, or deletion of your personal information, or object to certain processing activities. You may also choose not to provide certain information, though that may limit our ability to respond or deliver services.",
        },
        {
          title: "Contact",
          body:
            "For privacy questions or requests, contact us at admin@rubrixglobal.com or write to our headquarters in Hyderabad, India.",
        },
      ],
      cookiesTitle: "Cookies and analytics",
      cookiesBody:
        "We may use cookies or similar technologies to remember preferences, measure site performance, and understand how visitors use our website. You can adjust cookie settings through your browser, but some features may not work as intended if cookies are disabled.",
      lastUpdated: "Last updated: May 22, 2026",
    },
    terms: {
      tag: "Terms of Service",
      title: "Terms of Service",
      intro:
        "These terms apply to our website and to the AI software development services we provide from Hyderabad, India. They are designed to set clear expectations around delivery, usage, ownership, and responsibility.",
      metaLocation: "Hyderabad, India",
      metaService: "Professional services agreement",
      sections: [
        {
          title: "Scope of services",
          body:
            "Rubrix Software Solutions LLP provides AI software development, automation, web and mobile application development, cloud engineering, systems integration, and related consulting services. Each engagement may also be governed by a separate proposal, statement of work, or master services agreement.",
        },
        {
          title: "Client responsibilities",
          body:
            "Clients are responsible for providing accurate project information, timely feedback, required access credentials, and any approvals needed to deliver the work. Delays caused by missing inputs, third-party dependencies, or changes in scope may affect timelines and fees.",
        },
        {
          title: "Intellectual property",
          body:
            "Unless otherwise agreed in writing, each party retains ownership of its pre-existing intellectual property. Upon full payment, deliverables created specifically for a client will be transferred or licensed as stated in the applicable project agreement.",
        },
        {
          title: "Acceptable use",
          body:
            "You may not misuse our website or services, interfere with security or availability, attempt unauthorized access, upload malicious code, or use our services in violation of applicable law. We may suspend access if we believe these terms have been breached.",
        },
        {
          title: "Fees and payment",
          body:
            "Fees, payment milestones, taxes, and billing terms will be set out in the relevant project agreement or invoice. Late payments may result in delayed delivery, paused work, or suspension of services until outstanding amounts are settled.",
        },
        {
          title: "Liability and disclaimers",
          body:
            "Our services are provided with professional care, but we do not guarantee that every product will be error-free or uninterrupted. To the fullest extent permitted by law, our liability for indirect or consequential damages is excluded and any direct liability may be limited by contract.",
        },
      ],
      governingLawTitle: "Governing law",
      governingLawBody:
        "These terms are governed by the laws of India. Any disputes will be subject to the competent courts in Hyderabad, Telangana, unless a separate written agreement says otherwise.",
      changesTitle: "Changes to these terms",
      changesBody:
        "We may update these terms from time to time to reflect changes in our services, legal requirements, or business operations. Continued use of the website or our services after an update means you accept the revised terms.",
      lastUpdated: "Last updated: May 22, 2026",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      services: "الخدمات",
      about: "من نحن",
      whyUs: "لماذا نحن",
      learn: "تعلّم",
      contact: "تواصل معنا",
      getStarted: "ابدأ الآن",
      switchToArabic: "English",
      lightMode: "الوضع الفاتح",
      darkMode: "الوضع الداكن",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
    },
    hero: {
      titleStart: "نبني",
      titleHighlight: "برمجيات ذكية",
      titleEnd: "للمستقبل",
      description:
        "تقدّم Rubrix Software Solutions LLP حلول برمجية قابلة للتوسع ومدعومة بالذكاء الاصطناعي للشركات الحديثة التي تطمح إلى الريادة في العصر الرقمي.",
      primaryCta: "احجز استشارة",
      secondaryCta: "استكشف الخدمات",
    },
    services: {
      titleStart: "الخدمات",
      titleHighlight: "الأساسية",
      titleEnd: "الرقمية",
      subtitle:
        "نقدّم مجموعة متكاملة من الحلول التقنية المصممة لدفع أعمالك نحو مستقبل أكثر ذكاءً وكفاءة.",
      cards: [
        {
          title: "حلول البرمجيات بالذكاء الاصطناعي",
          description:
            "تطوير خوارزميات ونماذج ذكية تشغّل تجارب برمجية من الجيل التالي.",
        },
        {
          title: "تطوير برمجيات مخصصة",
          description:
            "منتجات رقمية مصممة خصيصًا ببنية قابلة للتوسع لتلبية احتياجات عملك المحددة.",
        },
        {
          title: "أتمتة الأعمال",
          description:
            "تبسيط العمليات وإزالة الاختناقات اليدوية عبر أتمتة ذكية لسير العمل.",
        },
        {
          title: "تطوير الويب",
          description:
            "تطبيقات ويب سريعة الاستجابة وعالية الأداء ببنية حديثة وتجربة استخدام سلسة.",
        },
        {
          title: "تطوير تطبيقات الجوال",
          description:
            "حلول أصلية ومتعددة المنصات مصممة لتحقيق أعلى تفاعل وأداء.",
        },
        {
          title: "تكامل الذكاء الاصطناعي",
          description:
            "دمج قدرات الذكاء الاصطناعي بسلاسة في أنظمتك الحالية لرفع الإنتاجية.",
        },
        {
          title: "تطوير منتجات SaaS",
          description:
            "تطوير شامل لمنصات برمجية سحابية مع دعم تعدد العملاء.",
        },
        {
          title: "تصميم واجهات وتجربة مستخدم حديثة",
          description:
            "تجارب بصرية مبهرة تركز على سهولة الاستخدام وإمكانية الوصول وهوية العلامة.",
        },
      ],
    },
    why: {
      titleStart: "لماذا تختار الشركات",
      titleHighlight: "Rubrix",
      subtitle:
        "في مشهد رقمي سريع التغير، تعاون مع شركة تفهم نقطة التقاء الهندسة المتقدمة بالنمو التجاري الاستراتيجي.",
      bullets: [
        "رضا العملاء بنسبة 100%",
        "تكامل ذكاء اصطناعي متقدم",
        "عملية تطوير مرنة",
        "أمان بمستوى المؤسسات",
      ],
      reasons: [
        {
          title: "تقنية مبتكرة",
          description:
            "نبقى في الطليعة في مجالي الذكاء الاصطناعي وهندسة البرمجيات لنقدّم لك أدوات الغد اليوم.",
        },
        {
          title: "بنية قابلة للتوسع",
          description:
            "أنظمتنا مبنية لتنمو مع أعمالك وتتعامل مع الأحمال المتزايدة بسهولة وموثوقية.",
        },
        {
          title: "حلول تركّز على الأعمال",
          description:
            "نحن لا نكتب الشيفرة فقط؛ بل نحلّ مشكلات الأعمال بتقنية عملية قائمة على العائد.",
        },
        {
          title: "تسليم سريع",
          description:
            "دورات تطوير فعّالة ومنهجيات مرنة تساعد منتجاتك على الوصول إلى السوق بشكل أسرع.",
        },
        {
          title: "واجهات وتجربة مستخدم حديثة",
          description:
            "التصميم في صميم عملنا. نصمم واجهات ليست وظيفية فحسب، بل ممتعة أيضًا.",
        },
        {
          title: "دعم موثوق",
          description:
            "دعم وصيانة مخصصة بعد الإطلاق لضمان عمل أنظمتك بسلاسة على مدار الساعة.",
        },
      ],
    },
    contact: {
      titleStart: "لنَبْنِ",
      titleHighlight: "المستقبل معًا",
      subtitle:
        "هل لديك مشروع في ذهنك؟ أم ترغب فقط في استكشاف كيف يمكن للذكاء الاصطناعي أن يغيّر أعمالك؟ تواصل مع فريقنا المتخصص.",
      labels: {
        phone: "الهاتف",
        email: "البريد الإلكتروني",
        location: "الموقع",
        name: "الاسم",
        emailField: "البريد الإلكتروني",
        subject: "الموضوع",
        message: "الرسالة",
      },
      placeholders: {
        name: "أحمد محمد",
        email: "ahmed@example.com",
        subject: "مشروع تكامل الذكاء الاصطناعي",
        message: "أخبرنا عن مشروعك...",
      },
      status: {
        configMissing:
          "نموذج التواصل غير مهيأ بعد. أضف VITE_WEB3FORMS_ACCESS_KEY إلى ملف .env.",
        sending: "جارٍ الإرسال...",
        send: "إرسال الرسالة",
        success: "شكرًا لك! تم إرسال رسالتك وسنعود إليك قريبًا.",
        error: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
        generalError: "تعذر إرسال رسالتك في الوقت الحالي.",
      },
      map: {
        title: "مكتبنا في حيدر آباد",
        location: "Knowledge Park, HITEC City, Hyderabad, India",
        button: "فتح في خرائط Google",
      },
    },
    footer: {
      intro:
        "نقدّم حلول برمجية عالية المستوى مدعومة بالذكاء الاصطناعي وخدمات التحول الرقمي للمؤسسات الحديثة، من قلب التكنولوجيا في حيدر آباد.",
      quickLinks: "روابط سريعة",
      servicesTitle: "خدماتنا",
      contact: "تواصل معنا",
      headquarters: "المقر الرئيسي",
      legalPrivacy: "سياسة الخصوصية",
      legalTerms: "شروط الخدمة",
      learnPage: "صفحة التعلّم",
      copyright: "جميع الحقوق محفوظة.",
    },
    home: {
      aboutTitleStart: "تحديث الأعمال",
      aboutTitleBreak: "من خلال",
      aboutTitleHighlight: "الابتكار الذكي",
      aboutParagraph:
        "Rubrix Software Solutions LLP شركة تقنية مقرها حيدر آباد، متخصصة في حلول البرمجيات المدعومة بالذكاء الاصطناعي، والأتمتة الذكية، والمنتجات الرقمية القابلة للتوسع. نساعد الشركات على تحديث عملياتها عبر تقنية متقدمة وابتكار عملي.",
    },
    learn: {
      bannerTag: "دورة مميزة",
      titleStart: "مقدمة في",
      titleHighlight: "الذكاء الاصطناعي",
      subtitle:
        "أتقن عالم الذكاء الاصطناعي من الأساسيات إلى بناء التطبيقات المتقدمة. دليل شامل للجيل القادم من المهندسين.",
      stats: {
        modules: "10 وحدات",
        hours: "3 ساعات و20 دقيقة",
        students: "1.2 ألف طالب",
      },
      cta: "سجّل الآن",
      curriculum: "هيكل المنهج",
      outcomesTitle: "مخرجات التعلّم",
      modules: [
        { title: "مقدمة الدورة", duration: "20 دقيقة", level: "مبتدئ" },
        { title: "أساسيات البيانات", duration: "20 دقيقة", level: "مبتدئ" },
        { title: "أساسيات تعلّم الآلة", duration: "20 دقيقة", level: "مبتدئ" },
        { title: "مقدمة في التعلّم العميق", duration: "20 دقيقة", level: "مبتدئ" },
        { title: "أساسيات الرؤية الحاسوبية", duration: "20 دقيقة", level: "مبتدئ" },
        { title: "أساسيات معالجة اللغة الطبيعية", duration: "20 دقيقة", level: "مبتدئ" },
        { title: "مقدمة في الذكاء الاصطناعي التوليدي", duration: "20 دقيقة", level: "مبتدئ" },
        { title: "أساسيات هندسة الأوامر", duration: "20 دقيقة", level: "مبتدئ" },
        { title: "الذكاء الاصطناعي في مجالات مختلفة", duration: "20 دقيقة", level: "مبتدئ" },
        { title: "ملخص الدورة", duration: "20 دقيقة", level: "مبتدئ" },
      ],
      outcomes: [
        "فهم الرياضيات الأساسية وراء الذكاء الاصطناعي",
        "بناء نماذج عملية لتعلّم الآلة",
        "إتقان تقنيات هندسة الأوامر",
        "نشر تطبيقات الذكاء الاصطناعي على السحابة",
        "فهم الاعتبارات الأخلاقية في تصميم الذكاء الاصطناعي",
        "إتقان سير عمل الأتمتة المدعوم بالذكاء الاصطناعي",
        "تطبيق الشبكات العصبية على بيانات حقيقية",
      ],
    },
    privacy: {
      tag: "سياسة الخصوصية",
      title: "سياسة الخصوصية الخاصة بـ Rubrix Software Solutions LLP",
      intro:
        "نبني برمجيات ومنتجات رقمية مدعومة بالذكاء الاصطناعي للشركات، ونتعامل مع معلومات العملاء ومعلومات موقعنا بعناية. تشرح هذه السياسة كيف نجمع المعلومات ونستخدمها ونحميها عند زيارتك لموقعنا أو العمل معنا.",
      metaLocation: "حيدر آباد، الهند",
      metaService: "خدمات تطوير برمجيات بالذكاء الاصطناعي",
      sections: [
        {
          title: "المعلومات التي نجمعها",
          body:
            "قد نجمع بيانات الاتصال، ومعلومات الأعمال، ومتطلبات المشروع، ورسائل الدعم، وبيانات استخدام الموقع، ومعلومات تقنية مثل نوع الجهاز وإصدار المتصفح وعنوان IP. نجمع فقط المعلومات اللازمة لتقديم خدماتنا وتحسين منصتنا والرد على الاستفسارات.",
        },
        {
          title: "كيف نستخدم المعلومات",
          body:
            "تستخدم Rubrix Software Solutions LLP المعلومات لتقديم خدمات تطوير البرمجيات بالذكاء الاصطناعي، وبناء حلول العملاء وصيانتها، والتواصل بشأن المشاريع، وتحسين الأداء، واكتشاف إساءة الاستخدام، والامتثال للالتزامات القانونية، وإرسال التحديثات الإدارية المتعلقة بخدماتنا.",
        },
        {
          title: "المشاركة والإفصاح",
          body:
            "نحن لا نبيع المعلومات الشخصية. وقد نشارك المعلومات مع مزودي خدمات موثوقين يدعمون عملياتنا، أو مع العملاء وأعضاء الفريق المشاركين في المشروع، أو عندما يقتضي القانون أو أمر قضائي أو طلب قانوني من جهة حكومية.",
        },
        {
          title: "الاحتفاظ بالبيانات والأمان",
          body:
            "نحتفظ بالمعلومات الشخصية فقط للمدة اللازمة للغرض الذي جُمعت من أجله، ما لم تتطلب القوانين أو العقود مدة أطول. نستخدم ضمانات إدارية وتقنية ومادية معقولة لحماية المعلومات، لكن لا يمكن ضمان أي نظام على أنه آمن تمامًا.",
        },
        {
          title: "حقوقك وخياراتك",
          body:
            "وفقًا للقانون المعمول به، يمكنك طلب الوصول إلى معلوماتك الشخصية أو تصحيحها أو حذفها، أو الاعتراض على بعض أنشطة المعالجة. ويمكنك أيضًا اختيار عدم تقديم بعض المعلومات، مع العلم أن ذلك قد يحد من قدرتنا على الرد أو تقديم الخدمات.",
        },
        {
          title: "التواصل",
          body:
            "للاستفسارات أو الطلبات المتعلقة بالخصوصية، تواصل معنا عبر admin@rubrixglobal.com أو اكتب إلى مقرنا الرئيسي في حيدر آباد، الهند.",
        },
      ],
      cookiesTitle: "ملفات تعريف الارتباط والتحليلات",
      cookiesBody:
        "قد نستخدم ملفات تعريف الارتباط أو تقنيات مشابهة لتذكر التفضيلات وقياس أداء الموقع وفهم كيفية استخدام الزوار لموقعنا. يمكنك تعديل إعدادات ملفات الارتباط من خلال المتصفح، لكن بعض الميزات قد لا تعمل كما ينبغي إذا تم تعطيلها.",
      lastUpdated: "آخر تحديث: 22 مايو 2026",
    },
    terms: {
      tag: "شروط الخدمة",
      title: "شروط الخدمة",
      intro:
        "تنطبق هذه الشروط على موقعنا الإلكتروني وعلى خدمات تطوير البرمجيات بالذكاء الاصطناعي التي نقدمها من حيدر آباد، الهند. وهي مصممة لوضع توقعات واضحة بشأن التسليم والاستخدام والملكية والمسؤولية.",
      metaLocation: "حيدر آباد، الهند",
      metaService: "اتفاقية خدمات احترافية",
      sections: [
        {
          title: "نطاق الخدمات",
          body:
            "تقدم Rubrix Software Solutions LLP خدمات تطوير برمجيات بالذكاء الاصطناعي، والأتمتة، وتطوير تطبيقات الويب والجوال، والهندسة السحابية، وتكامل الأنظمة، والاستشارات ذات الصلة. وقد يحكم كل مشروع عرض منفصل أو بيان عمل أو اتفاقية خدمات رئيسية.",
        },
        {
          title: "مسؤوليات العميل",
          body:
            "العميل مسؤول عن تقديم معلومات دقيقة عن المشروع، والملاحظات في الوقت المناسب، وبيانات الوصول المطلوبة، وأي موافقات لازمة لتنفيذ العمل. وقد تؤثر التأخيرات الناتجة عن نقص المدخلات أو الاعتماد على أطراف ثالثة أو تغيّر النطاق في الجداول الزمنية والرسوم.",
        },
        {
          title: "الملكية الفكرية",
          body:
            "ما لم يُتفق كتابيًا على خلاف ذلك، يحتفظ كل طرف بملكيته الفكرية السابقة. وبعد السداد الكامل، تُنقل أو تُرخّص المخرجات التي أُنشئت خصيصًا للعميل وفقًا لما هو منصوص عليه في اتفاقية المشروع المعمول بها.",
        },
        {
          title: "الاستخدام المقبول",
          body:
            "يُمنع إساءة استخدام موقعنا أو خدماتنا، أو التأثير على الأمان أو التوافر، أو محاولة الوصول غير المصرح به، أو رفع برمجيات خبيثة، أو استخدام خدماتنا بما يخالف القانون المعمول به. وقد نعلّق الوصول إذا اعتقدنا أنه تم انتهاك هذه الشروط.",
        },
        {
          title: "الرسوم والدفع",
          body:
            "تُحدد الرسوم ومراحل الدفع والضرائب وشروط الفوترة في اتفاقية المشروع أو الفاتورة ذات الصلة. وقد يؤدي التأخر في السداد إلى تأخير التسليم أو إيقاف العمل مؤقتًا أو تعليق الخدمات حتى تسوية المبالغ المستحقة.",
        },
        {
          title: "المسؤولية وإخلاء المسؤولية",
          body:
            "تُقدم خدماتنا بعناية مهنية، لكننا لا نضمن أن تكون كل المنتجات خالية من الأخطاء أو الانقطاع. وإلى الحد الذي يسمح به القانون، تُستثنى مسؤوليتنا عن الأضرار غير المباشرة أو اللاحقة، وقد تُقيد أي مسؤولية مباشرة بموجب العقد.",
        },
      ],
      governingLawTitle: "القانون الحاكم",
      governingLawBody:
        "تخضع هذه الشروط لقوانين الهند. وتُحال أي نزاعات إلى المحاكم المختصة في حيدر آباد، تلانجانا، ما لم تنص اتفاقية مكتوبة منفصلة على خلاف ذلك.",
      changesTitle: "تغييرات هذه الشروط",
      changesBody:
        "قد نقوم بتحديث هذه الشروط من وقت لآخر لتعكس التغييرات في خدماتنا أو المتطلبات القانونية أو عملياتنا التجارية. ويعني استمرار استخدام الموقع أو خدماتنا بعد التحديث أنك تقبل الشروط المعدلة.",
      lastUpdated: "آخر تحديث: 22 مايو 2026",
    },
  },
} as const;

export type TranslationSet = typeof translations.en;
