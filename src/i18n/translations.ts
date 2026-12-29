export type Lang = 'uz' | 'en'

export const translations = {
  uz: {
    nav: {
      about: 'Men haqimda',
      services: 'Xizmatlar',
      tech: 'Texnologiyalar',
      experience: 'Tajriba',
      otherProjects: 'Loyihalar',
      ai: 'AI vositalar',
      certificates: 'Sertifikatlar',
      contact: 'Aloqa',
      hireMe: 'Ish taklif qiling',
    },
    hero: {
      badge: 'Ish uchun ochiqman',
      greeting: 'Salom, men',
      role: 'Full Stack va Game dasturchi',
      city: 'Toshkent',
      typingRoles: ['Full Stack Developer', 'Game Developer', 'React Developer', 'Node.js Developer', 'Telegram Bot Developer'],
      description:
        "Zamonaviy, tez va chiroyli veb-ilovalar yarataman. React, TypeScript, Tailwind CSS va Node.js — mening kundalik qurollarim.",
      ctaPrimary: 'Loyihalarim',
      ctaSecondary: 'Bog’lanish',
      ctaResume: 'Rezyume',
      stats: {
        projects: 'Loyihalar',
        stack: 'Texnologiyalar',
        coffee: 'Chashka qahva',
      },
      terminal: {
        title: 'terminal — zsh',
        whoamiCmd: '$ whoami',
        whoamiResult: 'axror_murodov — Full Stack & Game Developer',
        catCmd: '$ cat stack.json',
      },
    },
    about: {
      title: 'Men haqimda',
      subtitle: 'Meni tanishtiraman',
      paragraph1:
        'Salom! Men Axror Murodov — Toshkentda (O‘zbekiston) joylashgan Full Stack va Game dasturchiman. Foydalanuvchi tajribasi yaxshi bo‘lgan, tez va barqaror interfeyslar hamda backend xizmatlarini yaratishga qiziqaman.',
      paragraph2:
        'Hozirda Mars IT School bilan hamkorlikda bilim va tajribamni oshirib bormoqdaman. React va TypeScript ekotizimida loyihalar ustida ishlash, real muammolarni interfeys darajasida hal qilishni yoqtiraman.',
      paragraph3:
        'Kod yozishdan tashqari, AI vositalaridan (Claude, ChatGPT, Cursor) unumli foydalanib, ish jarayonimni tezlashtiraman.',
      locationLabel: 'Manzil',
      affiliationLabel: 'Ta’lim / Hamkorlik',
      emailLabel: 'Email',
      githubTitle: 'GitHub',
    },
    services: {
      title: 'Xizmatlar',
      subtitle: 'Nima qila olaman',
      cta: 'Loyihani muhokama qilish',
      ctaNote: 'Odatda 24 soat ichida javob beraman.',
      items: {
        landing: {
          title: 'Landing sahifa va veb-sayt',
          description: 'Biznesingiz uchun tez yuklanadigan, mobilga moslashgan va SEO’ga tayyor sayt — dizayndan (Figma) tortib joylashtirishgacha.',
        },
        webapp: {
          title: 'Veb-ilova va admin panel',
          description: 'React va TypeScript asosida dashboard, CRM, buyurtma tizimi kabi interaktiv ilovalar.',
        },
        backend: {
          title: 'Backend va REST API',
          description: 'Node.js/Express asosida API, JWT autentifikatsiya, ma’lumotlar bazasi va Swagger hujjati.',
        },
        bots: {
          title: 'Telegram bot va integratsiyalar',
          description: 'Buyurtma qabul qilish, xabarnoma yuborish va saytni Telegram bilan bog‘lovchi botlar.',
        },
      },
    },
    tech: {
      title: 'Texnologiyalar',
      subtitle: 'Ish qurollarim',
      groups: {
        frontend: 'Frontend',
        data: 'Ma’lumot / API',
        backend: 'Backend',
        tools: 'Vositalar',
        ai: 'Sun’iy intellekt',
      },
    },
    experience: {
      title: 'Tajriba',
      subtitle: 'Yo‘lim',
      marsIt: {
        title: 'Full Stack Dasturchi (o‘quvchi)',
        period: 'Hozirgacha',
        description:
          'Mars IT School dasturida React, TypeScript va zamonaviy frontend arxitekturasini, shuningdek Node.js/Express asosidagi backend ishlab chiqishni chuqur o‘rganmoqdaman, amaliy loyihalar ustida ishlayapman.',
      },
      freelance: {
        title: 'Freelance Full Stack Dasturchi',
        period: 'Hozirgacha',
        description:
          'Mustaqil tartibda kichik biznes va shaxsiy loyihalar uchun veb-saytlar hamda veb-ilovalar ishlab chiqaman.',
      },
    },
    otherProjects: {
      title: 'Loyihalarim',
      subtitle: 'GitHub’dagi ishlarim',
      description: 'Turli sohalar uchun yaratgan amaliy loyihalarim — har biri real muammoni hal qilish uchun qurilgan.',
      viewSite: 'Saytga o‘tish',
      viewCode: 'Kodni ko‘rish',
      featured: 'Asosiy',
      filterLabel: 'Loyihalarni saralash',
      filters: { all: 'Barchasi', fullstack: 'Full Stack', web: 'Veb', game: 'O‘yin' },
    },
    testimonials: {
      title: 'Tavsiyalar',
      description: 'Birga o‘rgangan, ishlagan va loyihalar yaratgan insonlarning fikrlari.',
      emptyTitle: 'Birga ishlaganmizmi?',
      emptyDescription: 'Hozircha tavsiyalar joylanmagan. Ustozim yoki hamkorim bo‘lsangiz, birga ishlash tajribamiz haqida fikringizni yuborishingiz mumkin.',
      action: 'Fikr bildirish',
      emailSubject: 'Portfolio uchun tavsiya',
    },
    aiTools: {
      title: 'Foydalanadigan AI vositalarim',
      subtitle: 'Ishimni tezlashtiruvchi yordamchilar',
      claude: 'Murakkab masalalarni tahlil qilish, kod yozish va refaktoring uchun asosiy AI yordamchim.',
      chatgpt: 'G‘oyalarni tezda sinab ko‘rish va matnlar bilan ishlash uchun foydalanaman.',
      cursor: 'AI asosidagi kod muharriri — loyiha ichida tezkor o‘zgarishlar kiritish uchun.',
      copilot: 'Kod yozish jarayonida avtomatik tugallash va takliflar uchun.',
    },
    certificates: {
      title: 'Sertifikatlar',
      subtitle: 'Tasdiqlangan bilimlarim',
      verify: 'Haqiqiyligini tekshirish',
      viewImage: 'Sertifikatni kattalashtirib ko‘rish',
    },
    contact: {
      title: 'Bog‘lanish',
      subtitle: 'Loyihangiz bormi? Yozing!',
      description:
        'Savol, taklif yoki hamkorlik bo‘yicha yozing. Email yoki Telegram orqali ham bog‘lanishingiz mumkin.',
      formName: 'Ismingiz',
      formEmail: 'Email manzilingiz',
      formMessage: 'Xabaringiz',
      formSubmit: 'Xabar yuborish',
      formSending: 'Yuborilmoqda...',
      formSuccess: 'Xabaringiz yuborildi! Tez orada javob beraman.',
      formError: 'Yuborilmadi. Internet aloqasini tekshirib, qayta yuboring.',
      emailLabel: 'Email',
      phoneLabel: 'Telefon',
      telegramLabel: 'Telegram',
      locationLabel: 'Manzil',
      copy: 'Nusxa olish',
      copied: 'Nusxa olindi!',
      formTooLong: 'Xabar juda uzun (ko‘pi bilan 2000 belgi).',
    },
    footer: {
      rights: 'Barcha huquqlar himoyalangan.',
      builtWith: 'React, TypeScript va Tailwind CSS yordamida qurilgan.',
      backToTop: 'Yuqoriga',
      menu: 'Menyu',
      scrollDown: 'Pastga',
      switchLang: 'Tilni almashtirish',
    },
    learning: {
      title: 'Hozir o‘rganmoqdaman',
    },
    notFound: {
      title: 'Sahifa topilmadi',
      description: 'Siz qidirgan sahifa mavjud emas yoki ko‘chirilgan.',
      backHome: 'Bosh sahifaga qaytish',
    },
  },
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      tech: 'Tech Stack',
      experience: 'Experience',
      otherProjects: 'Projects',
      ai: 'AI Tools',
      certificates: 'Certificates',
      contact: 'Contact',
      hireMe: 'Hire me',
    },
    hero: {
      badge: 'Available for work',
      greeting: "Hi, I'm",
      role: 'Full Stack & Game Developer',
      city: 'Tashkent',
      typingRoles: ['Full Stack Developer', 'Game Developer', 'React Developer', 'Node.js Developer', 'Telegram Bot Developer'],
      description:
        'I build modern, fast and beautiful web applications. React, TypeScript, Tailwind CSS and Node.js are my everyday tools.',
      ctaPrimary: 'My Projects',
      ctaSecondary: 'Get in Touch',
      ctaResume: 'Resume',
      stats: {
        projects: 'Projects',
        stack: 'Technologies',
        coffee: 'Cups of Coffee',
      },
      terminal: {
        title: 'terminal — zsh',
        whoamiCmd: '$ whoami',
        whoamiResult: 'axror_murodov — Full Stack & Game Developer',
        catCmd: '$ cat stack.json',
      },
    },
    about: {
      title: 'About Me',
      subtitle: 'Get to know me',
      paragraph1:
        "Hi! I'm Axror Murodov, a Full Stack & Game Developer based in Tashkent, Uzbekistan. I love building fast, reliable interfaces and the backend services behind them.",
      paragraph2:
        "I'm currently growing my skills together with Mars IT School. I enjoy working in the React and TypeScript ecosystem, solving real problems at the interface level.",
      paragraph3:
        'Besides writing code, I make good use of AI tools like Claude, ChatGPT and Cursor to speed up my workflow.',
      locationLabel: 'Location',
      affiliationLabel: 'Education / Affiliation',
      emailLabel: 'Email',
      githubTitle: 'GitHub',
    },
    services: {
      title: 'Services',
      subtitle: 'What I can do',
      cta: 'Discuss your project',
      ctaNote: 'I usually reply within 24 hours.',
      items: {
        landing: {
          title: 'Landing pages & websites',
          description: 'Fast, mobile-friendly, SEO-ready sites for your business — from the Figma design through to deployment.',
        },
        webapp: {
          title: 'Web apps & admin panels',
          description: 'Interactive React and TypeScript apps such as dashboards, CRMs and ordering systems.',
        },
        backend: {
          title: 'Backend & REST APIs',
          description: 'Node.js/Express APIs with JWT authentication, a database and Swagger documentation.',
        },
        bots: {
          title: 'Telegram bots & integrations',
          description: 'Bots that take orders, send notifications and connect your site to Telegram.',
        },
      },
    },
    tech: {
      title: 'Tech Stack',
      subtitle: 'My toolbox',
      groups: {
        frontend: 'Frontend',
        data: 'Data / API',
        backend: 'Backend',
        tools: 'Tools',
        ai: 'AI',
      },
    },
    experience: {
      title: 'Experience',
      subtitle: 'My journey',
      marsIt: {
        title: 'Full Stack Developer (Student)',
        period: 'Ongoing',
        description:
          "Deepening my knowledge of React, TypeScript and modern frontend architecture, as well as Node.js/Express backend development, at Mars IT School, working on hands-on projects.",
      },
      freelance: {
        title: 'Freelance Full Stack Developer',
        period: 'Ongoing',
        description:
          'Independently building websites and web applications for small businesses and personal projects.',
      },
    },
    otherProjects: {
      title: 'Projects',
      subtitle: 'My work on GitHub',
      description: 'Hands-on projects I’ve built across different domains — each one solving a real problem.',
      viewSite: 'Visit site',
      viewCode: 'View code',
      featured: 'Featured',
      filterLabel: 'Filter projects',
      filters: { all: 'All', fullstack: 'Full Stack', web: 'Web', game: 'Game' },
    },
    testimonials: {
      title: 'Recommendations',
      description: 'Perspectives from people I have learned, worked, and built projects with.',
      emptyTitle: 'Have we worked together?',
      emptyDescription: 'No recommendations have been published yet. If you are a mentor or collaborator, you can share your experience of working with me.',
      action: 'Share your feedback',
      emailSubject: 'A recommendation for your portfolio',
    },
    aiTools: {
      title: 'AI Tools I Use',
      subtitle: 'Assistants that speed up my work',
      claude: 'My main AI assistant for analyzing complex problems, writing code and refactoring.',
      chatgpt: 'I use it for quickly testing ideas and working with text.',
      cursor: 'An AI-powered code editor for making fast changes inside a project.',
      copilot: 'For autocompletion and suggestions while writing code.',
    },
    certificates: {
      title: 'Certificates',
      subtitle: 'Verified learning',
      verify: 'Verify certificate',
      viewImage: 'View full-size certificate',
    },
    contact: {
      title: 'Contact',
      subtitle: 'Have a project? Let’s talk!',
      description:
        'Write about a question, an offer or a collaboration. You can also reach me by email or Telegram.',
      formName: 'Your Name',
      formEmail: 'Your Email',
      formMessage: 'Your Message',
      formSubmit: 'Send message',
      formSending: 'Sending...',
      formSuccess: "Your message was sent! I'll get back to you soon.",
      formError: 'Not sent. Check your connection and try again.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      telegramLabel: 'Telegram',
      locationLabel: 'Location',
      copy: 'Copy',
      copied: 'Copied!',
      formTooLong: 'The message is too long (2000 characters max).',
    },
    footer: {
      rights: 'All rights reserved.',
      builtWith: 'Built with React, TypeScript and Tailwind CSS.',
      backToTop: 'Back to top',
      menu: 'Menu',
      scrollDown: 'Scroll down',
      switchLang: 'Switch language',
    },
    learning: {
      title: 'Currently Learning',
    },
    notFound: {
      title: 'Page not found',
      description: "The page you're looking for doesn't exist or has moved.",
      backHome: 'Back to home',
    },
  },
} as const

export type TranslationShape = typeof translations.uz
