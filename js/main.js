/* ============ НАСТРОЙКИ ============ */
// Галереи. Картинки подхватываются САМИ: кладите в папку файлы 01, 02 … 09, 10 … 100 и т.д. (.jpg / .jpeg / .png / .webp),
// никакие списки править не нужно. Если в папке пусто — показываются заглушки (placeholders штук).
//  carousel — длинные письма на тёмной подложке (карточка → раскрытие по ширине --open-email)
//  series   — серии для соцсетей: превью = первая картинка + намёк на следующую, внутри листание (любое число картинок)
//  grid     — иллюстрации блога: 3 ряда вниз, 4 столбца в ширину, дальше стрелками (раскрытие 900 × 454 / 900 × 542)
// Нужен свой порядок или имена — добавьте в галерею files: ['cover.png', '02', ...] (тогда автопоиск отключается).
const GALLERIES = {
  'mail-onlyoffice': { type: 'carousel', dir: 'assets/images/onlyoffice',               card: [340, 582], placeholders: 5 },
  'mail-avs4you':    { type: 'carousel', dir: 'assets/images/avs4you',                  card: [340, 582], placeholders: 5 },
  'illu-onlyoffice': { type: 'grid',     dir: 'assets/images/illustrations-onlyoffice', size: [900, 454], placeholders: 12 },
  'illu-smm':        { type: 'series',   // серии-карусели для соцсетей: в серии может быть любое число картинок
                       series: [ { dir: 'assets/images/smm/series-1' }, { dir: 'assets/images/smm/series-2' },
                                 { dir: 'assets/images/smm/series-3' }, { dir: 'assets/images/smm/series-4' },
                                 { dir: 'assets/images/smm/series-cn', auto: true } ] },   // auto: прямоугольная, ширина по картинке
  'pres':            { type: 'series',   // презентации и шаблоны: серии-папки series-1, series-2 … (картинки и/или видео)
                       folders: 'assets/images/presentations/series-', phRatio: 1.78, placeholders: 3 },
  'illu-guides':     { type: 'series',   // гайды AVS4YOU: каждая серия — своя папка series-1, series-2 … (новые папки подхватываются сами)
                       folders: 'assets/images/guides/series-', phRatio: 1.6, placeholders: 3, video: false },
  'illu-avs4you':    { type: 'grid',     dir: 'assets/images/illustrations-avs4you',    size: [900, 542], placeholders: 12 }
};

/* ============ ПЕРЕВОД RU / EN ============ */
const I18N = {
  ru: {
    logo: 'ПОРТФОЛИО',
    nav_about: 'О себе', nav_works: 'Работы', nav_exp: 'Опыт', nav_edu: 'Образование',
    hero_name: 'Вера Ладанова',
    hero_role: 'Продуктовый и маркетинговый дизайнер',
    hero_cta: 'Приступить к просмотру',
    about_title: 'О себе',
    about_text: 'Привет! Я продуктовый и маркетинговый дизайнер с опытом более 3х лет. Специализируюсь на создании промо-лендингов, маркетинговых коммуникаций и интерфейсной графики. Уверенно работаю в рамках существующих дизайн-систем и гайдлайнов, быстро адаптирую макеты под разные рынки. Активно интегрирую нейросети и современные инструменты для ускорения процессов, умею слышать фидбэк и строго соблюдать дедлайны.',
    works_title: 'Работы',
    chip_landing: 'Лейдинги и e-mail рассылки',
    chip_advent: 'Интерактивные адвент календари',
    chip_pres: 'Презентации и шаблоны',
    chip_illu: 'Иллюстрации',
    chip_print: 'Печатная продукция',
    oo_title: 'Email-рассылки для бренда ONLYOFFICE',
    oo_about: '<b>О проекте ONLYOFFICE</b> — международный разработчик защищенных офисных и облачных решений для совместной работы с документами. Для регулярных рассылок бренда была проведена работа по созданию визуального контента, поддерживающего единую стилистику с блогом и продуктовыми коммуникациями.',
    oo_done: 'Что было сделано:',
    oo_li1: 'Фирменные иллюстрации для email-маркетинга: Разработаны уникальные заглавные иллюстрации и визуальные элементы для ежемесячных дайджестов (например, Monthly Roundup) и специализированных писем (интеграции для Moodle, анонсы обновлений).',
    oo_li2: 'Визуальное единство: Кастомная графика с персонажами и фирменными элементами гармонично вписана в UI писем, что обеспечивает сильную визуальную преемственность с сайтом и блогом компании, делая бренд мгновенно узнаваемым в инбоксе подписчиков.',
    skills_title: 'Hard Skills',
    exp_title: 'Опыт работы',
    exp_collapse: 'Свернуть подробности',
    exp_expand: 'Развернуть подробности',
    exp1_title: 'UI/UX-дизайнер / Дизайнер шаблонов',
    exp1_company: 'АО «РК-Технологии»',
    exp1_li1: 'Email-маркетинг (ONLYOFFICE, AVS4YOU): разработала с нуля визуальный стиль и графические концепции регулярных промо-рассылок и рекламных кампаний в Figma, выделив бренд среди конкурентов.',
    exp1_li2: 'Маркетинговый и продуктовый UX/UI: спроектировала логику и дизайн интерактивных адвент-календарей (самостоятельные промо-лендинги). Создавала анимацию интерфейсов и адаптировала макеты под европейский и китайский рынки.',
    exp1_li3: 'Создание демонстрационных шаблонов: разработала линейку PDF-форм и образцов документов (DOCX, XLSX, PPTX) внутри редакторов ONLYOFFICE для наглядной демонстрации возможностей продукта.',
    exp1_li4: 'Брендинг и генеративная графика: вела визуальный стиль корпоративного блога. Интегрировала нейросети (Magnific AI, Freepik, Leonardo.ai, ChatGPT) для ускорения генерации графики и UI-скриншотов.',
    exp1_li5: 'Digital, Event & Pre-press: оформляла сайты, лендинги и Help Center; создавала рекламные GIF-баннеры; готовила к печати (pre-press) стенды для международных выставок.',
    exp2_title: 'Графический дизайнер',
    exp2_company: 'ООО «Коми республиканская типография»',
    exp2_text: 'На данной позиции успешно занималась версткой, оформлением и созданием иллюстраций для книжных изданий различной сложности. Также в мои обязанности входила разработка дизайна и верстка разнообразной полиграфической продукции, включая рекламные буклеты и представительские календари. Вела проекты по созданию эксклюзивной корпоративной полиграфии для таких крупных компаний, как «Газпром», «Транснефть» и «Монди». Весь цикл работ, от идеи до финальной подготовки макетов к печати, выполнялся качественно и строго в установленные сроки.',
    edu_title: 'Образование',
    edu_deg: 'Факультет Искусств, Дизайн архитектурной среды',
    edu_uni: 'ФГБОУ ВПО «Сыктывкарский государственный университет»',
    foot_name: 'Вера Ладанова • UX/UI Designer',
    foot_rights: 'Все права защищены © 2026',
    foot_email: 'Почта',
    foot_copied: 'Почта скопирована',
    read_more: 'Читать полностью',
    read_less: 'Свернуть',
    av_title: 'Глобальные email-кампании для бренда AVS4YOU',
    av_about: '<b>О проекте AVS4YOU</b> — популярный разработчик мультимедийного софта для работы с видео, аудио и графикой. Для бренда была создана с нуля визуальная концепция и UI-структура глобальных email-кампаний, направленная на рост вовлеченности и узнаваемости бренда.',
    av_li1: 'Дизайн и верстка адаптивных рассылок: Разработаны макеты писем для ключевых мировых инфоповодов (Черная пятница, Киберпонедельник, Рождество, Хэллоуин, Пасха, День св. Валентина). Продумана удобная UI-структура с акцентом на конверсию (CTA-элементы, купоны, ссылки).',
    av_li2: 'Глобальная локализация: Каждое письмо создавалось на английском языке и адаптировалось еще на 5 языков (немецкий, французский, испанский, итальянский, японский) с учетом культурных особенностей и требований верстки.',
    av_li3: 'Фирменные иллюстрации: Создана база уникальных заглавных иллюстраций и персонажей в единой стилистике бренда и блога, обеспечивающая мгновенную узнаваемость писем в инбоксе.',
    adv_oo_title: 'Интерактивные адвент-календари для ONLYOFFICE',
    adv_av_title: 'Интерактивный адвент-календарь для AVS4YOU',
    adv_eu: 'Европейский рынок',
    adv_cn: 'Китайский рынок',
    adv_av_card: 'Адвент-календарь AVS4YOU',
    ill_oo_title: 'Иллюстрации для корпоративного блога ONLYOFFICE',
    ill_oo_text: 'Разработка серии уникальных векторных иллюстраций для тематических статей в официальном блоге <a class="text-link" href="https://www.onlyoffice.com/blog" target="_blank" rel="noopener">ONLYOFFICE</a>. Задача заключалась в визуализации сложных технических тем, обзоров обновлений и ИТ-инструкций в дружелюбном и понятном для пользователей стиле. Все работы выполнены в рамках единой корпоративной стилистики и уникального визуального языка бренда.',
    smm_eyebrow: 'Для социальных сетей ONLYOFFICE (Глобальный рынок: Европа и Китай)',
    smm_title: 'Комплексный SMM-дизайн для международных соцсетей ONLYOFFICE',
    smm_text: 'Создание адаптивного визуального контента для международных социальных сетей ONLYOFFICE. Иллюстрации и постеры были адаптированы под две ключевые аудитории: европейское и азиатское направления (Китай).',
    chip_smm: 'Иллюстрации для соцсетей',
    foot_credit: 'Дизайн и концепция: Вера Ладанова. Код: Claude (Anthropic)',
    ill_av_title: 'Графический контент для блога AVS4YOU',
    ill_av_text: 'Создание ярких и вовлекающих иллюстраций для блога <a class="text-link" href="https://www.avs4you.com/blog/" target="_blank" rel="noopener">AVS4YOU</a> (мультимедийное ПО для редактирования видео и аудио). Иллюстрации разрабатывались под статьи-инструкции (how-to), подборки креативных инструментов и обзоры функций. Визуальный стиль направлен на контент-мейкеров, блогеров и полупрофессиональных создателей цифрового контента.',
    soon: 'Скоро здесь появятся работы',
    adv_eu_title: 'ONLYOFFICE Advent Calendar (Европа)',
    adv_eu_text: 'Интерактивный новогодний календарь для вовлечения пользователей, знакомства с продуктом через игру и создания праздничной атмосферы.',
    adv_eu_li1: 'UI/UX и Прототипирование: Полная сборка интерфейса, сетки и кастомных элементов в Figma.',
    adv_eu_li2: 'Интерактивная механика: Игровая концепция «оживающего» пазла. При клике на активный день открывается модальное окно с вопросом, подарком или скидкой.',
    adv_eu_li3: 'Финальный UI-эффект: После прохождения интерактива ячейка превращается в часть праздничной открытки, которую пользователь полностью собирает к финалу.',
    adv_eu_li4: 'Анимация: Интерактивные переходы и анимация элементов настроены внутри Figma с помощью инструментов прототипирования.',
    adv_cn_title: 'ONLYOFFICE Лунный календарь (Китай)',
    adv_cn_text: 'UI/UX дизайн-кейс праздничного пазл-календаря, полностью адаптированного под культурные особенности и визуальный стиль рынка Азии, чтобы заинтересовать пользователей и в форме игры рассказать им о возможностях сервиса.',
    adv_cn_li1: 'Локализация и Визуальное направление: Глубокая адаптация графики, цветовой палитры и стилистики бренда под традиционные азиатские праздники.',
    adv_cn_li2: 'Логика интерфейса: Пошаговая активация ячеек с помощью плавных анимаций и всплывающих поп-ап окон с игровыми вопросами о продуктах ONLYOFFICE.',
    adv_cn_li3: 'Игровой формат: Сборка большой новогодней иллюстрации по мере открытия ячеек с бонусами, скидками и подарками.',
    adv_av_title: 'Интерактивный адвент-календарь для AVS4YOU',
    adv_av_text: 'Праздничный интерактивный проект «24 дня магии» (24 Days of Magic) для удержания аудитории, повышения продаж в новогодний период и знакомства пользователей с возможностями программ через подарки.',
    adv_av_li1: 'UI/UX и концепция: Разработка структуры классической сетки календаря на 24 дня с ярким, привлекательным новогодним дизайном.',
    adv_av_li2: 'Маркетинговая механика: Интеграция ежедневных активностей — каждый день открывается новая ячейка, за которой скрываются эксклюзивные скидки (до 100%), подарки и праздничные сюрпризы от бренда.',
    adv_av_li3: 'Логика интерфейса: Проектирование понятных состояний для ячеек (закрытые дни, доступные для открытия и уже пройденные этапы) для удобного ежедневного взаимодействия.',
    adv_av_li4: 'Прототипирование: Полная сборка макета, визуальных элементов и логики переходов в Figma.',
    chip_guides: 'Пошаговые гайды для AVS4YOU',
    guides_title: 'Пошаговые гайды для AVS4YOU',
    guides_text: 'Создание визуальных инструкций и карточек-каруселей для быстрого освоения инструментов видео- и аудиомонтажа. Серии скриншотов адаптированы для пошагового обучения пользователей базовым и продвинутым функциям редакторов.',
    pr1_title: 'Книга «Приключения Юся и Руси», «Русхим Экосинтез», 2023',
    pr1_text: '<b>О проекте:</b> Полный цикл визуального оформления книги, выпущенной в 2023 году ограниченным тиражом 600 штук. Работа включала всё от разработки персонажей и создания сюжетных иллюстраций до компьютерной верстки и подготовки макета к печати. Авторами сказок выступили дети и их родители. Лимитированное издание создано специально для внутреннего некоммерческого распространения между ООО «РХ ГАЗ» (<a class="text-link" href="https://ruschem.group/" target="_blank" rel="noopener">Русхим</a>) и ФГБУ «<a class="text-link" href="https://nenzap.ru/" target="_blank" rel="noopener">Государственный заповедник «Ненецкий»</a>» в рамках их совместной эколого-просветительской программы.',
    pr2_title: 'Календарь-домик для «Русхим Экосинтез», 2024',
    pr2_text: '<b>О проекте:</b> Разработка корпоративного перекидного календаря-домика на 2024 год, выпущенного ограниченным тиражом в качестве брендированной сувенирной продукции для компании «<a class="text-link" href="https://ruschem.group/" target="_blank" rel="noopener">Русхим Экосинтез</a>».',
    pr2_text2: 'Проект выполнен в продолжение экологической тематики и является ключевой частью единой сувенирной линейки. Работа включала полный цикл графического дизайна, верстки и иллюстрирования: создание авторских иллюстраций с персонажами (гусями Юсем и Русей), разработку календарной сетки для каждого месяца, оформление обложки, интеграцию фирменного стиля бренда и комплексную подготовку макета к печати (Prepress).',
    pr3_title: 'Календарь «Транснефть – Диаскан», 2021',
    pr3_text: '<b>О проекте:</b> Календарь разработан в честь 30-летнего юбилея компании АО «Транснефть – Диаскан» под объединяющим слоганом «Потому что мы видим больше». Основная идея проекта — синергия передовых технологий внутритрубной диагностики и бережного отношения к уникальной природе регионов России, в которых предприятие осуществляет свою деятельность.',
    pr4_title: 'Настольный календарь «Транснефть – Верхняя Волга», 2022',
    pr4_text: '<b>О проекте:</b> Календарь разработан под ключевым слоганом «Сохраняем для будущего!» и полностью посвящен экологической ответственности предприятия. Главная идея проекта — наглядная демонстрация реального вклада компании в защиту окружающей среды и сохранение биоразнообразия в регионах прохождения ее магистральных нефтепроводов.',
    pr5_title: 'Книга «Тайны нефти», «Транснефть – Север», 2019',
    pr5_text: '<b>О проекте:</b> Издание разработано по заказу АО «Транснефть – Север» и приурочено к 25-летию ПАО «Транснефть». Главная цель — в формате edutainment (обучение через игру) рассказать юным читателям о сложнейших технологических процессах нефтяной промышленности. Книга выполняет важную просветительскую и профориентационную миссию, помогая старшеклассникам определиться с будущей профессией. Издание вышло в свет в 2019 году в «Коми республиканской типографии» (г. Сыктывкар) и стало ярким примером качественной корпоративной детской литературы, которая вовлекает, обучает и вдохновляет.',
    pr5_sub: 'Сюжетное наполнение и герои',
    pr5_text2: 'Научно-популярный материал подан в увлекательном приключенческом жанре. Вместе с главными героями — мальчиком Потапом и его верным котом Баррелем — читатель совершает путешествие вглубь Земли. В игровой форме они изучают происхождение, добычу, переработку и транспортировку «черного золота». Освоить профессиональный сленг ребятам помогают персонажи-проводники: инженер Иван Нефтепроводов (автор специального словаря) и мудрый дед Нефтевед.',
    pres_title: 'Шаблоны и интерактивные презентации для экосистемы ONLYOFFICE',
    pres_text: 'Разработка демонстрационных и маркетинговых материалов для международного IT-продукта ONLYOFFICE. Эти шаблоны помогают новым пользователям быстрее освоить интерфейс, наглядно показывают возможности редактора и вдохновляют на создание собственного контента.',
    pres_li1: 'Линейка разноплановых шаблонов: Создание готовых презентаций в разных визуальных стилях — от строгих академических и корпоративных отчетов с нативными графиками до геймифицированных проектов.',
    pres_li2: 'Интерактивные гайды и онбординг: Проектирование пошаговых руководств с удобной навигацией для быстрого знакомства с инструментами верстки, графики и редактирования.',
    pres_li3: 'Вовлечение в продукт: Разработка интерактивных механик (кнопки, переходы, адвент-календарь), мотивирующих пользователя лично протестировать функции редактора прямо в режиме просмотра.',
    pres_note: 'В портфолио представлена часть разработанных проектов, демонстрирующая гибкость визуального стиля и продуманную логику взаимодействия с документом.',
    aria_like: 'Нравится',
    aria_expand: 'Раскрыть', aria_close: 'Закрыть', aria_prev: 'Назад', aria_next: 'Вперёд', aria_pause: 'Пауза', aria_play: 'Воспроизвести'
  },
  en: {
    logo: 'PORTFOLIO',
    nav_about: 'About me', nav_works: 'Works', nav_exp: 'Experience', nav_edu: 'Education',
    hero_name: 'Vera Ladanova',
    hero_role: 'Product & Marketing Designer',
    hero_cta: 'Start viewing',
    about_title: 'About me',
    about_text: "Hi! I'm a product and marketing designer with more than 3 years of experience. I specialize in promo landing pages, marketing communications, and interface graphics. I work confidently within existing design systems and guidelines and quickly adapt layouts for different markets. I actively integrate AI tools and modern software to speed up workflows, I take feedback well, and I strictly meet deadlines.",
    works_title: 'Works',
    chip_landing: 'Landing pages & email newsletters',
    chip_advent: 'Interactive advent calendars',
    chip_pres: 'Presentations & templates',
    chip_illu: 'Illustrations',
    chip_print: 'Print design',
    oo_title: 'Email newsletters for the ONLYOFFICE brand',
    oo_about: '<b>About the ONLYOFFICE project:</b> ONLYOFFICE is an international developer of secure office and cloud solutions for document collaboration. For the brand\'s regular newsletters, I created visual content that keeps a consistent style with the blog and product communications.',
    oo_done: 'What was done:',
    oo_li1: 'Branded illustrations for email marketing: I created unique header illustrations and visual elements for monthly digests (for example, Monthly Roundup) and dedicated emails (Moodle integrations, update announcements).',
    oo_li2: "Visual consistency: Custom graphics with characters and brand elements fit naturally into the email UI, creating strong visual continuity with the company's website and blog and making the brand instantly recognizable in subscribers' inboxes.",
    skills_title: "Hard Skills",
    exp_title: "Work experience",
    exp_collapse: "Collapse details",
    exp_expand: "Expand details",
    exp1_title: "UI/UX Designer / Template Designer",
    exp1_company: "RK-Technologies JSC",
    exp1_li1: "Email marketing (ONLYOFFICE, AVS4YOU): developed from scratch the visual style and graphic concepts for regular promo newsletters and advertising campaigns in Figma, making the brand stand out from its competitors.",
    exp1_li2: "Marketing and product UX/UI: designed the logic and interface of interactive advent calendars (standalone promo landing pages). Created interface animations and adapted layouts for the European and Chinese markets.",
    exp1_li3: "Demo templates: created a line of PDF forms and sample documents (DOCX, XLSX, PPTX) inside the ONLYOFFICE editors to clearly demonstrate the product's capabilities.",
    exp1_li4: "Branding and generative graphics: maintained the visual style of the corporate blog. Integrated AI tools (Magnific AI, Freepik, Leonardo.ai, ChatGPT) to speed up the generation of graphics and UI screenshots.",
    exp1_li5: "Digital, Event & Pre-press: designed websites, landing pages, and the Help Center; created advertising GIF banners; prepared booths for international exhibitions for print (pre-press).",
    exp2_title: "Graphic Designer",
    exp2_company: "Komi Republican Printing House LLC",
    exp2_text: "In this role, I successfully handled layout, design, and illustration for book publications of various complexity. My duties also included designing and laying out a wide range of print products, including advertising brochures and corporate calendars. I led projects creating exclusive corporate print materials for major companies such as Gazprom, Transneft, and Mondi. The entire workflow, from the initial idea to print-ready layouts, was carried out to a high standard and strictly on schedule.",
    edu_title: "Education",
    edu_deg: "Faculty of Arts, Architectural Environment Design",
    edu_uni: "Syktyvkar State University",
    foot_name: "Vera Ladanova • UX/UI Designer",
    foot_rights: "All rights reserved © 2026",
    foot_email: "Email",
    foot_copied: "Email copied",
    read_more: "Read in full",
    read_less: "Collapse",
    av_title: "Global email campaigns for the AVS4YOU brand",
    av_about: "<b>About the AVS4YOU project:</b> AVS4YOU is a popular developer of multimedia software for working with video, audio, and graphics. For the brand, I created from scratch the visual concept and UI structure of global email campaigns, aimed at increasing engagement and brand recognition.",
    av_li1: "Design and layout of responsive newsletters: Created email layouts for key global occasions (Black Friday, Cyber Monday, Christmas, Halloween, Easter, Valentine's Day). Designed a convenient UI structure focused on conversion (CTA elements, coupons, links).",
    av_li2: "Global localization: Each email was created in English and adapted into 5 more languages (German, French, Spanish, Italian, Japanese), taking cultural nuances and layout requirements into account.",
    av_li3: "Branded illustrations: Created a library of unique header illustrations and characters in a consistent style with the brand and blog, making the emails instantly recognizable in the inbox.",
    adv_oo_title: "Interactive advent calendars for ONLYOFFICE",
    adv_av_title: "Interactive advent calendar for AVS4YOU",
    adv_eu: "European market",
    adv_cn: "Chinese market",
    adv_av_card: "AVS4YOU advent calendar",
    ill_oo_title: "Illustrations for the ONLYOFFICE corporate blog",
    ill_oo_text: "Development of a series of unique vector illustrations for thematic articles in the official <a class='text-link' href='https://www.onlyoffice.com/blog' target='_blank' rel='noopener'>ONLYOFFICE</a> blog. The task was to visualize complex technical topics, update overviews, and IT guides in a friendly style that is easy for users to understand. All works were created within a unified corporate style and the brand's unique visual language.",
    smm_eyebrow: "For ONLYOFFICE social media (Global market: Europe & China)",
    smm_title: "Comprehensive SMM design for ONLYOFFICE's international social networks",
    smm_text: "Creation of adaptive visual content for ONLYOFFICE's international social networks. The illustrations and posters were adapted for two key audiences: the European and Asian (China) markets.",
    chip_smm: "Social Media Illustrations",
    foot_credit: "Designed by Vera Ladanova, built with Claude by Anthropic",
    ill_av_title: "Graphic content for the AVS4YOU blog",
    ill_av_text: "Creation of bright, engaging illustrations for the <a class='text-link' href='https://www.avs4you.com/blog/' target='_blank' rel='noopener'>AVS4YOU</a> blog (multimedia software for video and audio editing). The illustrations were developed for how-to articles, roundups of creative tools, and feature overviews. The visual style is aimed at content creators, bloggers, and semi-professional digital content makers.",
    soon: "New work is coming soon",
    adv_eu_title: "ONLYOFFICE Advent Calendar (Europe)",
    adv_eu_text: "An interactive New Year calendar designed to engage users, introduce the product through play, and create a festive atmosphere.",
    adv_eu_li1: "UI/UX and prototyping: full assembly of the interface, grid, and custom elements in Figma.",
    adv_eu_li2: "Interactive mechanics: a game concept of a \"coming to life\" puzzle. Clicking an active day opens a modal window with a question, a gift, or a discount.",
    adv_eu_li3: "Final UI effect: after completing the interactive, the cell turns into a part of a festive card that the user fully assembles by the finale.",
    adv_eu_li4: "Animation: interactive transitions and element animations are set up inside Figma using prototyping tools.",
    adv_cn_title: "ONLYOFFICE Lunar Calendar (China)",
    adv_cn_text: "A UI/UX design case of a festive puzzle calendar fully adapted to the cultural specifics and visual style of the Asian market, designed to interest users and tell them about the service's features in the form of a game.",
    adv_cn_li1: "Localization and visual direction: deep adaptation of graphics, color palette, and brand style to traditional Asian holidays.",
    adv_cn_li2: "Interface logic: step-by-step activation of cells with smooth animations and pop-up windows with game questions about ONLYOFFICE products.",
    adv_cn_li3: "Game format: assembling a large New Year illustration as cells with bonuses, discounts, and gifts are opened.",
    adv_av_title: "Interactive advent calendar for AVS4YOU",
    adv_av_text: "A festive interactive project, \"24 Days of Magic\", designed to retain the audience, boost sales during the New Year period, and introduce users to the capabilities of the software through gifts.",
    adv_av_li1: "UI/UX and concept: development of the structure of a classic 24-day calendar grid with a bright, attractive New Year design.",
    adv_av_li2: "Marketing mechanics: integration of daily activities — each day opens a new cell hiding exclusive discounts (up to 100%), gifts, and festive surprises from the brand.",
    adv_av_li3: "Interface logic: designing clear states for cells (closed days, days available to open, and completed stages) for convenient daily interaction.",
    adv_av_li4: "Prototyping: full assembly of the layout, visual elements, and transition logic in Figma.",
    chip_guides: "Step-by-step guides for AVS4YOU",
    guides_title: "Step-by-step guides for AVS4YOU",
    guides_text: "Creation of visual instructions and carousel cards for quickly learning video and audio editing tools. The screenshot series are adapted for step-by-step training of users in the basic and advanced features of the editors.",
    pr1_title: "Book \"The Adventures of Yusya and Rusya\", Ruschem Ecosyntez, 2023",
    pr1_text: "<b>About the project:</b> A full cycle of visual design for a book published in 2023 in a limited run of 600 copies. The work included everything from character development and story illustrations to desktop layout and print-ready preparation. The fairy tales were written by children and their parents. The limited edition was created specifically for internal non-commercial distribution between RH GAS LLC (<a class='text-link' href='https://ruschem.group/' target='_blank' rel='noopener'>Ruschem</a>) and the <a class='text-link' href='https://nenzap.ru/' target='_blank' rel='noopener'>Nenetsky State Nature Reserve</a> as part of their joint ecological education program.",
    pr2_title: "Flip \"house\" calendar for Ruschem Ecosyntez, 2024",
    pr2_text: "<b>About the project:</b> Development of a corporate flip \"house\" calendar for 2024, released in a limited run as branded souvenir products for <a class='text-link' href='https://ruschem.group/' target='_blank' rel='noopener'>Ruschem Ecosyntez</a>.",
    pr2_text2: "The project continues the ecological theme and is a key part of a unified souvenir line. The work included the full cycle of graphic design, layout, and illustration: creating original illustrations with characters (the geese Yusya and Rusya), designing the calendar grid for each month, designing the cover, integrating the brand identity, and comprehensive print preparation (prepress).",
    pr3_title: "Transneft Diascan calendar, 2021",
    pr3_text: "<b>About the project:</b> The calendar was created to mark the 30th anniversary of Transneft Diascan JSC under the unifying slogan \"Because we see more\". The main idea of the project is the synergy of advanced in-line inspection technologies and a careful attitude to the unique nature of the Russian regions in which the company operates.",
    pr4_title: "Transneft Upper Volga desk calendar, 2022",
    pr4_text: "<b>About the project:</b> The calendar was created under the key slogan \"Preserving for the future!\" and is fully devoted to the company's environmental responsibility. The main idea of the project is a clear demonstration of the company's real contribution to environmental protection and biodiversity conservation in the regions where its trunk oil pipelines run.",
    pr5_title: "Book \"Secrets of Oil\", Transneft North, 2019",
    pr5_text: "<b>About the project:</b> The publication was developed for Transneft North JSC and timed to the 25th anniversary of PJSC Transneft. The main goal is to tell young readers about the most complex technological processes of the oil industry in an edutainment format (learning through play). The book serves an important educational and career-guidance mission, helping high-school students decide on a future profession. It was published in 2019 by the Komi Republican Printing House (Syktyvkar) and became a bright example of high-quality corporate children's literature that engages, teaches, and inspires.",
    pr5_sub: "Plot and characters",
    pr5_text2: "The popular-science material is presented in an engaging adventure genre. Together with the main characters, the boy Potap and his faithful cat Barrel, the reader travels deep into the Earth. In a playful way, they learn about the origin, extraction, refining, and transportation of \"black gold\". The guide characters help the kids master professional slang: engineer Ivan Nefteprovodov (the author of a special dictionary) and the wise Grandfather Nefteved.",
    pres_title: "Templates and interactive presentations for the ONLYOFFICE ecosystem",
    pres_text: "Development of demonstration and marketing materials for ONLYOFFICE, an international IT product. These templates help new users learn the interface faster, clearly show the editor's capabilities, and inspire them to create their own content.",
    pres_li1: "A range of diverse templates: Creation of ready-made presentations in different visual styles — from strict academic and corporate reports with native charts to gamified projects.",
    pres_li2: "Interactive guides and onboarding: Design of step-by-step guides with convenient navigation for a quick introduction to the layout, graphics, and editing tools.",
    pres_li3: "Product engagement: Development of interactive mechanics (buttons, transitions, an advent calendar) that motivate users to personally try the editor's features right in presentation mode.",
    pres_note: "The portfolio presents part of the projects developed, demonstrating the flexibility of the visual style and the thought-out logic of interacting with the document.",
    aria_like: 'Like',
    aria_expand: 'Expand', aria_close: 'Close', aria_prev: 'Previous', aria_next: 'Next', aria_pause: 'Pause', aria_play: 'Play'
  }
};

// Каждое открытие сайта — чистый первый экран: русский язык, светлая тема, начало страницы. Ничего не сохраняем в браузере.
try { localStorage.removeItem('lang'); localStorage.removeItem('theme'); } catch (e) {}   // чистим то, что могли записать прошлые версии
let currentLang = 'ru';

/* Типографика (RU): союзы и короткие предлоги не остаются в конце строки —
   склеиваем их со следующим словом неразрывным пробелом */
function typo(str, lang) {
  if (lang !== 'ru') return str;
  // lookbehind: слово-союз целиком (не часть другого слова); обычный пробел → неразрывный
  return str.replace(/(?<=^|[\s\u00A0>(«"])(и|а|но|в|к|с|о|у)[ \t]+/gi, '$1\u00A0');
}

// Пункты списка вида «Заголовок: текст» — заголовок (до двоеточия) полужирным
function boldLead(h) {
  return h.replace(/^([^:<>]{2,90}:)(\s)/, '<b>$1</b>$2');
}

function applyLang(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { { let h = typo(dict[el.dataset.i18n], lang); if (el.tagName === 'LI') h = boldLead(h); el.innerHTML = h; } });
  // резерв ширины для кнопок-фильтров
  document.querySelectorAll('.chip span').forEach(s => { s.dataset.text = s.textContent; });
  document.querySelectorAll('#langMenu button').forEach(b => b.classList.toggle('is-active', b.dataset.lang === lang));
  document.title = (lang === 'ru' ? 'Вера Ладанова — Портфолио' : 'Vera Ladanova — Portfolio');
  document.querySelectorAll('.arrow[data-dir="-1"]').forEach(b => b.setAttribute('aria-label', dict.aria_prev));
  document.querySelectorAll('.arrow[data-dir="1"]').forEach(b => b.setAttribute('aria-label', dict.aria_next));
  document.getElementById('lbClose').setAttribute('aria-label', dict.aria_close);
  document.querySelectorAll('.card__plus').forEach(b => b.setAttribute('aria-label', dict.aria_expand));
  const hb = document.getElementById('heartBtn');
  if (hb) hb.setAttribute('aria-label', dict.aria_like);
  if (typeof fitAbout === 'function') fitAbout();
  const mailBtn = document.getElementById('copyMail');
  mailBtn.setAttribute('aria-label', dict.foot_email);
  mailBtn.title = dict.foot_email;
  if (typeof fitProjects === 'function') fitProjects();
}

/* ============ ШАПКА ============
   На старте (пока видна верхняя часть страницы) шапка стоит на месте.
   Как только она уходит из виду — прячется и выезжает сверху,
   когда мышь подводят к верхнему краю окна. */
const header = document.getElementById('header');
const langBtn = document.getElementById('langBtn');
const langMenu = document.getElementById('langMenu');
let langOpen = false;
let mouseY = 999;

const atTop = () => window.scrollY < header.offsetHeight;
const showHeader = () => header.classList.add('is-visible');
const hideHeader = () => { if (!langOpen && !atTop()) header.classList.remove('is-visible'); };
const syncHeader = () => { header.classList.toggle('is-floating', !atTop()); if (atTop() || mouseY <= 32) showHeader(); else hideHeader(); };

document.addEventListener('mousemove', e => {
  mouseY = e.clientY;
  header.classList.toggle('is-floating', !atTop());
  if (mouseY <= 32) showHeader();
  else if (mouseY > header.offsetHeight + 8) hideHeader();
});
document.documentElement.addEventListener('mouseleave', e => { if (e.clientY <= 0) { mouseY = 0; showHeader(); } });
window.addEventListener('scroll', syncHeader, { passive: true });

// Для тач-экранов (нет мыши): шапка появляется при прокрутке вверх
if (window.matchMedia('(hover: none)').matches) {
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < lastY - 4) showHeader();
    lastY = y;
  }, { passive: true });
}
syncHeader();

/* Выпадающее окно RU / EN */
function setLangMenu(open) {
  langOpen = open;
  langMenu.hidden = !open;
  langBtn.setAttribute('aria-expanded', String(open));
}
langBtn.addEventListener('click', e => { e.stopPropagation(); setLangMenu(!langOpen); });
langMenu.addEventListener('click', e => {
  const b = e.target.closest('button[data-lang]');
  if (!b) return;
  applyLang(b.dataset.lang);
  setLangMenu(false);
});
document.addEventListener('click', () => { if (langOpen) setLangMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && langOpen) setLangMenu(false); });

/* Подсветка пункта меню по прокрутке */
const navLinks = [...document.querySelectorAll('.nav-link')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      navLinks.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
navLinks.forEach(l => {
  const t = document.querySelector(l.getAttribute('href'));
  if (t) spy.observe(t);
});

/* ============ РАБОТЫ: кнопки-фильтры ============
   Показывается панель «тип работ + бренд»: panel-{type}-{brand}. Нет такой панели — «Скоро здесь появятся работы». */
let curType = 'advent', curBrand = 'onlyoffice';   // «Работы» начинаются с интерактивных адвент-календарей
function showPanel() {
  // пункты «Иллюстрации для соцсетей» и «Гайды» видны только в разделе «Иллюстрации»
  document.querySelectorAll('.chip[data-only]').forEach(c => { c.hidden = c.dataset.only !== curType; });
  const cur = document.querySelector(`.chips--brand .chip[data-brand="${curBrand}"]`);
  if (!cur || cur.hidden) curBrand = 'onlyoffice';
  // у печатной продукции бренды не нужны — ряд скрыт
  const noBrand = curType === 'print' || curType === 'pres';
  document.querySelector('.chips--brand').hidden = noBrand;
  document.querySelectorAll('.chips--brand .chip').forEach(c => c.classList.toggle('is-active', c.dataset.brand === curBrand));
  const id = noBrand ? `panel-${curType}` : `panel-${curType}-${curBrand}`;
  let found = false;
  document.querySelectorAll('.panel').forEach(p => { const on = p.id === id; p.hidden = !on; if (on) found = true; });
  document.getElementById('panelSoon').hidden = found;
  document.querySelectorAll('.panel:not([hidden]) [data-gallery]').forEach(initGallery);
  closeAllProjects();
  document.querySelectorAll('.panel:not([hidden]) [data-projects]').forEach(initProjects);
  requestAnimationFrame(() => requestAnimationFrame(fitProjects));
  updateArrows();
}
document.querySelectorAll('.chips').forEach(group => {
  group.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    group.querySelectorAll('.chip').forEach(c => c.classList.toggle('is-active', c === chip));
    if (chip.dataset.type) curType = chip.dataset.type;
    if (chip.dataset.brand) curBrand = chip.dataset.brand;
    showPanel();
  });
});

/* ============ ГАЛЕРЕИ ============ */
function placeholder(w, h, label, light) {
  const c = light ? ['#EAE5FC', '#D8D0F8', '#694EE9'] : ['#3A2C86', '#1B1250', '#B9AEF5'];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs>` +
    `<rect width="100%" height="100%" fill="url(#g)"/>` +
    `<text x="50%" y="50%" fill="${c[2]}" font-family="Arial" font-size="20" text-anchor="middle">${label}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
// Скелетон: пока картинка грузится, на её месте мерцающая плашка (стили .is-skeleton в style.css); когда картинка загрузилась — плавно проявляется
function skeleton(box, img) {
  if (!box || !img) return;
  box.classList.add('is-skeleton');
  const done = () => { box.classList.remove('is-skeleton'); img.classList.add('sk-in'); };
  img.addEventListener('load', done, { once: true });
  if (img.complete && img.naturalWidth) done();
}
// Загрузка картинки с перебором форматов: path.jpg → .jpeg → .png → .webp (если у path есть расширение — берём как есть)
const IMG_EXTS = ['webp', 'jpg', 'jpeg', 'png'];
function loadImage(img, path, onFail) {
  const list = /\.[a-z0-9]{3,4}$/i.test(path) ? [path] : IMG_EXTS.map(e => `${path}.${e}`);
  let k = 0;
  const next = () => {
    if (k >= list.length) { img.removeEventListener('error', next); if (onFail) onFail(); return; }
    img.src = list[k++];
  };
  img.addEventListener('error', next);
  next();
}
function cardStep(tr) {
  const c = [...tr.children].find(el => el.offsetWidth > 0);
  return c ? c.offsetWidth + (parseFloat(getComputedStyle(tr).columnGap) || 0) : 320;
}

const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbScroll = lbImg.parentElement;
lbImg.addEventListener('load', () => lbScroll.classList.remove('is-skeleton'));
lbImg.addEventListener('error', () => lbScroll.classList.remove('is-skeleton'));
// пока открывается большая картинка — мерцающая плашка (если этот файл уже показан, плашка не нужна)
function setLbSrc(src) {
  if (lbImg.getAttribute('src') !== src) lbScroll.classList.add('is-skeleton');
  lbImg.src = src;
}
const PLUS = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1.5V10.5M1.5 6H10.5" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>';
const galleryUpdaters = [];

function makePlus(onClick) {
  const b = document.createElement('button');
  b.className = 'circle-btn card__plus'; b.type = 'button'; b.innerHTML = PLUS;
  b.addEventListener('click', e => { e.stopPropagation(); onClick(); });
  return b;
}

// стрелки влево/вправо для любой горизонтально прокручиваемой ленты
function bindArrows(view, nav, stepFn) {
  const prev = nav.querySelector('[data-dir="-1"]'), next = nav.querySelector('[data-dir="1"]');
  const update = () => {
    prev.disabled = view.scrollLeft <= 2;
    next.disabled = view.scrollLeft >= view.scrollWidth - view.clientWidth - 2;
    const g = view.closest('.gallery');
    if (g) { const [ep, en] = [g.querySelector('.gallery__edge--prev'), g.querySelector('.gallery__edge--next')]; if (ep) ep.classList.toggle('is-off', prev.disabled); if (en) en.classList.toggle('is-off', next.disabled); }
  };
  prev.addEventListener('click', () => view.scrollBy({ left: -stepFn(-1), behavior: 'smooth' }));
  next.addEventListener('click', () => view.scrollBy({ left: stepFn(1), behavior: 'smooth' }));
  view.addEventListener('scroll', update, { passive: true });
  galleryUpdaters.push(update);

  // Пагинация: по центру под галереей — точки по числу страниц (экранов с карточками);
  // активная точка двигается вместе с прокруткой (стрелки, свайп, колесо, перетаскивание полосы)
  const dots = document.createElement('div');
  dots.className = 'gallery__dots';
  dots.setAttribute('role', 'group');
  nav.insertBefore(dots, nav.firstChild);
  let dotCount = 0;
  const pageInfo = () => {
    const vw = view.clientWidth, max = view.scrollWidth - vw;
    if (!vw) return null;                                               // блок скрыт — ничего не меняем
    const pages = Math.max(1, Math.ceil((view.scrollWidth - 2) / vw));
    const active = pages === 1 || max <= 0 ? 0 : Math.min(pages - 1, Math.round(view.scrollLeft / max * (pages - 1)));
    return { pages, active, max };
  };
  const renderDots = () => {
    const info = pageInfo();
    if (!info) return;
    if (info.pages !== dotCount) {
      dotCount = info.pages;
      dots.textContent = '';
      for (let i = 0; i < info.pages; i++) {
        const d = document.createElement('button');
        d.type = 'button'; d.className = 'gallery__dot';
        d.setAttribute('aria-label', (currentLang === 'en' ? 'Page ' : 'Страница ') + (i + 1));
        d.addEventListener('click', () => {
          const p = pageInfo(); if (!p) return;
          view.scrollTo({ left: p.pages > 1 ? i / (p.pages - 1) * p.max : 0, behavior: 'smooth' });
        });
        dots.appendChild(d);
      }
    }
    dots.hidden = info.pages <= 1;
    [...dots.children].forEach((d, i) => { d.classList.toggle('is-active', i === info.active); if (i === info.active) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
  };
  const baseUpdate = update;
  const fullUpdate = () => { baseUpdate(); renderDots(); };
  view.removeEventListener('scroll', update);
  view.addEventListener('scroll', fullUpdate, { passive: true });
  galleryUpdaters.splice(galleryUpdaters.indexOf(update), 1, fullUpdate);
  fullUpdate();
  return fullUpdate;
}

const pad2 = n => String(n).padStart(2, '0');

// прозрачные стрелки по краям галереи: появляются при наведении на левый / правый бок
function addEdgeArrows(root, view, stepFn) {
  [['prev', -1], ['next', 1]].forEach(([name, dir]) => {
    const e = document.createElement('button');
    e.type = 'button';
    e.className = `gallery__edge gallery__edge--${name}`;
    e.setAttribute('aria-hidden', 'true'); e.tabIndex = -1;
    e.innerHTML = `<span><svg width="20" height="20" viewBox="0 0 14 14" fill="none"><path d="${dir < 0 ? 'M8.5 3L4.5 7L8.5 11' : 'M5.5 3L9.5 7L5.5 11'}" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
    e.addEventListener('click', () => view.scrollBy({ left: dir * stepFn(dir), behavior: 'smooth' }));
    root.appendChild(e);
  });
}

// ---------- Серии иллюстраций для соцсетей ----------
// Ищем в папке серии файлы 01, 02, 03 … (jpg/png/webp) пачками по 10, пока в очередной пачке что-то находится.
// Число картинок в серии не ограничено: 2, 10, 12 и больше. Возвращает найденные по порядку: [{src, w, h}]
const VIDEO_EXTS = ['mp4', 'webm'];
// Пробуем path.jpg/.jpeg/.png/.webp, затем path.mp4/.webm. Возвращает {src, w, h, type} или null
function probeMedia(path, video) {
  return new Promise(res => {
    const im = new Image();
    im.addEventListener('load', () => res({ src: im.src, w: im.naturalWidth, h: im.naturalHeight, type: 'image' }), { once: true });
    loadImage(im, path, () => {
      if (video === false) return res(null);   // видео в этой галерее не бывает — лишних запросов не делаем
      const v = document.createElement('video');
      v.preload = 'metadata'; v.muted = true;
      let k = 0;
      const next = () => { if (k >= VIDEO_EXTS.length) return res(null); v.src = `${path}.${VIDEO_EXTS[k++]}`; };
      v.addEventListener('loadedmetadata', () => res({ src: v.src, w: v.videoWidth, h: v.videoHeight, type: 'video' }), { once: true });
      v.addEventListener('error', next);
      next();
    });
  });
}
// Быстрая проверка наличия файла БЕЗ скачивания (запрос HEAD). Раньше каждая картинка серии скачивалась целиком только ради проверки.
// При открытии файла двойным щелчком (file://) fetch недоступен — тогда работает прежний перебор через Image.
const FAST = location.protocol !== 'file:' && typeof fetch === 'function';
const exists = u => fetch(u, { method: 'HEAD' })
  .then(r => r.ok && !/text\/html/i.test(r.headers.get('content-type') || ''))
  .catch(() => false);
async function probeLight(path, video) {
  const first = `${path}.${IMG_EXTS[0]}`;                       // webp — самый частый случай: один запрос
  if (await exists(first)) return { src: first, w: 0, h: 0, type: 'image' };
  const cand = IMG_EXTS.slice(1).map(e => [`${path}.${e}`, 'image'])
    .concat(video === false ? [] : VIDEO_EXTS.map(e => [`${path}.${e}`, 'video']));
  const ok = await Promise.all(cand.map(c => exists(c[0])));
  const i = ok.indexOf(true);
  return i < 0 ? null : { src: cand[i][0], w: 0, h: 0, type: cand[i][1] };
}
const probeAny = (path, video) => FAST ? probeLight(path, video) : probeMedia(path, video);
// узнать размеры одного файла (нужны, чтобы задать пропорции серии)
function measure(sl) {
  return new Promise(res => {
    if (!sl || sl.w) return res(sl);
    if (sl.type === 'video') {
      const v = document.createElement('video'); v.preload = 'metadata'; v.muted = true;
      v.onloadedmetadata = () => { sl.w = v.videoWidth; sl.h = v.videoHeight; res(sl); };
      v.onerror = () => res(sl); v.src = sl.src;
    } else {
      const im = new Image();
      im.onload = () => { sl.w = im.naturalWidth; sl.h = im.naturalHeight; res(sl); };
      im.onerror = () => res(sl); im.src = sl.src;
    }
  });
}
// у всех слайдов серии те же пропорции, что у первого
function spreadSize(list) {
  const f = list[0];
  if (f && f.w) list.forEach(x => { if (!x.w) { x.w = f.w; x.h = f.h; } });
}
const measureSlides = list => measure(list[0]).then(() => spreadSize(list));

// Ищем в папке серии файлы 01, 02, 03 … (картинки или видео) пачками по 10, пока в очередной пачке что-то находится.
// Число файлов в серии не ограничено. Возвращает найденные по порядку: [{src, w, h, type}]
async function probeSeries(dir, video) {
  const found = [];
  for (let n = 1; n < 400; n += 10) {
    const batch = await Promise.all(Array.from({ length: 10 }, (_, k) => probeAny(`${dir}/${pad2(n + k)}`, video)));
    const ok = batch.filter(Boolean);
    if (!ok.length) break;
    found.push(...ok);
  }
  return found;
}

// обложка серии: файл 00 (картинка или видео). Если он есть — превью 384×240 показывает его, а по клику открывается серия с 01
const probeCover = (dir, video) => probeAny(`${dir}/00`, video);

// есть ли в папке первая картинка (01) — для автопоиска серий-папок
function hasImage(dir, video) {
  return Promise.all([probeAny(`${dir}/01`, video), probeAny(`${dir}/00`, video)]).then(r => r.some(Boolean));
}
// ищем папки prefix1, prefix2, prefix3 … пока не встретятся 2 пустые подряд (проверяем по 8 папок одновременно)
async function discoverFolders(prefix, video) {
  const out = []; let miss = 0;
  for (let start = 1; start <= 60 && miss < 2; start += 8) {
    const res = await Promise.all(Array.from({ length: 8 }, (_, i) => hasImage(prefix + (start + i), video)));
    for (let i = 0; i < res.length && miss < 2; i++) {
      if (res[i]) { out.push(prefix + (start + i)); miss = 0; } else miss++;
    }
  }
  return out;
}
// данные одной серии: слайды + обложка (проверяются одновременно)
async function loadSeriesData(dir, video) {
  const [slides, cover] = await Promise.all([probeSeries(dir, video), probeCover(dir, video)]);
  if (!cover && slides[0]) { await measure(slides[0]); spreadSize(slides); }   // без обложки первая картинка задаёт ширину карточки
  return { slides, cover };
}
const clampR = r => Math.min(4, Math.max(0.25, r || 1));
// для просмотра: у каждой картинки своя пропорция
const viewSlides = (slides, ratio) => slides.map(x => ({ src: x.src, type: x.type || 'image', r: clampR(x.w && x.h ? x.w / x.h : ratio) }));
const phSlides = (ratio, label, n) => Array.from({ length: n || 4 }, (_, i) => {
  const w = Math.round(900 * ratio);
  return { src: placeholder(w, 900, `${w} × 900 · ${label} · ${i + 1}/${n || 4}`, true), w, h: 900 };
});

// Превью серии. Без обложки: первая картинка целиком + одна прозрачная справа + счётчик «1 / N».
// С обложкой 00: показывается она (384 × 240), справа выглядывает 01, в углу — число картинок; по клику открывается серия с 01.
function buildSeries(el, slides, ratio, cover) {
  const hasCover = !!cover;
  const peek = hasCover ? slides[0] : slides[1];
  el.style.setProperty('--r', hasCover ? 1.6 : ratio);          // обложка 00 всегда 384 × 240
  el.style.setProperty('--pk', peek ? '28px' : '0px');
  const mk = (sl, cls) => {
    const d = document.createElement('div');
    d.className = `series__slide ${cls}`;
    if (sl.type === 'video') {
      d.classList.add('is-video');
      const v = document.createElement('video');
      v.muted = true; v.playsInline = true; v.preload = 'metadata';
      v.src = sl.src + '#t=0.1';
      d.appendChild(v);
    } else {
      const img = document.createElement('img');
      skeleton(d, img);
      img.src = sl.src; img.alt = '';
      d.appendChild(img);
    }
    return d;
  };
  const first = mk(hasCover ? cover : slides[0], 'series__slide--first');
  const list = slides.length ? slides : [cover];
  const open = () => measureSlides(list).then(() => openSeries(viewSlides(list, ratio), 0));
  first.appendChild(makePlus(open));
  if (slides.length > (hasCover ? 0 : 1)) {
    const c = document.createElement('span');
    c.className = 'series__count'; c.textContent = hasCover ? String(slides.length) : `1 / ${slides.length}`;
    first.appendChild(c);
  }
  if (peek) { const nx = document.createElement('div'); nx.className = 'series__slide series__slide--next'; el.appendChild(nx); }   // линия за обложкой: картинку не грузим
  el.appendChild(first);
  el.addEventListener('click', open);
}

function initSeries(root, cfg) {
  const view = root.querySelector('.gallery__viewport');
  const box = root.querySelector('.gallery__track');
  // стрелки листают по одной серии (серии разной ширины)
  const stepFn = dir => {
    const kids = [...box.children].filter(c => !c.hidden);
    const p = parseFloat(getComputedStyle(box).paddingLeft) || 0, left = view.scrollLeft;
    if (dir > 0) { const nx = kids.find(c => c.offsetLeft - p > left + 2); return nx ? nx.offsetLeft - p - left : view.clientWidth; }
    const pv = [...kids].reverse().find(c => c.offsetLeft - p < left - 2);
    return pv ? left - (pv.offsetLeft - p) : left;
  };
  const update = bindArrows(view, root.nextElementSibling, stepFn);
  addEdgeArrows(root, view, stepFn);

  (async () => {
    const mkTile = () => {                    // пустая плитка-заглушка нужного размера: вкладка не выглядит пустой
      const el = document.createElement('div'); el.className = 'series is-loading';
      el.style.setProperty('--r', cfg.phRatio || 1); box.appendChild(el); return el;
    };
    const tmp = cfg.folders ? Array.from({ length: cfg.placeholders || 3 }, mkTile) : [];
    // список серий: фиксированный (series) или найденный по папкам series-1, series-2 … (folders)
    const list = cfg.folders ? (await discoverFolders(cfg.folders, cfg.video)).map(d => ({ dir: d, auto: true })) : cfg.series;
    tmp.forEach(t => t.remove());
    const els = list.map(mkTile);
    let found = 0;
    // каждая серия появляется, как только она готова (не ждём остальные)
    await Promise.all(list.map(async (s, k) => {
      const { slides, cover } = await loadSeriesData(s.dir, cfg.video);
      const el = els[k];
      el.classList.remove('is-loading'); el.style.removeProperty('--r');
      if (!slides.length && !cover) { el.remove(); return; }
      const ref = cover || slides[0];
      buildSeries(el, slides, s.auto ? clampR(ref.w / ref.h) : 1, cover);
      found++; update();
    }));
    if (!found) {                            // папки пусты — показываем заглушки
      const n = cfg.folders ? (cfg.placeholders || 3) : cfg.series.length;
      for (let k = 0; k < n; k++) {
        const auto = cfg.folders ? true : cfg.series[k].auto;
        const ratio = auto ? (cfg.phRatio || 0.75) : 1;
        const el = document.createElement('div'); el.className = 'series'; box.appendChild(el);
        buildSeries(el, phSlides(ratio, `серия ${k + 1}`, 4), ratio);
      }
    }
    update();
  })();
}

// одна серия-превью внутри проекта (печатная продукция): <div class="series-slot" data-series-dir="папка">
async function initSlot(slot) {
  if (slot.dataset.ready) return;
  slot.dataset.ready = '1';
  const { slides, cover } = await loadSeriesData(slot.dataset.seriesDir);
  const el = document.createElement('div'); el.className = 'series'; slot.appendChild(el);
  const ref = slides[0] || cover;
  if (ref) buildSeries(el, slides, clampR(ref.w / ref.h), cover);
  else buildSeries(el, phSlides(0.75, 'серия', 4), 0.75);
}

// ---------- Печатная продукция: проекты в ряд слева направо; описание частично скрыто, по клику раскрывается ----------
const PROJECT_TEXT_H = 66;    // высота свёрнутого описания (3 строки по 22 px)
// Кнопка «Читать полностью» по умолчанию есть (класс is-long в разметке). Убираем её ТОЛЬКО если текст реально измерен и помещается.
// Скрытая вкладка (display:none) или ещё не загруженный шрифт дают нулевую высоту — такое измерение игнорируется.
function fitProject(pr) {
  const ser = pr.querySelector('.series');
  const body = pr.querySelector('.project__body');
  if (!pr.classList.contains('project--advent') && ser && ser.offsetWidth) pr.style.width = Math.max(330, ser.offsetWidth) + 'px';   // колонка = ширина серии, но не уже 330, чтобы заголовки помещались в 2 строки (у адвента — 384)
  const measurable = body.offsetParent !== null && body.clientWidth > 0 && body.scrollHeight > 0 &&
                     !(document.fonts && document.fonts.status === 'loading');
  if (!measurable) return;                                          // состояние кнопки не трогаем
  if (pr.classList.contains('is-open')) { body.style.maxHeight = body.scrollHeight + 'px'; return; }
  pr.classList.toggle('is-long', body.scrollHeight > PROJECT_TEXT_H + 2);
}
function fitProjects() { document.querySelectorAll('.project').forEach(fitProject); }
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitProjects);

// аккордеон: одновременно раскрыт только один текст проекта
function setProjectOpen(pr, open) {
  if (pr.classList.contains('is-open') === open) return;
  const btn = pr.querySelector('.project__more'), body = pr.querySelector('.project__body');
  pr.classList.toggle('is-open', open);
  body.style.maxHeight = open ? body.scrollHeight + 'px' : '';
  btn.dataset.i18n = open ? 'read_less' : 'read_more';
  btn.innerHTML = typo(I18N[currentLang][btn.dataset.i18n], currentLang);
}
function closeAllProjects(except) {
  document.querySelectorAll('.project.is-open').forEach(p => { if (p !== except) setProjectOpen(p, false); });
}

function initProjects(root) {
  if (root.dataset.ready) return;
  root.dataset.ready = '1';
  const view = root.querySelector('.gallery__viewport');
  const box = root.querySelector('.gallery__track');
  const stepFn = () => { const c = box.children[0]; return c ? c.offsetWidth + (parseFloat(getComputedStyle(box).columnGap) || 0) : 320; };
  const nav = root.nextElementSibling;
  const upd = bindArrows(view, nav, stepFn);
  // если все проекты помещаются в ширину — стрелки не нужны
  const update = () => { upd(); nav.hidden = view.scrollWidth <= view.clientWidth + 2; };
  addEdgeArrows(root, view, stepFn);
  root.querySelectorAll('.project').forEach(pr => {
    const btn = pr.querySelector('.project__more'), body = pr.querySelector('.project__body');
    btn.addEventListener('click', () => {
      const open = !pr.classList.contains('is-open');
      if (open) closeAllProjects(pr);                     // аккордеон
      setProjectOpen(pr, open);
    });
    // перемеряем, когда блок меняет размер (в т.ч. когда скрытая вкладка становится видимой)
    if (window.ResizeObserver) new ResizeObserver(() => fitProject(pr)).observe(body);
    const slot = pr.querySelector('.series-slot');
    if (slot) initSlot(slot).then(() => { fitProject(pr); update(); });
    fitProject(pr);
    update();
  });
}

// Галерея создаётся при первом показе панели. Картинки ищутся пачками по 10: 01…10, 11…20 и т.д.,
// пока в очередной пачке находится хотя бы одна.
function initGallery(root) {
  if (root.dataset.ready) return;
  root.dataset.ready = '1';
  const cfg = GALLERIES[root.dataset.gallery];
  if (cfg.type === 'series') return initSeries(root, cfg);
  const emailOpen = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--open-email')) || 600;
  const isCarousel = cfg.type === 'carousel';
  const view = root.querySelector('.gallery__viewport');
  const box = root.querySelector(isCarousel ? '.gallery__track' : '.gallery__grid');
  const [w, h] = isCarousel ? cfg.card : cfg.size;
  const openW = isCarousel ? emailOpen : w;
  const openPh = isCarousel ? [emailOpen, 1600] : [w, h];

  const update = bindArrows(view, root.nextElementSibling,
    isCarousel ? () => cardStep(box)
               : () => view.clientWidth + (parseFloat(getComputedStyle(box).columnGap) || 0));

  // создаёт карточку; возвращает {el, img}
  function make(path, label) {
    const el = document.createElement('div');
    el.className = isCarousel ? 'card' : 'thumb';
    if (!isCarousel) el.style.setProperty('--ar', `${w} / ${h}`);
    const img = document.createElement('img');
    img.alt = '';
    skeleton(el, img);
    const open = () => openLightbox(img.src, openW, openPh, label);
    if (!isCarousel) el.addEventListener('click', open);
    el.append(img, makePlus(open));
    return { el, img, path };
  }

  const stepFn = isCarousel ? () => cardStep(box) : () => view.clientWidth + (parseFloat(getComputedStyle(box).columnGap) || 0);
  addEdgeArrows(root, view, stepFn);

  let total = 0, n = 1;
  const BATCH = 10, MAX = 1000;
  // пока ищем файлы — сразу показываем плитки-скелетоны, чтобы было видно: сейчас появятся картинки
  const tmp = [];
  if (!cfg.files) for (let i = 0; i < Math.min(cfg.placeholders || 3, 4); i++) {
    const t = make('', i); tmp.push(t.el); box.appendChild(t.el);
  }
  const dropTmp = () => tmp.splice(0).forEach(t => t.remove());
  function finish() {
    if (total === 0) {                       // папка пуста — показываем заглушки нужного размера
      for (let i = 1; i <= cfg.placeholders; i++) {
        const it = make('', i - 1);
        it.img.src = placeholder(w, h, `${w} × ${h} · ${pad2(i)}`, true);
        box.appendChild(it.el);
      }
    }
    update();
  }
  function batch() {
    const items = [];
    for (let k = 0; k < BATCH; k++) {
      const idx = n + k;
      const it = make(`${cfg.dir}/${pad2(idx)}`, idx - 1);
      it.el.hidden = true;
      items.push(it); box.appendChild(it.el);
    }
    Promise.all(items.map(it => new Promise(res => {
      it.img.addEventListener('load', () => res(true), { once: true });
      loadImage(it.img, it.path, () => res(false));
    }))).then(oks => {
      dropTmp();
      let found = 0;
      items.forEach((it, k) => { if (oks[k]) { it.el.hidden = false; found++; } else it.el.remove(); });
      total += found; n += BATCH;
      update();
      if (found > 0 && n < MAX) batch(); else finish();
    });
  }

  // быстрый вариант: сначала лёгкой проверкой (HEAD) находим файлы, затем сразу показываем все карточки со скелетонами;
  // сами картинки грузятся по мере прокрутки (loading=lazy), поэтому скрытые вкладки ничего не качают
  async function batchFast() {
    let go = true;
    while (go) {
      const res = await Promise.all(Array.from({ length: BATCH }, (_, k) => probeLight(`${cfg.dir}/${pad2(n + k)}`, false)));
      dropTmp();
      let found = 0;
      res.forEach((f, k) => {
        if (!f) return;
        const it = make(f.src, n + k - 1);
        it.img.loading = 'lazy'; it.img.decoding = 'async';
        it.img.addEventListener('error', () => it.el.classList.remove('is-skeleton'), { once: true });
        it.img.src = f.src;
        box.appendChild(it.el); found++;
      });
      total += found; n += BATCH; update();
      go = found > 0 && n < MAX;
    }
    finish();
  }

  if (cfg.files) {                           // ручной список файлов
    cfg.files.forEach((f, i) => {
      const it = make(`${cfg.dir}/${f}`, i);
      loadImage(it.img, it.path, () => { it.img.src = placeholder(w, h, `${w} × ${h} · ${pad2(i + 1)}`, true); });
      box.appendChild(it.el); total++;
    });
    update();
  } else if (FAST) batchFast();
  else batch();
}

// ленты превью адвент-календарей — тоже со стрелками
document.querySelectorAll('[data-strip]').forEach(root => {
  const view = root.querySelector('.strip__viewport'), track = root.querySelector('.strip__track');
  bindArrows(view, root.nextElementSibling, () => cardStep(track));
});

// превью адвент-календарей и фото «О себе»: <img data-base="путь/без/расширения">
document.querySelectorAll('img[data-base]').forEach(img => {
  const ph = img.dataset.ph ? img.dataset.ph.split('x').map(Number) : null;
  const sk = img.closest('.preview__img, .about__photo');
  skeleton(sk, img);
  loadImage(img, img.dataset.base, () => {
    if (ph) img.src = placeholder(ph[0], ph[1], `${ph[0]} × ${ph[1]}`, true);
    else { img.style.display = 'none'; if (sk) sk.classList.remove('is-skeleton'); }
  });
});

function updateArrows() {
  galleryUpdaters.forEach(fn => fn());
}
window.addEventListener('resize', updateArrows);

/* ============ ОПЫТ: «Свернуть / Развернуть подробности» ============ */
document.querySelectorAll('.exp__toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const exp = btn.closest('.exp');
    const collapsed = exp.classList.toggle('is-collapsed');
    btn.setAttribute('aria-expanded', String(!collapsed));
    btn.dataset.i18n = collapsed ? 'exp_expand' : 'exp_collapse';
    btn.innerHTML = typo(I18N[currentLang][btn.dataset.i18n], currentLang);
  });
});

/* ============ ФУТЕР: копирование почты ============ */
const copyMail = document.getElementById('copyMail');
const mailToast = document.getElementById('mailToast');
let toastTimer;
copyMail.addEventListener('click', async () => {
  const mail = copyMail.dataset.copy;
  try { await navigator.clipboard.writeText(mail); }
  catch (e) {
    const t = document.createElement('textarea'); t.value = mail; document.body.appendChild(t);
    t.select(); try { document.execCommand('copy'); } catch (_) {} t.remove();
  }
  mailToast.textContent = I18N[currentLang].foot_copied;
  mailToast.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => mailToast.classList.remove('is-on'), 1800);
});

/* ============ РАСКРЫТИЕ ИЛЛЮСТРАЦИИ ============ */
// width — ширина раскрытой картинки в px (письма — --open-email, ONLYOFFICE-блог 900, AVS4YOU-блог 900)
let seriesState = null;
const lbPrev = document.getElementById('lbPrev'), lbNext = document.getElementById('lbNext'), lbCount = document.getElementById('lbCount');
const lbVideo = document.getElementById('lbVideo');
function resetSeriesMode() {
  seriesState = null;
  lbVideo.pause(); lbVideo.hidden = true; lbImg.hidden = false;
  lightbox.classList.remove('lightbox--series');
  lbPrev.hidden = lbNext.hidden = lbCount.hidden = true;
  lightbox.querySelector('.lightbox__frame').style.removeProperty('--ar');
}
function openLightbox(src, width, phSize, i) {
  resetSeriesMode();
  lightbox.querySelector('.lightbox__frame').style.width = `min(${width}px, 100%)`;
  const missing = src.startsWith('data:');
  lbImg.onerror = () => { lbImg.onerror = null; lbImg.src = placeholder(phSize[0], phSize[1], `${width} px · ${String(i + 1).padStart(2, '0')}`); };
  setLbSrc(missing ? placeholder(phSize[0], phSize[1], `${width} px · ${String(i + 1).padStart(2, '0')}`) : src);
  lightbox.hidden = false;
  document.body.classList.add('is-locked');
  document.querySelector('.lightbox__scroll').scrollTop = 0;
  document.getElementById('lbClose').focus();
}
// серия: листание стрелками, клавишами ← → и свайпом. Высота при открытии 900 px, ширина — по пропорции КАЖДОЙ картинки
// (на невысоких экранах всё пропорционально уменьшается, чтобы картинка помещалась).
function sizeFrame(r) {
  const frame = lightbox.querySelector('.lightbox__frame');
  frame.style.setProperty('--ar', r);
  frame.style.width = `min(${Math.round(900 * r)}px, 100%, calc((100vh - 170px) * ${r}))`;
}
function showSlide(i) {
  const st = seriesState;
  st.i = (i + st.slides.length) % st.slides.length;
  const sl = st.slides[st.i];
  sizeFrame(sl.r);
  lbImg.onerror = null;
  if (sl.type === 'video') {
    lbImg.hidden = true; lbVideo.hidden = false; lbScroll.classList.remove('is-skeleton');
    lbVideo.src = sl.src; lbVideo.play().catch(() => {});
  } else {
    lbVideo.pause(); lbVideo.hidden = true; lbImg.hidden = false;
    setLbSrc(sl.src);
  }
  lbCount.textContent = `${st.i + 1} / ${st.slides.length}`;
}
function openSeries(slides, start) {
  seriesState = { slides, i: start || 0 };
  lightbox.classList.add('lightbox--series');
  lbPrev.hidden = lbNext.hidden = lbCount.hidden = slides.length < 2;
  showSlide(seriesState.i);
  lightbox.hidden = false;
  document.body.classList.add('is-locked');
  document.getElementById('lbClose').focus();
}
lbPrev.addEventListener('click', () => seriesState && showSlide(seriesState.i - 1));
lbNext.addEventListener('click', () => seriesState && showSlide(seriesState.i + 1));
document.addEventListener('keydown', e => {
  if (lightbox.hidden || !seriesState) return;
  if (e.key === 'ArrowLeft') showSlide(seriesState.i - 1);
  if (e.key === 'ArrowRight') showSlide(seriesState.i + 1);
});
let swipeX = null;
lightbox.addEventListener('touchstart', e => { swipeX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', e => {
  if (swipeX === null || !seriesState) return;
  const dx = e.changedTouches[0].clientX - swipeX; swipeX = null;
  if (Math.abs(dx) > 50) showSlide(seriesState.i + (dx < 0 ? 1 : -1));
}, { passive: true });
function closeLightbox() {
  lightbox.hidden = true;
  resetSeriesMode();
  document.body.classList.remove('is-locked');
}
document.getElementById('lbClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lightbox.hidden) closeLightbox(); });

/* ============ «О себе»: запас под фото, выступающее ниже текста ============ */
function fitAbout() {
  const about = document.querySelector('.about');
  const text = about.querySelector('.about__text');
  if (!text.offsetHeight) return; // раздел свёрнут
  const photo = about.querySelector('.about__photo');
  const overflow = Math.max(0, Math.round((photo.offsetHeight - text.offsetHeight) / 2));
  about.style.paddingBottom = overflow + 'px';
}
window.addEventListener('resize', fitAbout);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAbout);

/* ============ СВОРАЧИВАНИЕ РАЗДЕЛОВ ============
   • Раздел, который был на экране и ушёл из виду, плавно сворачивается:
     остаются линия, цифра и заголовок.
   • Наведение на свёрнутый раздел плавно раскрывает его.
   • Клик по заголовку / пункт меню — тоже раскрывает или сворачивает. */
const sections = [...document.querySelectorAll('.section')];
sections.forEach(sec => sec.classList.add('is-settled'));
let navigating = false;
let lastScroll = 0;
let hoverSec = null;

// мгновенный сдвиг прокрутки в обход scroll-behavior:smooth
function jump(dy) {
  if (!dy) return;
  const root = document.documentElement, prev = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollBy(0, dy);
  root.style.scrollBehavior = prev;
}

function setCollapsed(sec, collapse) {
  if (sec.classList.contains('is-collapsed') === collapse) return;
  const body = sec.querySelector('.section__body');
  const head = sec.querySelector('.section__head');
  const bodyRect = body.getBoundingClientRect();
  // раздел целиком над экраном — меняем мгновенно (не видно)
  const above = collapse ? bodyRect.bottom <= 0 : head.getBoundingClientRect().bottom <= 0;

  if (above) {
    // Чтобы страница не «уезжала»: запоминаем, где на экране стоит следующий за разделом элемент,
    // и после изменения высоты возвращаем его на то же место. Работает и у конца страницы,
    // где браузер сам укорачивает прокрутку (раньше из-за двойной поправки страницу бросало к началу).
    const ref = sec.nextElementSibling || document.querySelector('.footer');
    sec.classList.add('no-anim');
    const t0 = ref.getBoundingClientRect().top;
    sec.classList.toggle('is-collapsed', collapse);
    sec.classList.toggle('is-settled', !collapse);
    if (!collapse) { updateArrows(); fitAbout(); }
    jump(ref.getBoundingClientRect().top - t0);
    sec.offsetHeight; // reflow
    sec.classList.remove('no-anim');
  } else if (collapse) {
    sec.classList.remove('is-settled');
    sec.classList.add('is-collapsed');
  } else {
    sec.classList.remove('is-collapsed');
    updateArrows(); fitAbout();
    const settle = () => sec.classList.add('is-settled');
    const onEnd = e => {
      if (e.target === body && e.propertyName === 'grid-template-rows') { body.removeEventListener('transitionend', onEnd); settle(); }
    };
    body.addEventListener('transitionend', onEnd);
    setTimeout(() => { body.removeEventListener('transitionend', onEnd); if (!sec.classList.contains('is-collapsed')) settle(); }, 700);
  }
  sec.querySelector('.section__head').setAttribute('aria-expanded', String(!collapse));
}

/* Проверка: раздел был на экране и теперь полностью ушёл из виду → сворачиваем */
let ticking = false;
function checkCollapse() {
  ticking = false;
  if (navigating) return;
  const vh = window.innerHeight;
  sections.forEach(sec => {
    if (sec.classList.contains('is-collapsed')) return;
    const r = sec.querySelector('.section__body').getBoundingClientRect();
    const visible = r.bottom > 0 && r.top < vh;
    if (visible) { sec.dataset.seen = '1'; return; }
    if (sec.dataset.seen === '1') setCollapsed(sec, true);
  });
}

/* Раскрытие по наведению (не во время прокрутки, чтобы разделы не «вспыхивали» под курсором) */
function tryOpenHovered() {
  if (!hoverSec || navigating) return;
  if (Date.now() - lastScroll < 180) return;
  if (hoverSec.classList.contains('is-collapsed')) setCollapsed(hoverSec, false);
}
let idleTimer;
window.addEventListener('scroll', () => {
  lastScroll = Date.now();
  if (!ticking) { ticking = true; requestAnimationFrame(checkCollapse); }
  clearTimeout(idleTimer);
  idleTimer = setTimeout(tryOpenHovered, 200);
}, { passive: true });

sections.forEach(sec => {
  const head = sec.querySelector('.section__head');
  sec.addEventListener('mouseenter', () => { hoverSec = sec; setTimeout(tryOpenHovered, 150); });
  sec.addEventListener('mouseleave', () => { if (hoverSec === sec) hoverSec = null; });

  // клик / Enter / Space по заголовку — свернуть или развернуть
  const toggle = () => setCollapsed(sec, !sec.classList.contains('is-collapsed'));
  head.addEventListener('click', toggle);
  head.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  });
});

// переход по якорям (меню, кнопка «Приступить к просмотру»): раскрыть цель, не сворачивать по пути
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', () => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    navigating = true;
    if (target.classList.contains('section')) setCollapsed(target, false);
    const done = () => { navigating = false; checkCollapse(); };
    if ('onscrollend' in window) window.addEventListener('scrollend', done, { once: true });
    setTimeout(done, 1400);
  });
});

/* ============ ЗАЩИТА КАРТИНОК ============
   Блокируем «Сохранить изображение», перетаскивание и долгое нажатие на телефоне.
   Это защита от случайного скачивания: полностью запретить сохранение в браузере технически невозможно
   (скриншот, инструменты разработчика). */
document.addEventListener('contextmenu', e => {
  if (e.target.closest('img, video, .card, .thumb, .series, .preview__img, .about__photo, .hero__media, #lightbox')) e.preventDefault();
});
document.addEventListener('dragstart', e => { if (e.target.tagName === 'IMG') e.preventDefault(); });

/* ============ HARD SKILLS: две бегущие строки ============
   Верхняя идёт слева направо, нижняя (те же навыки, со сдвигом) — справа налево. Цвета меняются по кругу:
   в светлой теме фиолетовый и янтарный, в тёмной — лайм и фуксия. При наведении мыши бег останавливается. */
(() => {
  const old = document.querySelector('#skills .tags');
  if (!old) return;
  const skills = [...old.querySelectorAll('.tag')].map(t => t.textContent.trim());
  const marquee = document.createElement('div');
  marquee.className = 'marquee';
  marquee.setAttribute('role', 'list');
  const pattern = ['tag--a', '', 'tag--b', ''];
  const row = (dirClass, shift) => {
    const r = document.createElement('div');
    r.className = `marquee__row ${dirClass}`;
    const list = skills.map((_, i) => skills[(i + shift) % skills.length]);
    // набор дважды — для бесшовной петли
    [...list, ...list].forEach((name, i) => {
      const t = document.createElement('span');
      t.className = `tag ${pattern[(i + shift) % pattern.length]}`.trim();
      t.textContent = name; t.setAttribute('role', 'listitem');
      if (i >= list.length) t.setAttribute('aria-hidden', 'true');
      r.appendChild(t);
    });
    return r;
  };
  marquee.append(row('marquee__row--r', 0), row('marquee__row--l', 6));
  old.replaceWith(marquee);
})();

/* ============ ТЁМНАЯ ТЕМА (солнце / луна) ============ */
function applyTheme(t, save) {
  document.documentElement.setAttribute('data-theme', t);
  document.querySelectorAll('[data-theme-set]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeSet === t)));
}
document.querySelectorAll('[data-theme-set]').forEach(b => b.addEventListener('click', () => applyTheme(b.dataset.themeSet, true)));
applyTheme('light', false);   // при каждом открытии сайт начинается со светлой темы (тёмную можно включить в шапке)

/* ============ ПЕРЕХОД К «РАБОТАМ» (из hero-сцены) ============
   Открывает нужную вкладку «Работ» целиком (все иллюстрации / все лейдинги и т.д., а не одну картинку) и плавно прокручивает к ней.
   targetId — необязательно: конкретный проект в ряду (печать, адвенты) — он показывается и подсвечивается. */
window.openWorks = function (type, brand, targetId) {
  const works = document.getElementById('works');
  curType = type;
  if (brand) curBrand = brand;
  document.querySelectorAll('.chips[data-group="type"] .chip').forEach(c => c.classList.toggle('is-active', c.dataset.type === curType));
  if (works.classList.contains('is-collapsed')) setCollapsed(works, false);
  showPanel();
  navigating = true;                               // пока едем к «Работам», разделы не сворачиваем
  const done = () => { navigating = false; checkCollapse(); };
  if ('onscrollend' in window) window.addEventListener('scrollend', done, { once: true });
  setTimeout(done, 1500);
  document.querySelector('.chips[data-group="type"]').scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (targetId) setTimeout(() => {
    const pr = document.getElementById(targetId);
    if (!pr) return;
    const view = pr.closest('.gallery__viewport');
    if (view) view.scrollTo({ left: view.scrollLeft + pr.getBoundingClientRect().left - view.getBoundingClientRect().left, behavior: 'smooth' });
    pr.classList.remove('is-flash'); void pr.offsetWidth; pr.classList.add('is-flash');
    setTimeout(() => pr.classList.remove('is-flash'), 1700);
  }, 700);
};

/* ============ СТАРТ ============ */
applyLang(currentLang);
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';   // сами возвращаем на нужное место
// Перед уходом в адвент запоминаем: вкладку, какой адвент и на каком месте экрана он стоял
const ADV_KEY = 'advent-return';
document.querySelectorAll('.project--advent .preview').forEach(a => a.addEventListener('click', () => {
  const card = a.closest('.project');
  try { sessionStorage.setItem(ADV_KEY, JSON.stringify({ type: curType, brand: curBrand, id: card.id, top: Math.round(card.getBoundingClientRect().top), t: Date.now() })); } catch (e) {}
}));
let advSaved = null;
try {
  advSaved = JSON.parse(sessionStorage.getItem(ADV_KEY) || 'null');
  if (advSaved && Date.now() - (advSaved.t || 0) > 2 * 3600 * 1000) advSaved = null;      // старое сохранение не используем
} catch (e) {}
const navType = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0] || {}).type;
const fromAdvent = /^#advent-/.test(location.hash) || (navType === 'back_forward' && advSaved);
// возврат из адвент-календаря: index.html?type=advent&brand=onlyoffice#advent-eu → та же вкладка и тот же адвент на том же месте
(() => {
  const q = new URLSearchParams(location.search), t = q.get('type'), b = q.get('brand');
  if (t && document.querySelector(`.chips[data-group="type"] .chip[data-type="${t}"]`)) {
    curType = t;
    document.querySelectorAll('.chips[data-group="type"] .chip').forEach(c => c.classList.toggle('is-active', c.dataset.type === curType));
  }
  if (b && document.querySelector(`.chips--brand .chip[data-brand="${b}"]`)) curBrand = b;
  if (!t && !b && navType === 'back_forward' && advSaved) {            // «назад» браузера
    curType = advSaved.type; curBrand = advSaved.brand;
    document.querySelectorAll('.chips[data-group="type"] .chip').forEach(c => c.classList.toggle('is-active', c.dataset.type === curType));
  }
})();
showPanel();
if (!fromAdvent) {
  // обычное открытие: чистое состояние, первый экран
  try { sessionStorage.removeItem(ADV_KEY); } catch (e) {}
  if (!location.hash) window.scrollTo(0, 0);
}
if (fromAdvent) {
  const id = /^#advent-/.test(location.hash) ? location.hash.slice(1) : advSaved.id;
  const want = advSaved && advSaved.id === id ? advSaved.top : 90;      // где карточка стояла на экране, когда уходили
  const align = () => { const el = document.getElementById(id); if (el) jump(el.getBoundingClientRect().top - want); };
  [0, 120, 450, 1000].forEach(ms => setTimeout(align, ms));
  window.addEventListener('load', align, { once: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(align);
  // после возврата чистим адрес и сохранение: перезагрузка страницы снова даст чистый первый экран
  setTimeout(() => {
    try { sessionStorage.removeItem(ADV_KEY); } catch (e) {}
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
  }, 1300);
} else if (location.hash) {
  setTimeout(() => { const el = document.querySelector(location.hash); if (el) jump(el.getBoundingClientRect().top); }, 120);
}
updateArrows();
fitAbout();
checkCollapse();
