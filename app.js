(function () {
    "use strict";

    const MKD_RATE = 61.5;

    const TRANSLATIONS = {
        en: {
            "nav.services": "Services",
            "nav.work": "Work",
            "nav.estimator": "Estimator",
            "nav.process": "Process",
            "nav.faq": "FAQ",
            "nav.cta": "Free Demo",
            "hero.badge": "Skopje, North Macedonia · Accepting New Projects",
            "hero.titlePrefix": "Modern Web Solutions for",
            "hero.rotating": ["Skopje Businesses", "Cafés & Bistros", "Boutiques & Retail", "Local Brands"],
            "hero.subtitle": "High-performance websites, interactive digital menus, and multilingual storefronts engineered from scratch. We handle the code, hosting, and domains so you can focus on growth.",
            "hero.primaryCta": "Request a Free Demo",
            "hero.secondaryCta": "Explore Selected Work",
            "hero.hl1": "Native Trilingual",
            "hero.hl2": "Mobile Speed",
            "hero.hl3": "Fully Managed",
            "preview.tab1": "Storefront",
            "preview.tab2": "QR Menu",
            "preview.tab3": "Performance",
            "stats.performance": "Target Lighthouse Performance",
            "stats.langUnit": " Lang",
            "stats.languages": "English, Macedonian & Albanian",
            "stats.managed": "Hosting, Domain & SSL Included",
            "stats.daysUnit": " Days",
            "stats.turnaround": "Typical Launch Turnaround",
            "services.eyebrow": "CAPABILITIES",
            "services.title": "Everything Your Business Needs Online",
            "services.subtitle": "Built specifically for local hospitality, retail, and service brands that want agency-level polish without technical headaches.",
            "services.s1Tag": "Core Build",
            "services.s1Title": "Custom Web Development",
            "services.s1Desc": "Hand-crafted, responsive websites built from scratch for speed and brand identity. Zero bloated templates—engineered to look sharp on every iPhone, Android, and desktop screen.",
            "services.s1Li1": "Mobile-first UX & instant page transitions",
            "services.s1Li2": "Clean semantic SEO structure for Google Maps & Search",
            "services.s1Li3": "Interactive galleries, booking links & WhatsApp integration",
            "services.s2Tag": "Hospitality",
            "services.s2Title": "Interactive QR Digital Menus",
            "services.s2Desc": "Category-filtered menus for cafés, lounges, and restaurants with instant price updates, allergen tags, and zero PDF zooming.",
            "services.s3Tag": "Peace of Mind",
            "services.s3Title": "Full-Service Management",
            "services.s3Desc": "We hold the technical keys: domain registration, fast edge hosting, SSL security, uptime monitoring, and ongoing content updates under one roof.",
            "services.s4Tag": "Local Market",
            "services.s4Title": "Native Multilingual Ready",
            "services.s4Desc": "Seamless switching between English, Macedonian, and Albanian—just like this portfolio—so every customer in Skopje feels at home.",
            "services.s5Tag": "Retail & Fashion",
            "services.s5Title": "Digital Catalogs & Storefronts",
            "services.s5Desc": "Showcase collections with clean filtering, size/variant previews, and direct Instagram or WhatsApp order flows tailored for boutiques and showrooms.",
            "work.eyebrow": "SELECTED WORK & CONCEPTS",
            "work.title": "Built for Skopje Brands",
            "work.filterAll": "All",
            "work.filterRetail": "Retail & Catalog",
            "work.filterHospitality": "Hospitality & QR",
            "work.featuredBadge": "Featured Client",
            "work.p1Desc": "A full React + TypeScript boutique gallery for Evita Chic in Skopje (Sheshi Skenderbe, Old Bazaar). Features 28 curated evening dresses, suits & coats, EU 36–54 size filtering, Quick View modal, and saved wishlist.",
            "work.liveDemoBtn": "Live Demo ↗",
            "work.inspectBtn": "Interactive Preview →",
            "work.similarBtn": "Request similar build",
            "work.hospitalityBadge": "Hospitality System",
            "work.p2Title": "Specialty Café & Roastery Menu",
            "work.p2Desc": "Instant table-scan digital menu system with category tabs, dietary icons, seasonal specials, and one-click language switching for locals and tourists.",
            "work.bistroBadge": "Bistro & Lounge",
            "work.p3Title": "Bistro & Lounge Experience",
            "work.p3Desc": "Atmosphere-first web presence combining photo storytelling, day/night menu switching, Google Maps directions, and direct table booking via WhatsApp or phone.",
            "est.eyebrow": "INTERACTIVE ESTIMATOR",
            "est.title": "Configure Your Project Scope",
            "est.subtitle": "Get an instant ballpark timeline and transparent estimate tailored to your business needs. Send your exact setup straight to our team.",
            "est.step1": "1. Select Solution Type",
            "est.tMenu": "QR Digital Menu",
            "est.tMenuSub": "Cafés & Restaurants",
            "est.tLanding": "Business Website",
            "est.tLandingSub": "Services & Studios",
            "est.tCatalog": "Digital Catalog",
            "est.tCatalogSub": "Boutiques & Retail",
            "est.tCustom": "Custom Platform",
            "est.tCustomSub": "Multi-page & Bespoke",
            "est.step2": "2. Language Coverage",
            "est.l1": "1 Language",
            "est.l2": "2 Languages",
            "est.l3": "EN + MK + SQ",
            "est.step3": "3. Add-ons & Management",
            "est.a1Title": "Print-Ready QR Table Cards",
            "est.a1Desc": "Custom branded QR cards ready for local print",
            "est.a2Title": "Google Business & Local SEO Pack",
            "est.a2Desc": "Maps optimization, schema markup & analytics",
            "est.a3Title": "Full-Service Hosting, Domain & Updates",
            "est.a3Desc": "SSL, backups, uptime monitoring & monthly menu/price edits",
            "est.summaryTitle": "Estimated Investment",
            "est.timelineLabel": "Estimated Delivery",
            "est.paymentLabel": "Payment Method",
            "est.paymentValue": "Local Bank Transfer (NLB)",
            "est.applyBtn": "Request Free Demo With This Setup →",
            "est.disclaimer": "Indicative estimate only. Final pricing is confirmed after reviewing your content and requirements.",
            "process.eyebrow": "WORKFLOW",
            "process.title": "From Idea to Live Launch",
            "process.subtitle": "A clear, zero-stress workflow built for busy business owners.",
            "process.s1Title": "Free Concept Demo",
            "process.s1Desc": "Tell us about your business and share your logo, photos, or menu. We prepare a tailored visual direction before you commit.",
            "process.s2Title": "Design & Build",
            "process.s2Desc": "We code your responsive, multilingual site from scratch with crisp typography, fast image delivery, and mobile-first ergonomics.",
            "process.s3Title": "Domain & Launch",
            "process.s3Desc": "We configure DNS, SSL certificates, and high-speed hosting so your site goes live securely under your own domain.",
            "process.s4Title": "Ongoing Care",
            "process.s4Desc": "Need seasonal price updates, new collection photos, or technical maintenance? Send a message—we handle everything.",
            "faq.eyebrow": "TRANSPARENCY & FAQ",
            "faq.title": "Clear Terms, Zero Surprises",
            "faq.subtitle": "Every partnership is backed by a straightforward bilingual service agreement covering ownership, maintenance, and local payment terms.",
            "faq.docTitle": "RM Digital Service Agreement",
            "faq.docSub": "Bilingual (EN / MK) · Standard Client Terms",
            "faq.docBtn": "Read Terms",
            "faq.pdfBtn": "Download PDF",
            "faq.openPdfBtn": "Open Raw PDF ↗",
            "faq.q1": "Who owns the website content and technical hosting?",
            "faq.a1": "You own 100% of your brand assets, photos, menus, and copy. RM Digital manages the technical credentials—hosting, domain setup, SSL, and maintenance—so you never have to worry about renewals or server issues.",
            "faq.q2": "How are payments and ongoing fees handled?",
            "faq.a2": "Payments are processed cleanly via local bank transfer (NLB) with an agreed one-time development fee and an optional monthly or annual management plan. If payment is not received after the 7th day, the website goes down until settled.",
            "faq.q3": "What do I need to provide before we start?",
            "faq.a3": "Just your logo, final menu or product prices, photos, and contact links. Once provided, we handle layout architecture, multilingual formatting, and optimization.",
            "faq.q4": "Can my site support English, Macedonian, and Albanian?",
            "faq.a4": "Yes! Every RM Digital build can include native EN / MK / SQ switching with proper Cyrillic and Albanian character support, just like this portfolio.",
            "contact.eyebrow": "START A PROJECT",
            "contact.title": "Get Your Free Custom Demo",
            "contact.subtitle": "Share a few details about your business in Skopje or across North Macedonia. We reply fast with ideas and a personalized preview.",
            "contact.emailLabel": "Direct Email",
            "contact.copy": "Copy",
            "contact.locationLabel": "Studio Base",
            "contact.locationVal": "Skopje, North Macedonia (Remote & On-Site)",
            "contact.langLabel": "Working Languages",
            "contact.fName": "Your Name *",
            "contact.fBusiness": "Business / Brand Name",
            "contact.fEmail": "Email or Phone *",
            "contact.fScope": "Project Type",
            "contact.fMessage": "Project Details *",
            "contact.submitBtn": "Prepare & Send Inquiry →",
            "contact.copyBriefBtn": "Copy Summary",
            "footer.tagline": "Professional Digital Partner for Local Growth in Skopje, North Macedonia.",
            "footer.agreement": "Service Agreement",
            "footer.rights": "All rights reserved.",
            "footer.top": "Top"
        },
        mk: {
            "nav.services": "Услуги",
            "nav.work": "Проекти",
            "nav.estimator": "Калкулатор",
            "nav.process": "Процес",
            "nav.faq": "Прашања",
            "nav.cta": "Бесплатно Демо",
            "hero.badge": "Скопје, Северна Македонија · Отворени за нови проекти",
            "hero.titlePrefix": "Модерни веб решенија за",
            "hero.rotating": ["Бизниси во Скопје", "Кафулиња и Бистроа", "Бутици и Продавници", "Локални Брендови"],
            "hero.subtitle": "Брзи веб-страници, интерактивни дигитални менија и повеќејазични каталози изработени од нула. Ние го водиме кодот, хостингот и доменот за вие да се фокусирате на растот.",
            "hero.primaryCta": "Побарај Бесплатно Демо",
            "hero.secondaryCta": "Погледни Проекти",
            "hero.hl1": "Тријазична Поддршка",
            "hero.hl2": "Мобилна Брзина",
            "hero.hl3": "Целосно Одржување",
            "preview.tab1": "Каталог",
            "preview.tab2": "QR Мени",
            "preview.tab3": "Перформанси",
            "stats.performance": "Целни Lighthouse перформанси",
            "stats.langUnit": " Јазици",
            "stats.languages": "Англиски, Македонски и Албански",
            "stats.managed": "Хостинг, Домен и SSL вклучени",
            "stats.daysUnit": " Дена",
            "stats.turnaround": "Вообичаен рок за изработка",
            "services.eyebrow": "МОЖНОСТИ",
            "services.title": "Сè што му треба на вашиот бизнис онлајн",
            "services.subtitle": "Создадено за локални угостителски, модни и услужни брендови кои сакаат врвен дигитален настап без технички грижи.",
            "services.s1Tag": "Основна Изработка",
            "services.s1Title": "Сопствен Веб Развој",
            "services.s1Desc": "Рачно кодирани, респонзивни веб-страници изработени од нула за максимална брзина и бренд идентитет—совршени на секој телефон и компјутер.",
            "services.s1Li1": "Mobile-first дизајн и брзо вчитување",
            "services.s1Li2": "Чиста SEO структура за Google Maps и пребарување",
            "services.s1Li3": "Интерактивни галерии, резервации и WhatsApp интеграција",
            "services.s2Tag": "Угостителство",
            "services.s2Title": "Интерактивни QR Дигитални Менија",
            "services.s2Desc": "Менија по категории за кафулиња и ресторани со брза промена на цени, ознаки за алергени и без зумирање PDF фајлови.",
            "services.s3Tag": "Сигурност",
            "services.s3Title": "Целосно Менаџирање",
            "services.s3Desc": "Ние ги чуваме техничките клучеви: регистрација на домен, брз хостинг, SSL сертификати и редовно одржување под еден покрив.",
            "services.s4Tag": "Локален Пазар",
            "services.s4Title": "Природно Повеќејазични",
            "services.s4Desc": "Моментално префрлување помеѓу англиски, македонски и албански јазик—исто како ова портфолио—за секој клиент да се чувствува добредојден.",
            "services.s5Tag": "Мода и Малопродажба",
            "services.s5Title": "Дигитални Каталози и Излози",
            "services.s5Desc": "Претставете ги вашите колекции со филтри, преглед на големини и директни нарачки преку Instagram или WhatsApp.",
            "work.eyebrow": "ИЗБРАНИ ПРОЕКТИ И КОНЦЕПТИ",
            "work.title": "Изградено за скопски брендови",
            "work.filterAll": "Сите",
            "work.filterRetail": "Бутици и Каталози",
            "work.filterHospitality": "Угостителство и QR",
            "work.featuredBadge": "Издвоен Клиент",
            "work.p1Desc": "Целосна React + TypeScript галерија за бутикот Evita Chic во Скопје (Плоштад Скендербег, Стара Чаршија) со 28 модели фустани, костуми и палта, филтри за големини EU 36–54, Quick View и листа на желби.",
            "work.liveDemoBtn": "Погледни во живо ↗",
            "work.inspectBtn": "Интерактивен Преглед →",
            "work.similarBtn": "Побарај сличен проект",
            "work.hospitalityBadge": "Систем за локали",
            "work.p2Title": "Мени за Specialty Кафуле",
            "work.p2Desc": "Брзо дигитално мени преку QR код со категории, специјалитети и промена на јазик за домашни гости и туристи.",
            "work.bistroBadge": "Бистро и Лаунџ",
            "work.p3Title": "Бистро и Лаунџ Искуство",
            "work.p3Desc": "Модерна веб презентација со фото приказна, дневно/вечерно мени, Google Maps локација и директна резервација на маса.",
            "est.eyebrow": "ИНТЕРАКТИВЕН КАЛКУЛАТОР",
            "est.title": "Конфигурирајте го вашиот проект",
            "est.subtitle": "Добијте брза проценка на рокот и буџетот според вашите потреби, и испратете го изборот директно до нас.",
            "est.step1": "1. Изберете тип на решение",
            "est.tMenu": "QR Дигитално Мени",
            "est.tMenuSub": "Кафулиња и Ресторани",
            "est.tLanding": "Бизнис Веб-страница",
            "est.tLandingSub": "Услуги и Студија",
            "est.tCatalog": "Дигитален Каталог",
            "est.tCatalogSub": "Бутици и Продавници",
            "est.tCustom": "Прилагодена Платформа",
            "est.tCustomSub": "Повеќе страници",
            "est.step2": "2. Јазична покриеност",
            "est.l1": "1 Јазик",
            "est.l2": "2 Јазици",
            "est.l3": "EN + MK + SQ",
            "est.step3": "3. Додатоци и Одржување",
            "est.a1Title": "QR Картички спремни за печат",
            "est.a1Desc": "Брендирани QR картички за маси подготвени за печатница",
            "est.a2Title": "Google Business и Локално SEO",
            "est.a2Desc": "Оптимизација за мапи, schema и аналитика",
            "est.a3Title": "Целосен Хостинг, Домен и Измени",
            "est.a3Desc": "SSL, бекап, надзор и месечни промени на цени/мени",
            "est.summaryTitle": "Проценета Инвестиција",
            "est.timelineLabel": "Рок на изработка",
            "est.paymentLabel": "Начин на плаќање",
            "est.paymentValue": "Банкарски трансфер (НЛБ)",
            "est.applyBtn": "Побарај Бесплатно Демо со овој избор →",
            "est.disclaimer": "Информативна проценка. Конечната цена се потврдува по увид во содржината и барањата.",
            "process.eyebrow": "РАБОТЕН ТЕК",
            "process.title": "Од идеја до активна страница",
            "process.subtitle": "Јасен процес без стрес, прилагоден за зафатени сопственици на бизниси.",
            "process.s1Title": "Бесплатно Демо",
            "process.s1Desc": "Споделете го вашето лого, фотографии или мени. Подготвуваме визуелен концепт пред да донесете одлука.",
            "process.s2Title": "Дизајн и Кодирање",
            "process.s2Desc": "Ја изработуваме вашата повеќејазична страница од нула со чиста типографија и максимална мобилна брзина.",
            "process.s3Title": "Домен и Лансирање",
            "process.s3Desc": "Го поврзуваме доменот, SSL сертификатот и брзиот хостинг за безбедно пуштање во употреба.",
            "process.s4Title": "Тековна Грижа",
            "process.s4Desc": "Ви треба промена на цени, нови колекции или техничка поддршка? Испратете порака—ние завршуваме сè.",
            "faq.eyebrow": "ТРАНСПАРЕНТНОСТ И ПРАШАЊА",
            "faq.title": "Јасни услови, без изненадувања",
            "faq.subtitle": "Секоја соработка е поддржана со јасен двојазичен договор за сопственост, одржување и локално плаќање.",
            "faq.docTitle": "RM Digital Договор за Услуги",
            "faq.docSub": "Двојазичен (EN / MK) · Стандардни услови",
            "faq.docBtn": "Прочитај Услови",
            "faq.pdfBtn": "Преземи PDF",
            "faq.openPdfBtn": "Отвори PDF ↗",
            "faq.q1": "Кој е сопственик на содржината и техничкиот хостинг?",
            "faq.a1": "Вие сте 100% сопственик на брендот, фотографиите, менијата и текстовите. RM Digital управува со техничките ингеренции—хостинг, домен, SSL и одржување.",
            "faq.q2": "Како се врши плаќањето и одржувањето?",
            "faq.a2": "Плаќањето се врши преку локален банкарски трансфер (НЛБ) со еднократен надомест за изработка и опционален месечен или годишен план. Доколку уплатата не пристигне по 7-миот ден, веб-страницата се исклучува до подмирување.",
            "faq.q3": "Што треба да подготвам пред почеток?",
            "faq.a3": "Само вашето лого, финалните цени, фотографии и контакт линкови. Сè останато—дизајн, превод и оптимизација—го средуваме ние.",
            "faq.q4": "Дали страницата може да биде на македонски, албански и англиски?",
            "faq.a4": "Да! Секоја наша изработка поддржува природно префрлување меѓу EN / MK / SQ со целосна поддршка за кирилица и албанско писмо.",
            "contact.eyebrow": "ЗАПОЧНЕТЕ ПРОЕКТ",
            "contact.title": "Добијте бесплатно прилагодено демо",
            "contact.subtitle": "Испратете ни неколку детали за вашиот бизнис во Скопје или низ Македонија. Одговараме брзо со идеи и преглед.",
            "contact.emailLabel": "Директен Е-маил",
            "contact.copy": "Копирај",
            "contact.locationLabel": "Локација",
            "contact.locationVal": "Скопје, Северна Македонија (Онлајн и на терен)",
            "contact.langLabel": "Работни јазици",
            "contact.fName": "Вашето Име *",
            "contact.fBusiness": "Име на Бизнис / Бренд",
            "contact.fEmail": "Е-маил или Телефон *",
            "contact.fScope": "Тип на проект",
            "contact.fMessage": "Детали за проектот *",
            "contact.submitBtn": "Подготви и Испрати Барање →",
            "contact.copyBriefBtn": "Копирај Резиме",
            "footer.tagline": "Професионален дигитален партнер за локален раст во Скопје.",
            "footer.agreement": "Договор за услуги",
            "footer.rights": "Сите права се задржани.",
            "footer.top": "Горе"
        },
        sq: {
            "nav.services": "Shërbimet",
            "nav.work": "Projektet",
            "nav.estimator": "Kalkulatori",
            "nav.process": "Procesi",
            "nav.faq": "Pyetje",
            "nav.cta": "Demo Falas",
            "hero.badge": "Shkup, Maqedonia e Veriut · Pranojmë Projekte të Reja",
            "hero.titlePrefix": "Zgjidhje Moderne Web për",
            "hero.rotating": ["Biznese në Shkup", "Kafene & Bistro", "Butikë & Shitje", "Brende Lokale"],
            "hero.subtitle": "Uebfaqe të shpejta, menu digjitale interaktive dhe katalogë shumëgjuhësh të ndërtuar nga zero. Ne menaxhojmë kodin, hostingun dhe domenin që ju të fokusoheni te rritja.",
            "hero.primaryCta": "Kërko Demo Falas",
            "hero.secondaryCta": "Shiko Projektet",
            "hero.hl1": "3 Gjuhë Native",
            "hero.hl2": "Shpejtësi Mobile",
            "hero.hl3": "Menaxhim i Plotë",
            "preview.tab1": "Dyqan Online",
            "preview.tab2": "Menu QR",
            "preview.tab3": "Performancë",
            "stats.performance": "Performanca e synuar Lighthouse",
            "stats.langUnit": " Gjuhë",
            "stats.languages": "Anglisht, Maqedonisht & Shqip",
            "stats.managed": "Hosting, Domen & SSL të përfshira",
            "stats.daysUnit": " Ditë",
            "stats.turnaround": "Afati tipik i lansimit",
            "services.eyebrow": "AFTËSITË",
            "services.title": "Gjithçka që i duhet biznesit tuaj online",
            "services.subtitle": "Ndërtuar posaçërisht për gastronomi, modë dhe shërbime lokale që duan cilësi të lartë pa kokëçarje teknike.",
            "services.s1Tag": "Ndërtim Bazë",
            "services.s1Title": "Zhvillim Web i Personalizuar",
            "services.s1Desc": "Uebfaqe të koduara nga zero për shpejtësi maksimale dhe identitet të pastër vizual—perfekte në çdo telefon dhe kompjuter.",
            "services.s1Li1": "Dizajn mobile-first dhe navigim i menjëhershëm",
            "services.s1Li2": "Strukturë e pastër SEO për Google Maps dhe Kërkim",
            "services.s1Li3": "Galeri interaktive, rezervime dhe integrim me WhatsApp",
            "services.s2Tag": "Gastronomi",
            "services.s2Title": "Menu Digjitale Interaktive QR",
            "services.s2Desc": "Menu me kategori për kafene dhe restorante, me përditësim të shpejtë çmimesh, etiketa alergjenësh dhe pa zmadhim PDF.",
            "services.s3Tag": "Siguri e Plotë",
            "services.s3Title": "Menaxhim i Plotë Teknik",
            "services.s3Desc": "Ne mbajmë çelësat teknikë: regjistrim domeni, hosting i shpejtë, certifikatë SSL dhe mirëmbajtje e vazhdueshme në një vend.",
            "services.s4Tag": "Tregu Lokal",
            "services.s4Title": "Gati për Shumë Gjuhë",
            "services.s4Desc": "Kalim i menjëhershëm mes anglishtes, maqedonishtes dhe shqipes—njësoj si ky portofol—që çdo klient në Shkup të ndihet rehat.",
            "services.s5Tag": "Modë & Shitje",
            "services.s5Title": "Katalogë Digjitalë & Dyqane",
            "services.s5Desc": "Prezantoni koleksionet me filtra të pastër, madhësi dhe porosi direkte përmes Instagram ose WhatsApp.",
            "work.eyebrow": "PROJEKTE & KONCEPTE TË ZGJEDHURA",
            "work.title": "Ndërtuar për brendet e Shkupit",
            "work.filterAll": "Të gjitha",
            "work.filterRetail": "Butikë & Katalogë",
            "work.filterHospitality": "Gastronomi & QR",
            "work.featuredBadge": "Klient i Veçuar",
            "work.p1Desc": "Galeri e plotë React + TypeScript për butikun Evita Chic në Shkup (Sheshi Skënderbe, Çarshia e Vjetër) me 28 modele fustanesh, kostumesh dhe palltosh, filtra madhësish EU 36–54, Quick View dhe wishlist.",
            "work.liveDemoBtn": "Shiko Live ↗",
            "work.inspectBtn": "Pamje Interaktive →",
            "work.similarBtn": "Kërko projekt të ngjashëm",
            "work.hospitalityBadge": "Sistem Gastronomie",
            "work.p2Title": "Menu për Kafene Speciale",
            "work.p2Desc": "Sistem menuje QR me skanim të shpejtë në tavolinë, kategori pije/ushqimesh dhe ndërrim gjuhe me një klik.",
            "work.bistroBadge": "Bistro & Lounge",
            "work.p3Title": "Eksperiencë Bistro & Lounge",
            "work.p3Desc": "Prezencë web që kombinon fotografinë, menunë e ditës dhe mbrëmjes, hartën Google Maps dhe rezervimin direkt.",
            "est.eyebrow": "KALKULATOR INTERAKTIV",
            "est.title": "Konfiguroni Projektin Tuaj",
            "est.subtitle": "Merrni një vlerësim të shpejtë të afatit dhe investimit sipas nevojave tuaja dhe dërgojeni direkt te ekipi ynë.",
            "est.step1": "1. Zgjidhni llojin e zgjidhjes",
            "est.tMenu": "Menu Digjitale QR",
            "est.tMenuSub": "Kafene & Restorante",
            "est.tLanding": "Uebfaqe Biznesi",
            "est.tLandingSub": "Shërbime & Studio",
            "est.tCatalog": "Katalog Digjital",
            "est.tCatalogSub": "Butikë & Dyqane",
            "est.tCustom": "Platformë e Personalizuar",
            "est.tCustomSub": "Shumë faqe & funksione",
            "est.step2": "2. Mbulimi me gjuhë",
            "est.l1": "1 Gjuhë",
            "est.l2": "2 Gjuhë",
            "est.l3": "EN + MK + SQ",
            "est.step3": "3. Shtesa & Mirëmbajtje",
            "est.a1Title": "Karta QR gati për printim",
            "est.a1Desc": "Karta të dizajnuara me logon tuaj për tavolina",
            "est.a2Title": "Google Business & SEO Lokale",
            "est.a2Desc": "Optimizim për harta, schema dhe analitikë",
            "est.a3Title": "Hosting, Domen & Përditësime",
            "est.a3Desc": "SSL, backup, monitorim dhe ndryshime mujore çmimesh",
            "est.summaryTitle": "Investimi i Vlerësuar",
            "est.timelineLabel": "Afati i Dorëzimit",
            "est.paymentLabel": "Mënyra e Pagesës",
            "est.paymentValue": "Transfertë Bankare (NLB)",
            "est.applyBtn": "Kërko Demo Falas me këtë Konfigurim →",
            "est.disclaimer": "Vlerësim orientues. Çmimi final konfirmohet pas shqyrtimit të materialeve tuaja.",
            "process.eyebrow": "PROCESI",
            "process.title": "Nga ideja te lansimi",
            "process.subtitle": "Një proces i qartë dhe pa stres për pronarët e zënë të bizneseve.",
            "process.s1Title": "Demo Falas",
            "process.s1Desc": "Na dërgoni logon, fotot ose menunë. Ne përgatisim një drejtim vizual para se të vendosni.",
            "process.s2Title": "Dizajn & Zhvillim",
            "process.s2Desc": "Kodojmë uebfaqen tuaj shumëgjuhëshe nga zero me tipografi të pastër dhe shpejtësi maksimale.",
            "process.s3Title": "Domen & Lansim",
            "process.s3Desc": "Konfigurojmë DNS, certifikatën SSL dhe hostingun e shpejtë në domenin tuaj zyrtar.",
            "process.s4Title": "Kujdes i Vazhdueshëm",
            "process.s4Desc": "Keni nevojë për ndryshim çmimesh apo koleksione të reja? Na shkruani—ne rregullojmë gjithçka.",
            "faq.eyebrow": "TRANSPARENCË & PYETJE",
            "faq.title": "Kushte të Qarta, Zero Befasi",
            "faq.subtitle": "Çdo bashkëpunim mbështetet nga një marrëveshje e qartë dygjuhëshe për pronësinë, mirëmbajtjen dhe pagesat lokale.",
            "faq.docTitle": "Marrëveshja e Shërbimit RM Digital",
            "faq.docSub": "Dygjuhëshe (EN / MK) · Kushtet Standarde",
            "faq.docBtn": "Lexo Kushtet",
            "faq.pdfBtn": "Shkarko PDF",
            "faq.openPdfBtn": "Hap PDF ↗",
            "faq.q1": "Kush e zotëron përmbajtjen dhe hostingun teknik?",
            "faq.a1": "Ju zotëroni 100% të brendit, fotove, menuve dhe teksteve tuaja. RM Digital menaxhon pjesën teknike—hosting, domen, SSL dhe mirëmbajtje.",
            "faq.q2": "Si funksionojnë pagesat dhe mirëmbajtja?",
            "faq.a2": "Pagesat kryhen me transfertë bankare lokale (NLB) me një tarifë zhvillimi dhe plan opsional mujor/vjetor. Nëse pagesa nuk kryhet pas ditës së 7-të, uebfaqja mbyllet deri në shlyerje.",
            "faq.q3": "Çfarë duhet të dërgoj para fillimit?",
            "faq.a3": "Vetëm logon, çmimet finale, fotot dhe linqet e kontaktit. Pjesën tjetër të strukturës dhe optimizimit e bëjmë ne.",
            "faq.q4": "A mund të ketë faqja gjuhën shqipe, maqedonase dhe angleze?",
            "faq.a4": "Po! Çdo projekt i RM Digital mund të përfshijë ndërrim direkt EN / MK / SQ me mbështetje të plotë për të gjitha karakteret.",
            "contact.eyebrow": "FILLO NJË PROJEKT",
            "contact.title": "Merrni Demo-n Tuaj Falas",
            "contact.subtitle": "Ndani disa detaje për biznesin tuaj në Shkup ose kudo në Maqedoni. Përgjigjemi shpejt me ide dhe pamje paraprake.",
            "contact.emailLabel": "Email Direkt",
            "contact.copy": "Kopjo",
            "contact.locationLabel": "Baza e Studios",
            "contact.locationVal": "Shkup, Maqedonia e Veriut (Online & në terren)",
            "contact.langLabel": "Gjuhët e punës",
            "contact.fName": "Emri Juaj *",
            "contact.fBusiness": "Emri i Biznesit / Brendit",
            "contact.fEmail": "Email ose Telefon *",
            "contact.fScope": "Lloji i Projektit",
            "contact.fMessage": "Detajet e Projektit *",
            "contact.submitBtn": "Përgatit & Dërgo Kërkesën →",
            "contact.copyBriefBtn": "Kopjo Përmbledhjen",
            "footer.tagline": "Partner Profesional Digjital për Rritje Lokale në Shkup.",
            "footer.agreement": "Marrëveshja e Shërbimit",
            "footer.rights": "Të gjitha të drejtat e rezervuara.",
            "footer.top": "Lart"
        }
    };

    const PREVIEW_TABS = {
        boutique: `
            <div>
                <div class="preview-card-list">
                    <div class="preview-item">
                        <div><strong>Evita Chic · Old Bazaar</strong><small>28 curated pieces · EU 36–54 sizes</small></div>
                        <span class="preview-price">Live ↗</span>
                    </div>
                    <div class="preview-item">
                        <div><strong>Instant Mobile Gallery</strong><small>WebP compression &amp; swipe cards</small></div>
                        <span class="preview-price">0.4s</span>
                    </div>
                    <div class="preview-item">
                        <div><strong>Trilingual Copy Engine</strong><small>EN · MK · SQ ready</small></div>
                        <span class="preview-price">3x Reach</span>
                    </div>
                </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;color:var(--muted);">
                <span>Custom Boutique Stack</span>
                <span style="color:var(--accent);font-weight:600;">Mobile Optimized ✓</span>
            </div>
        `,
        menu: `
            <div>
                <div class="preview-card-list">
                    <div class="preview-item">
                        <div><strong>Specialty Espresso</strong><small>Single origin · 18g double shot</small></div>
                        <span class="preview-price">90 MKD</span>
                    </div>
                    <div class="preview-item">
                        <div><strong>Iced Matcha Tonic</strong><small>Ceremonial grade · Dairy-free</small></div>
                        <span class="preview-price">190 MKD</span>
                    </div>
                    <div class="preview-item">
                        <div><strong>QR Table Instant Update</strong><small>No PDF pinch-zoom · Live prices</small></div>
                        <span class="preview-price">QR Ready</span>
                    </div>
                </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;color:var(--muted);">
                <span>Scan → Browse → Order</span>
                <span style="color:var(--accent);font-weight:600;">Zero App Required ✓</span>
            </div>
        `,
        perf: `
            <div class="perf-rings">
                <div class="perf-ring"><strong>99</strong><span>Performance</span></div>
                <div class="perf-ring"><strong>100</strong><span>SEO</span></div>
                <div class="perf-ring"><strong>100</strong><span>Best Practices</span></div>
            </div>
            <div class="preview-card-list">
                <div class="preview-item">
                    <div><strong>Edge CDN &amp; SSL Active</strong><small>Automatic HTTPS + daily backups</small></div>
                    <span class="preview-price">99.9%</span>
                </div>
            </div>
        `
    };

    const CASE_STUDIES = {
        evita: {
            category: "RETAIL & BOUTIQUE",
            title: "Evita Chic Boutique",
            liveUrl: "https://rm-digital-studio.github.io/evita-skopje/",
            description: "Full React + TypeScript + Vite boutique gallery for Evita Chic at Sheshi Skenderbe, Old Bazaar, Skopje. Showcases 28 curated evening gowns, tailored suits, and winter coats from @boutiqueevitachic with EU 36–54 size filtering, Quick View modal, and localStorage wishlist.",
            deliverables: ["React 19 + TypeScript + Tailwind v4 Catalog", "Category & EU 36–54 Size Filtering", "Quick View Modal & Saved Wishlist", "Live GitHub Pages Hosting"],
            frameHtml: `
                <div style="text-align:center;background:#FCF9F7;color:#1B1C1B;padding:1.15rem;border-radius:10px;border:1px solid #CEC3D4;">
                    <span style="font-size:0.68rem;letter-spacing:0.12em;color:#450081;font-weight:700;">SHESHI SKENDERBE · SKOPJE BOUTIQUE</span>
                    <h4 style="margin:0.35rem 0 0.4rem;font-size:1.25rem;color:#1B1C1B;">Dressed for Every Milestone in Skopje</h4>
                    <p style="font-size:0.78rem;color:#4B4452;margin:0 0 0.9rem;">Evening dresses, tailored suits &amp; coats curated from @boutiqueevitachic</p>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:0.55rem;text-align:left;">
                        <div style="background:#F0EDEB;padding:0.7rem;border-radius:8px;border-top:2px solid #450081;">
                            <small style="color:#4B4452;">Dresses &amp; Gowns</small>
                            <div style="font-weight:700;margin:0.15rem 0;color:#1B1C1B;">Burgundy Satin Wrap</div>
                        </div>
                        <div style="background:#F0EDEB;padding:0.7rem;border-radius:8px;border-top:2px solid #450081;">
                            <small style="color:#4B4452;">Size Coverage</small>
                            <div style="font-weight:700;margin:0.15rem 0;color:#1B1C1B;">EU 36–54</div>
                        </div>
                        <div style="background:#F0EDEB;padding:0.7rem;border-radius:8px;border-top:2px solid #450081;">
                            <small style="color:#4B4452;">Boutique</small>
                            <div style="font-weight:700;margin:0.15rem 0;color:#1B1C1B;">Old Bazaar, Skopje</div>
                        </div>
                    </div>
                </div>
            `
        },
        cafe: {
            category: "HOSPITALITY & QR",
            title: "Specialty Café & Roastery Menu",
            description: "Zero-friction QR menu system engineered for fast table turnover and effortless browsing in Macedonian, Albanian, and English.",
            deliverables: ["Instant QR Table Access", "Category Tabs & Allergen Tags", "EN / MK / SQ Live Switcher", "Same-Day Price & Seasonal Updates"],
            frameHtml: `
                <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.8rem;">
                        <strong>COFFEE &amp; COLD BAR</strong>
                        <span style="font-size:0.75rem;color:#00e5ff;">EN | MK | SQ</span>
                    </div>
                    <div style="display:grid;gap:0.5rem;">
                        <div style="display:flex;justify-content:space-between;padding:0.55rem 0.7rem;background:rgba(255,255,255,0.05);border-radius:8px;">
                            <span>Double Espresso</span><strong style="color:#00e5ff;">90 MKD</strong>
                        </div>
                        <div style="display:flex;justify-content:space-between;padding:0.55rem 0.7rem;background:rgba(255,255,255,0.05);border-radius:8px;">
                            <span>Flat White (Oat Option)</span><strong style="color:#00e5ff;">150 MKD</strong>
                        </div>
                        <div style="display:flex;justify-content:space-between;padding:0.55rem 0.7rem;background:rgba(255,255,255,0.05);border-radius:8px;">
                            <span>Cold Brew Tonic</span><strong style="color:#00e5ff;">180 MKD</strong>
                        </div>
                    </div>
                </div>
            `
        },
        bistro: {
            category: "BISTRO & LOUNGE",
            title: "Bistro & Lounge Experience",
            description: "An editorial hospitality website uniting brunch & dinner menus, ambient gallery storytelling, Google Maps integration, and direct table reservations.",
            deliverables: ["Day / Evening Menu Toggle", "Interactive Photo Showcase", "Google Maps & Click-to-Reserve", "Local SEO Schema Setup"],
            frameHtml: `
                <div>
                    <span style="font-size:0.7rem;color:#00e5ff;letter-spacing:0.1em;">CENTAR · SKOPJE</span>
                    <h4 style="margin:0.25rem 0 0.85rem;">URBAN BISTRO &amp; LOUNGE</h4>
                    <div style="display:grid;gap:0.5rem;">
                        <div style="display:flex;justify-content:space-between;padding:0.55rem 0.7rem;background:rgba(255,255,255,0.05);border-radius:8px;">
                            <span>Truffle Tagliatelle</span><strong style="color:#00e5ff;">480 MKD</strong>
                        </div>
                        <div style="display:flex;justify-content:space-between;padding:0.55rem 0.7rem;background:rgba(255,255,255,0.05);border-radius:8px;">
                            <span>Signature Club Sandwich</span><strong style="color:#00e5ff;">340 MKD</strong>
                        </div>
                        <div style="margin-top:0.4rem;text-align:center;padding:0.5rem;border-radius:8px;background:#00e5ff;color:#04131c;font-weight:700;font-size:0.82rem;">
                            Reserve a Table via WhatsApp
                        </div>
                    </div>
                </div>
            `
        }
    };

    const state = {
        lang: localStorage.getItem("rm_lang") || "en",
        theme: localStorage.getItem("rm_theme") || "dark",
        currency: "EUR",
        estType: "menu",
        estBasePrice: 99,
        estBaseDays: 5,
        estLangs: 1,
        estLangAdd: 0,
        estLangDays: 0,
        rotIndex: 0
    };

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

    function showToast(msg) {
        const toast = $("#toast");
        if (!toast) return;
        toast.textContent = msg;
        toast.hidden = false;
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => {
            toast.hidden = true;
        }, 2800);
    }

    /* Theme Handling */
    function applyTheme(theme) {
        state.theme = theme;
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("rm_theme", theme);

        $$("[data-logo-dark]").forEach((img) => {
            img.src = theme === "light" ? img.dataset.logoLight : img.dataset.logoDark;
        });
    }

    /* Multilingual Engine */
    function applyLanguage(lang) {
        if (!TRANSLATIONS[lang]) lang = "en";
        state.lang = lang;
        document.documentElement.setAttribute("lang", lang);
        localStorage.setItem("rm_lang", lang);

        const dict = TRANSLATIONS[lang];
        $$("[data-i18n]").forEach((el) => {
            const key = el.dataset.i18n;
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });

        $$(".lang-btn").forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.lang === lang);
        });

        updateRotatingHero(true);
        updateEstimator();
    }

    function updateRotatingHero(immediate) {
        const target = $("#heroRotatingText");
        if (!target) return;
        const words = TRANSLATIONS[state.lang]["hero.rotating"];
        if (!words || !words.length) return;

        clearTimeout(updateRotatingHero._t);

        if (immediate) {
            target.style.opacity = "1";
            target.textContent = words[state.rotIndex % words.length];
            return;
        }

        target.style.opacity = "0";
        updateRotatingHero._t = setTimeout(() => {
            const currentWords = TRANSLATIONS[state.lang]["hero.rotating"];
            state.rotIndex = (state.rotIndex + 1) % currentWords.length;
            target.textContent = currentWords[state.rotIndex];
            target.style.opacity = "1";
        }, 220);
    }

    /* Preview Shell */
    function renderShowcase(tabKey) {
        const body = $("#showcaseBody");
        if (!body) return;
        body.innerHTML = PREVIEW_TABS[tabKey] || PREVIEW_TABS.boutique;
    }

    /* Estimator */
    function formatMoney(eur) {
        if (state.currency === "MKD") {
            const mkd = Math.round((eur * MKD_RATE) / 50) * 50;
            return `${mkd.toLocaleString("en-US")} MKD`;
        }
        return `€${eur}`;
    }

    function updateEstimator() {
        let totalEur = state.estBasePrice + state.estLangAdd;
        let totalDays = state.estBaseDays + state.estLangDays;
        let monthlyEur = 0;

        const breakdown = [];
        const activeTypeBtn = $(`#estTypeGroup .option-card.active strong`);
        if (activeTypeBtn) breakdown.push(activeTypeBtn.textContent);

        const activeLangBtn = $(`#estLangGroup .seg-btn.active`);
        if (activeLangBtn) breakdown.push(activeLangBtn.textContent);

        $$(".est-addon").forEach((cb) => {
            if (!cb.checked) return;
            if (cb.dataset.add) totalEur += Number(cb.dataset.add);
            if (cb.dataset.days) totalDays += Number(cb.dataset.days);
            if (cb.dataset.monthly) monthlyEur += Number(cb.dataset.monthly);
            const titleEl = cb.parentElement.querySelector("strong");
            if (titleEl) breakdown.push(titleEl.textContent);
        });

        $$(".seg-price[data-eur]").forEach((el) => {
            el.textContent = `(+${formatMoney(Number(el.dataset.eur))})`;
        });
        $$(".addon-price[data-eur]").forEach((el) => {
            el.textContent = `+${formatMoney(Number(el.dataset.eur))}`;
        });
        $$(".addon-price[data-monthly-eur]").forEach((el) => {
            const moUnit = state.lang === "mk" ? "мес" : state.lang === "sq" ? "muaj" : "mo";
            el.textContent = `${formatMoney(Number(el.dataset.monthlyEur))}/${moUnit}`;
        });

        $("#estTotal").textContent = formatMoney(totalEur);
        const moLabel = state.lang === "mk"
            ? `/ месец одржување`
            : state.lang === "sq"
                ? `/ muaj mirëmbajtje`
                : `/ month management`;
        $("#estMonthly").textContent = monthlyEur > 0
            ? `+ ${formatMoney(monthlyEur)} ${moLabel}`
            : state.lang === "mk"
                ? "Без месечен пакет (само изработка)"
                : state.lang === "sq"
                    ? "Pa paketë mujore (vetëm ndërtimi)"
                    : "One-time build only (no monthly plan)";

        const dayWord = state.lang === "mk" ? "работни дена" : state.lang === "sq" ? "ditë pune" : "business days";
        $("#estTimeline").textContent = `~${totalDays}–${totalDays + 3} ${dayWord}`;

        const listEl = $("#estBreakdown");
        listEl.innerHTML = breakdown.map((item) => `<li>${item}</li>`).join("");

        state.latestEstimateText = `${breakdown.join(" + ")} | Est: ${formatMoney(totalEur)}${monthlyEur ? ` + ${formatMoney(monthlyEur)}/mo` : ""}`;
    }

    /* Case Study Modal */
    function openCaseModal(caseKey) {
        const data = CASE_STUDIES[caseKey];
        if (!data) return;

        $("#modalCategory").textContent = data.category;
        $("#modalTitle").textContent = data.title;
        $("#modalPreviewStage").innerHTML = `<div class="stage-frame" id="stageFrame">${data.frameHtml}</div>`;
        $("#modalDetails").innerHTML = `
            <h4>Overview</h4>
            <p>${data.description}</p>
            <h4 style="margin-top:1.25rem;">Included Deliverables</h4>
            <ul class="mini-list">
                ${data.deliverables.map((d) => `<li>${d}</li>`).join("")}
            </ul>
            <div style="margin-top:1.5rem;display:flex;gap:0.75rem;flex-wrap:wrap;">
                ${data.liveUrl ? `<a href="${data.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Open Live Site ↗</a>` : ""}
                <a href="#contact" class="btn ${data.liveUrl ? "btn-ghost" : "btn-primary"} btn-sm" id="modalQuoteBtn">Request Similar Build →</a>
            </div>
        `;

        $$(".vp-btn").forEach((b) => b.classList.toggle("active", b.dataset.vp === "desktop"));
        $("#caseModal").hidden = false;
        document.body.style.overflow = "hidden";

        $("#modalQuoteBtn").addEventListener("click", () => {
            $("#projectScope").value = data.title;
            closeCaseModal();
        });
    }

    function closeCaseModal() {
        $("#caseModal").hidden = true;
        document.body.style.overflow = "";
    }

    /* Init */
    document.addEventListener("DOMContentLoaded", () => {
        $("#currentYear").textContent = String(new Date().getFullYear());

        applyTheme(state.theme);
        renderShowcase("boutique");
        applyLanguage(state.lang);

        setInterval(() => updateRotatingHero(false), 3200);

        /* Theme Toggle */
        $("#themeToggle").addEventListener("click", () => {
            applyTheme(state.theme === "dark" ? "light" : "dark");
        });

        /* Language Switcher */
        $$(".lang-btn").forEach((btn) => {
            btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
        });

        /* Mobile Drawer */
        const mobileBtn = $("#mobileMenuBtn");
        const drawer = $("#mobileDrawer");
        mobileBtn.addEventListener("click", () => {
            const expanded = mobileBtn.getAttribute("aria-expanded") === "true";
            mobileBtn.setAttribute("aria-expanded", String(!expanded));
            drawer.hidden = expanded;
        });
        $$("#mobileDrawer a").forEach((link) => {
            link.addEventListener("click", () => {
                drawer.hidden = true;
                mobileBtn.setAttribute("aria-expanded", "false");
            });
        });

        /* Hero Tabs */
        $$(".showcase-tab").forEach((tab) => {
            tab.addEventListener("click", () => {
                $$(".showcase-tab").forEach((t) => {
                    t.classList.remove("active");
                    t.setAttribute("aria-selected", "false");
                });
                tab.classList.add("active");
                tab.setAttribute("aria-selected", "true");
                renderShowcase(tab.dataset.preview);
            });
        });

        /* Work Filter */
        $$(".filter-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const filter = btn.dataset.filter;
                $$(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
                $$(".project-card").forEach((card) => {
                    const show = filter === "all" || card.dataset.category === filter;
                    card.classList.toggle("hidden-card", !show);
                });
            });
        });

        /* Case Study Modal */
        $$(".open-case-btn").forEach((btn) => {
            btn.addEventListener("click", () => openCaseModal(btn.dataset.case));
        });
        $("#closeModalBtn").addEventListener("click", closeCaseModal);
        $("#caseModal").addEventListener("click", (e) => {
            if (e.target === $("#caseModal")) closeCaseModal();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                if (!$("#caseModal").hidden) closeCaseModal();
                if (!$("#agreementModal").hidden) closeAgreementModal();
            }
        });

        /* Service Agreement Modal */
        function openAgreementModal() {
            $("#agreementModal").hidden = false;
            document.body.style.overflow = "hidden";
        }
        function closeAgreementModal() {
            $("#agreementModal").hidden = true;
            document.body.style.overflow = "";
        }
        $$(".open-agreement-btn").forEach((btn) => {
            btn.addEventListener("click", openAgreementModal);
        });
        $("#closeAgreementBtn").addEventListener("click", closeAgreementModal);
        $("#agreementModal").addEventListener("click", (e) => {
            if (e.target === $("#agreementModal")) closeAgreementModal();
        });
        $$(".vp-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                $$(".vp-btn").forEach((b) => b.classList.toggle("active", b === btn));
                const frame = $("#stageFrame");
                if (frame) frame.classList.toggle("mobile-mode", btn.dataset.vp === "mobile");
            });
        });

        /* Estimator Events */
        $$("#estTypeGroup .option-card").forEach((card) => {
            card.addEventListener("click", () => {
                $$("#estTypeGroup .option-card").forEach((c) => c.classList.remove("active"));
                card.classList.add("active");
                state.estType = card.dataset.type;
                state.estBasePrice = Number(card.dataset.price);
                state.estBaseDays = Number(card.dataset.days);
                updateEstimator();
            });
        });

        $$("#estLangGroup .seg-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                $$("#estLangGroup .seg-btn").forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                state.estLangs = Number(btn.dataset.langs);
                state.estLangAdd = Number(btn.dataset.add);
                state.estLangDays = Number(btn.dataset.days);
                updateEstimator();
            });
        });

        $$(".est-addon").forEach((cb) => cb.addEventListener("change", updateEstimator));

        $$(".curr-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                $$(".curr-btn").forEach((b) => b.classList.toggle("active", b === btn));
                state.currency = btn.dataset.curr;
                updateEstimator();
            });
        });

        $("#applyEstimateBtn").addEventListener("click", () => {
            $("#projectScope").value = state.latestEstimateText || "Custom Setup";
            const msgField = $("#clientMessage");
            if (!msgField.value.trim()) {
                msgField.value = `Interested in a free demo for: ${state.latestEstimateText}`;
            }
            $("#contact").scrollIntoView({ behavior: "smooth" });
            showToast("Configuration added to inquiry form ✓");
        });

        /* FAQ Accordion */
        $$(".faq-item").forEach((item, idx) => {
            const trigger = $(".faq-trigger", item);
            if (idx > 0) {
                item.classList.add("collapsed");
                trigger.setAttribute("aria-expanded", "false");
            }
            trigger.addEventListener("click", () => {
                const isOpen = trigger.getAttribute("aria-expanded") === "true";
                trigger.setAttribute("aria-expanded", String(!isOpen));
                item.classList.toggle("collapsed", isOpen);
            });
        });

        /* Copy Email & Form */
        $("#copyEmailBtn").addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText("renismulladauti@gmail.com");
                showToast("Email copied to clipboard ✓");
            } catch {
                showToast("Email: renismulladauti@gmail.com");
            }
        });

        function buildInquiryText() {
            const name = $("#clientName").value.trim();
            const business = $("#businessName").value.trim() || "N/A";
            const contact = $("#clientEmail").value.trim();
            const scope = $("#projectScope").value.trim();
            const msg = $("#clientMessage").value.trim();
            return `Name: ${name}\nBusiness: ${business}\nContact: ${contact}\nScope: ${scope}\n\nDetails:\n${msg}`;
        }

        $("#copyBriefBtn").addEventListener("click", async () => {
            const text = buildInquiryText();
            try {
                await navigator.clipboard.writeText(text);
                showToast("Inquiry summary copied ✓");
            } catch {
                showToast("Could not access clipboard");
            }
        });

        $("#contactForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const feedback = $("#formFeedback");
            const name = $("#clientName").value.trim();
            const contact = $("#clientEmail").value.trim();
            const msg = $("#clientMessage").value.trim();

            if (!name || !contact || !msg) {
                feedback.className = "form-feedback error";
                feedback.textContent = "Please fill in your name, contact info, and project details.";
                feedback.hidden = false;
                return;
            }

            const subject = encodeURIComponent(`Free Demo Request — ${$("#businessName").value.trim() || name}`);
            const body = encodeURIComponent(buildInquiryText());
            const mailtoUrl = `mailto:renismulladauti@gmail.com?subject=${subject}&body=${body}`;

            feedback.className = "form-feedback";
            feedback.innerHTML = `Inquiry ready! <a href="${mailtoUrl}" style="color:var(--accent);font-weight:700;text-decoration:underline;">Click here if your email app didn't open automatically</a>.`;
            feedback.hidden = false;

            window.location.href = mailtoUrl;
        });

        /* Scroll Progress & Reveal Observer */
        const progressEl = $("#scrollProgress");
        const navbar = $("#navbar");

        window.addEventListener("scroll", () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
            progressEl.style.width = `${pct}%`;
            navbar.classList.toggle("scrolled", scrollTop > 16);
        }, { passive: true });

        $("#backToTop").addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.02, rootMargin: "0px 0px -20px 0px" });

            $$(".reveal").forEach((el) => observer.observe(el));

            const revealVisible = () => {
                $$(".reveal:not(.visible)").forEach((el) => {
                    const rect = el.getBoundingClientRect();
                    if (rect.top < window.innerHeight - 10) {
                        el.classList.add("visible");
                        observer.unobserve(el);
                    }
                });
            };
            window.addEventListener("scroll", revealVisible, { passive: true });
            window.addEventListener("hashchange", () => setTimeout(revealVisible, 50));
        } else {
            $$(".reveal").forEach((el) => el.classList.add("visible"));
        }
    });
})();
