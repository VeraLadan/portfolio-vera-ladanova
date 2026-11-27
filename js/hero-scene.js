/* ====================================================================
   HERO-СЦЕНА: вокруг героини по 3D-орбите летают работы.
   Адаптация вашего hero-scene.html под сайт портфолио:
   - цвета, скругления и шрифт — из стилей сайта (светлая / тёмная тема переключается вместе с сайтом);
   - работы чуть прозрачнее (ALPHA);
   - клик по работе открывает соответствующую вкладку блока «Работы» целиком (window.openWorks из main.js);
   - сцена останавливается, когда не видна на экране; при «уменьшить анимацию» в системе — без движения и глитча;
   - справа от кнопки «Приступить к просмотру» — сердечко (см. блок «СЕРДЕЧКО» внизу).
   Картинки лежат в assets/hero/ (см. README.txt в этой папке).
   ==================================================================== */
(function () {
  const stage = document.getElementById('heroStage');
  if (!stage) return;

  /* ---------- Настройки ---------- */
  const DIR = 'assets/hero/';
  const ALPHA = 0.86;        // прозрачность работ: 1 = как в исходнике, меньше = прозрачнее
  const VW = 1440, VH = 600; // размер сцены (px); пропорции на странице задаёт css (.hero aspect-ratio 1440/600)
  const COUNT = 0;           // сколько работ показывать: 0 = все из WORKS_LIST; число = столько штук (берутся равномерно по списку)
  const SIZE_SCALE = 0.9;    // размер ВЕРТИКАЛЬНЫХ карточек: 1 = как было изначально, меньше = мельче
  const HORIZ_SCALE = 1;     // размер ГОРИЗОНТАЛЬНЫХ и квадратных карточек: 1 = как было изначально
  const TALL_MAX_H = 230;    // потолок высоты длинных вертикальных макетов (рассылки, лендинги), px при ширине сцены 1440
  const SWAY_DEG = 10;       // наклон героини вправо и влево, градусы (по часовой стрелке и обратно)
  const SWAY_SEC = 7;        // полный цикл качания (вправо → влево → назад), секунды
  const TAG_DIR = 1;         // направление слов-тегов на экране: 1 = слева направо, -1 = справа налево (на карточки не влияет)
  const TAG_ALPHA = 0.9;     // прозрачность слов-тегов
  // Работы: имена файлов как в assets/hero/ (до 37). Нет файла — покажется цветная карточка с номером.
  // Если расширение у файла другое (.png / .jpg / .jpeg / .webp) — подхватится само.
  const WORKS_LIST = [
    'Иллюстрации для корпоративного блога ONLYOFFICE_01.png',
    'Шаблоны и презентации для экосистемы ONLYOFFICE_01.png',
    'Графический контент для блога AVS4YOU_01.png',
    'Глобальные email-кампании для бренда AVS4YOU_01.png',
    'Пошаговые гайды для AVS4YOU_01.png',
    'Книга «Тайны нефти», «Транснефть – Север», 2019_01.jpg',
    'Книга «Приключения Юся и Руси», «Русхим Экосинтез», 2023_01.jpg',
    'Календарь-домик для «Русхим Экосинтез», 2024_01.jpg',
    'Email-рассылки для бренда ONLYOFFICE_01.png',
    'Календарь «Транснефть – Диаскан», 2021.png',
    'Настольный календарь «Транснефть – Верхняя Волга», 2022.jpg',
    'Интерактивный адвент-календарь для AVS4YOU.png',
    'ONLYOFFICE Лунный календарь (Китай).png',
    'ONLYOFFICE Advent Calendar (Европа).png',
    'Иллюстрации для корпоративного блога ONLYOFFICE_02.png',
    'Шаблоны и презентации для экосистемы ONLYOFFICE_02.png',
    'Графический контент для блога AVS4YOU_02.png',
    'Глобальные email-кампании для бренда AVS4YOU_02.png',
    'Пошаговые гайды для AVS4YOU_02.png',
    'Книга «Тайны нефти», «Транснефть – Север», 2019_02.jpg',
    'Книга «Приключения Юся и Руси», «Русхим Экосинтез», 2023_02.jpg',
    'Календарь-домик для «Русхим Экосинтез», 2024_02.jpg',
    'Email-рассылки для бренда ONLYOFFICE_02.png',
    'Иллюстрации для корпоративного блога ONLYOFFICE_03.png',
    'Шаблоны и презентации для экосистемы ONLYOFFICE_03.png',
    'Графический контент для блога AVS4YOU_03.png',
    'Глобальные email-кампании для бренда AVS4YOU_03.png',
    'Пошаговые гайды для AVS4YOU_03.png',
    'Иллюстрации для корпоративного блога ONLYOFFICE_04.png',
    'Шаблоны и презентации для экосистемы ONLYOFFICE_04.png',
    'Графический контент для блога AVS4YOU_04.png',
    'Глобальные email-кампании для бренда AVS4YOU_04.png',
    'Иллюстрации для корпоративного блога ONLYOFFICE_05.png',
    'Шаблоны и презентации для экосистемы ONLYOFFICE_05.png',
    'Иллюстрации для корпоративного блога ONLYOFFICE_06.png',
    'Иллюстрации для корпоративного блога ONLYOFFICE_07.png',
    'Иллюстрации для корпоративного блога ONLYOFFICE_08.png'
  ];

  // Реально используемые работы: все или COUNT штук, равномерно по списку. Добавили/убрали имя в WORKS_LIST или поменяли COUNT —
  // больше ничего править не нужно: орбиты, группы движения и размер карточек подстраиваются сами.
  const WORKS = (COUNT > 0 && COUNT < WORKS_LIST.length)
    ? Array.from({ length: COUNT }, (_, i) => WORKS_LIST[Math.floor(i * WORKS_LIST.length / COUNT)])
    : WORKS_LIST;

  // Куда ведёт клик по работе: вкладка блока «Работы» (открывается ВСЯ вкладка: все иллюстрации, все лейдинги и т.д.)
  // type: advent | mail | pres | illu | print;  brand: onlyoffice | avs4you | guides;  id: конкретный проект в ряду (печать, адвенты)
  const TARGETS = [
    [/Иллюстрации для корпоративного блога ONLYOFFICE/, { type: 'illu', brand: 'onlyoffice' }],
    [/Шаблоны и презентации/,                           { type: 'pres' }],
    [/Графический контент для блога AVS4YOU/,           { type: 'illu', brand: 'avs4you' }],
    [/Глобальные email-кампании/,                       { type: 'mail', brand: 'avs4you' }],
    [/Пошаговые гайды/,                                 { type: 'illu', brand: 'guides' }],
    [/Тайны нефти/,                                     { type: 'print', id: 'print-neft-book' }],
    [/Приключения Юся и Руси/,                          { type: 'print', id: 'print-ruschem-book' }],
    [/Календарь-домик/,                                 { type: 'print', id: 'print-ruschem-calendar' }],
    [/Email-рассылки для бренда ONLYOFFICE/,            { type: 'mail', brand: 'onlyoffice' }],
    [/Диаскан/,                                         { type: 'print', id: 'print-diascan-calendar' }],
    [/Верхняя Волга/,                                   { type: 'print', id: 'print-volga-calendar' }],
    [/Интерактивный адвент-календарь для AVS4YOU/,      { type: 'advent', brand: 'avs4you', id: 'advent-avs' }],
    [/Лунный календарь/,                                { type: 'advent', brand: 'onlyoffice', id: 'advent-cn' }],
    [/Advent Calendar \(Европа\)/,                      { type: 'advent', brand: 'onlyoffice', id: 'advent-eu' }]
  ];
  const targetOf = file => { const t = TARGETS.find(r => r[0].test(file)); return t ? t[1] : null; };

  // Слова-теги внутри орбиты: ru / en — текст (меняется вместе с языком сайта), size — кегль в px при ширине сцены 1440,
  // weight — толщина, fx — стиль шрифта:
  //   pixel (пиксельный, рисуется на canvas), pixelb (пиксельный жирный), mono ([ТЕХНО-МОНО]), term (> терминал_),
  //   outline (контурный), wide (тонкий широкий), slash (// слэши)
  // w — собственная скорость обращения тега (рад/с); у всех плюс: на видимой передней стороне орбиты теги идут слева направо. Скорости специально не совпадают со скоростями
  // работ (основной поток 0.08, встречный −0.06, спирали ±0.1, вертикальные ±0.07), поэтому теги не «прилипают» к картинкам.
  // Теги можно добавлять и убирать: движение и расстановка по орбите считаются сами.
  const TAGS = [
    { ru: 'UI / UX',            en: 'UI / UX',         size: 15, weight: 700, fx: 'pixelb',  w: 0.15 },
    { ru: 'Продуктовый дизайн', en: 'Product Design',  size: 12, weight: 500, fx: 'mono',    w: 0.125 },
    { ru: 'Дизайн-системы',     en: 'Design Systems',  size: 13, weight: 400, fx: 'term',    w: 0.04 },
    { ru: 'Прототипирование',   en: 'Prototyping',     size: 15, weight: 500, fx: 'outline', w: 0.22 },
    { ru: 'Презентации',        en: 'Presentations',   size: 14, weight: 400, fx: 'pixel',   w: 0.185 },
    { ru: 'Полиграфия',         en: 'Print Design',    size: 13, weight: 300, fx: 'wide',    w: 0.02 }
  ];

  /* ---------- Служебное ---------- */
  const N = WORKS.length, TAU = Math.PI * 2, P0 = 1200;
  const DENS = N > 37 ? Math.sqrt(37 / N) : 1;   // работ много — карточки автоматически мельче, чтобы не слипались
  const PH = ['#7B6FD0', '#E93B81', '#E9C94E', '#3FA7A0', '#F08A4B', '#5B8DEF'];
  // форматы (w,h): 16:9, вертикальный 1:1.35, 1:1, 4:3 — перемешаны, соседи не повторяются
  const FMT = [[128,72],[86,116],[100,100],[118,88],[86,116],[128,72],[118,88],[100,100]];
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = id => document.getElementById(id);
  const scene = $('heroScene'), world = $('heroWorld'), girl = $('heroGirl'), fx = $('heroFx'), svg = $('heroGrid');
  const gB = girl.querySelector('.b'), gG = girl.querySelector('.g');
  let st = 0, lastT = 0, theme = 'light', W = VW, H = VH, k = 1, rot = 0, vel = 0, mx = 0, my = 0, tmx = 0, tmy = 0;
  let mpx = -9999, mpy = -9999, glitching = false, lastG = 0, visible = true, running = false;

  /* ---------- Тема: берётся у сайта (data-theme на <html>) ---------- */
  function syncTheme() {
    const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    theme = t;
    stage.dataset.theme = t;
    gB.src = DIR + 'girl-' + t + '-base.png';
    gG.src = DIR + 'girl-' + t + '-glitch.png';
    try { syncLang(); } catch (e) {}   // пиксельные теги перекрашиваются под тему
  }
  [gB, gG].forEach(i => { i.onerror = () => { i.style.visibility = 'hidden'; }; i.onload = () => { i.style.visibility = 'visible'; }; });
  new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  /* ---------- Изогнутая сетка ---------- */
  const NS = 'http://www.w3.org/2000/svg', lines = [];
  function addLine(type, p) {
    const el = document.createElementNS(NS, 'path');
    svg.appendChild(el);
    lines.push({ el, type, p, base: type === 'v' ? (p - VW / 2) * 0.28 : (p - VH / 2) * 0.4, o: 0, v: 0 });
  }
  svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`);
  for (let i = 0; i < 7; i++) addLine('v', VW * (i + 1) / 8);
  for (let i = 0; i < 4; i++) addLine('h', VH * (i + 1) / 5);
  function updateGrid() {
    for (const L of lines) {
      const m = L.type === 'v' ? mpx : mpy, d = m - L.p;
      const push = Math.abs(d) < 900 ? d * 0.14 * Math.exp(-Math.pow(d / 280, 2)) : 0;
      const target = L.base + (L.type === 'v' ? mx * 30 : my * 24) + push;
      L.v = (L.v + (target - L.o) * 0.08) * 0.82;
      L.o += L.v;
      L.el.setAttribute('d', L.type === 'v'
        ? `M${L.p},0 Q${L.p + L.o},${VH / 2} ${L.p},${VH}`
        : `M0,${L.p} Q${VW / 2},${L.p + L.o} ${VW},${L.p}`);
    }
  }

  /* ---------- Карточки работ ---------- */
  // загрузка картинки с перебором расширений; если на сайте уже есть общая window.loadImage (main.js) — используется она
  const loadImage = typeof window.loadImage === 'function' ? window.loadImage : function (im, src, fail) {
    const base = src.replace(/\.(png|jpe?g|webp)$/i, '');
    const list = [src].concat(['.png', '.jpg', '.jpeg', '.webp'].map(e => base + e).filter(u => u !== src));
    let n = 0;
    im.onerror = () => { n++; if (n < list.length) im.src = list[n]; else if (fail) fail(); };
    im.src = list[0];
  };
  const cards = [], ar = [];   // ar — пропорция w/h каждой карточки (берётся из реального файла)
  function fallback(el, i) {
    el.textContent = ''; el.classList.add('ph'); el.dataset.missing = 1;
    el.style.background = PH[i % PH.length];
    el.textContent = String(i + 1).padStart(2, '0');
  }
  for (let i = 0; i < N; i++) {
    const file = WORKS[i], title = file.replace(/\.(png|jpe?g|webp)$/i, '');
    ar[i] = FMT[i % 8][0] / FMT[i % 8][1];
    const el = document.createElement('div');
    el.className = 'hs-card'; el.dataset.i = i; el.title = title;
    el.setAttribute('role', 'link'); el.setAttribute('aria-label', title);
    el.style.visibility = 'hidden';                         // пока не знаем пропорции файла
    const im = new Image(); im.alt = ''; im.draggable = false;
    im.onload = () => { ar[i] = im.naturalWidth / im.naturalHeight; layout(i); el.style.visibility = ''; };
    // сначала точное имя из списка, затем другие расширения; нет файла — цветная карточка с номером
    const nofile = () => { el.textContent = ''; fallback(el, i); layout(i); el.style.visibility = ''; };
    const base = DIR + encodeURI(title);
    loadImage(im, base + file.slice(title.length), () => loadImage(im, base, nofile));
    el.appendChild(im);
    world.appendChild(el);
    cards.push(el);
  }
  // теги в орбите: те же 3D-движение и перспектива, что у работ. Внутри — .in (текст или canvas для пиксельных):
  // эффект помех вешается на .in, чтобы не мешать 3D-движению самого тега
  const MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono","Courier New",monospace';
  const isPixel = t => t.fx === 'pixel' || t.fx === 'pixelb';
  const tagEls = TAGS.map((t, n) => {
    const el = document.createElement('div');
    el.className = 'hs-tag fx-' + t.fx + ' t' + (n % 3);
    el.style.fontWeight = t.weight;
    const inner = document.createElement(isPixel(t) ? 'canvas' : 'span');
    inner.className = 'in';
    el.appendChild(inner);
    world.appendChild(el);
    return el;
  });
  // пиксельный текст: рисуем мелко на canvas, чёткие пиксели без сглаживания, растягиваем через image-rendering: pixelated
  const PX_FONT = 9;
  function drawPixel(el, t, text) {
    const cv = el.firstChild, ctx = cv.getContext('2d');
    const font = `${t.fx === 'pixelb' ? 700 : 400} ${PX_FONT}px ${MONO}`;
    ctx.font = font;
    const w = Math.ceil(ctx.measureText(text).width) + 2, h = PX_FONT + 4;
    cv.width = w; cv.height = h;
    ctx.font = font; ctx.textBaseline = 'top'; ctx.fillStyle = '#000';
    ctx.fillText(text, 1, 1);
    const img = ctx.getImageData(0, 0, w, h), d = img.data;
    const c = getComputedStyle(el).color.match(/\d+/g) || [0, 0, 0];
    for (let p = 0; p < d.length; p += 4) {
      const on = d[p + 3] > 110;
      d[p] = +c[0]; d[p + 1] = +c[1]; d[p + 2] = +c[2]; d[p + 3] = on ? 255 : 0;
    }
    ctx.putImageData(img, 0, 0);
    el.dataset.pw = w; el.dataset.ph = h;
  }
  function sizeTag(n) {
    const el = tagEls[n], t = TAGS[n], px = t.size * k;
    if (isPixel(t)) {
      const sc = px / PX_FONT * 1.1;
      if (el.dataset.pw) { el.firstChild.style.width = el.dataset.pw * sc + 'px'; el.firstChild.style.height = el.dataset.ph * sc + 'px'; }
    } else el.style.fontSize = px + 'px';
  }
  function syncLang() {
    const en = (document.documentElement.getAttribute('lang') || 'ru').toLowerCase().startsWith('en');
    tagEls.forEach((el, n) => {
      const t = TAGS[n], text = en ? t.en : t.ru;
      if (isPixel(t)) { drawPixel(el, t, text); sizeTag(n); } else el.firstChild.textContent = text;
    });
  }
  new MutationObserver(syncLang).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  // размер карточки по реальной пропорции (px при ширине сцены 1440, на переднем плане ×1.46)
  function cardBox(a) {
    if (a < 0.85) {
      // вертикальные макеты (лендинги, email-рассылки): потолок высоты TALL_MAX_H, общий множитель SIZE_SCALE
      let w = a < 0.5 ? 118 : a < 0.7 ? 128 : 138, h = w / a;
      if (h > TALL_MAX_H) { h = TALL_MAX_H; w = h * a; }
      const m = SIZE_SCALE * DENS;
      return [w * m, h * m];
    }
    // горизонтальные и квадратные — исходные размеры
    let w = a >= 1.5 ? 190 : a >= 1.2 ? 175 : 155, h = w / a;
    if (h > 210) { h = 210; w = h * a; }
    const m = HORIZ_SCALE * DENS;
    return [w * m, h * m];
  }
  function layout(i) {
    const el = cards[i], [bw, bh] = cardBox(ar[i]), w = bw * k, h = bh * k;
    el.style.width = w + 'px'; el.style.height = h + 'px';
    el.style.marginLeft = -w / 2 + 'px'; el.style.marginTop = -h / 2 + 'px';
    if (el.dataset.missing) el.style.fontSize = Math.max(12, 28 * k) + 'px';
  }
  function resize() {
    W = stage.clientWidth; H = stage.clientHeight; k = W / VW;
    scene.style.perspective = (P0 * k) + 'px';
    cards.forEach((el, i) => layout(i));
    tagEls.forEach((el, ti) => sizeTag(ti));   // k — масштаб сцены
  }
  new ResizeObserver(resize).observe(stage);

  /* ---------- Движение по системе: группы с общим направлением ---------- */
  // Крутите числа здесь: w — скорость (рад/с, знак = направление), lanes — [ширина, глубина] орбит, dy — разброс высоты, tilt — наклон кольца
  const MAIN = { w: 0.08,  lanes: [[1.0, 1.0], [0.88, 0.9]], tilt: 0.04,  dy: 0.17 };   // основной поток, все в одну сторону
  const BACK = { w: -0.06, lanes: [[0.7, 0.8], [0.62, 0.7]], tilt: -0.02, dy: 0.26 };   // встречный поток, ближе к героине
  const grp = { main: [], back: [], spiral: [], vert: [] };
  cards.forEach((_, i) => {
    if (i % 18 === 5) grp.spiral.push(i);        // 2 штуки по спирали
    else if (i % 9 === 2) grp.vert.push(i);      // 4 штуки уходят вверх/вниз и заходят с другой стороны
    else if (i % 3 === 1) grp.back.push(i);      // встречное кольцо
    else grp.main.push(i);                       // основное кольцо
  });
  const motion = [];
  [[MAIN, 'main'], [BACK, 'back']].forEach(([G, name]) => grp[name].forEach((i, j, a) => {
    const L = G.lanes[j % 2];
    motion[i] = { type: 'ring', th0: j / a.length * TAU, w: G.w, rx: L[0], rz: L[1], yb: (j % 2 ? 1 : -1) * G.dy, tilt: G.tilt };
  }));
  grp.spiral.forEach((i, j) => motion[i] = { type: 'spiral', th0: j * Math.PI, w: j ? -0.1 : 0.1, sr: j * Math.PI, sw: 0.1, smin: 0.35, smax: 1.0, rx: 1, rz: 1, yb: 0, tilt: 0.05 });
  grp.vert.forEach((i, j, a) => motion[i] = { type: 'vert', th0: j / a.length * TAU + 0.8, w: j % 2 ? -0.07 : 0.07, rx: 0.85, rz: 0.9, yb: 0, tilt: 0.05, vo: (j >> 1) * 0.5, vs: j % 2 ? -0.02 : 0.02 });

  // движение тегов: только на внутренних и дальних линиях орбиты — НЕ на самой передней (lanes[0] основного потока,
  // та, что ближе всего к экрану). У каждого тега своя скорость w (см. TAGS), все идут в одну сторону: слева направо.
  // Когда тег доходит до края орбиты и, с учётом перспективы, начал бы идти справа налево, он плавно гаснет и снова появляется слева.
  const TAG_LANES = [MAIN.lanes[1], BACK.lanes[0], BACK.lanes[1]];
  const TAG_W_DEFAULT = [0.15, 0.125, 0.04, 0.22, 0.185, 0.02];
  tagEls.forEach((_, n) => {
    const w = Math.abs(TAGS[n].w != null ? TAGS[n].w : TAG_W_DEFAULT[n % TAG_W_DEFAULT.length] * (1 + 0.13 * Math.floor(n / TAG_W_DEFAULT.length)));
    const l = TAG_LANES[n % TAG_LANES.length];
    motion[N + n] = { type: 'ring', th0: (n + 0.35) / tagEls.length * TAU, w, rx: l[0], rz: l[1],
      yb: (n % 2 ? 1 : -1) * (0.2 + 0.12 * ((n * 7) % 3)), tilt: MAIN.tilt };
  });

  /* ---------- Глитч ---------- */
  function glitch() {
    if (glitching || !visible || reduce) return;
    glitching = true; lastG = performance.now();
    const cs = getComputedStyle(document.documentElement);
    const cols = theme === 'dark'
      ? [cs.getPropertyValue('--lime').trim() || '#C5F82A', cs.getPropertyValue('--fuchsia').trim() || '#FF4FA3']
      : [cs.getPropertyValue('--accent').trim() || '#E9C94E'];
    const d = 120 + Math.random() * 80;
    tagEls.forEach(el => { el.classList.add('is-glitch'); el.firstChild.style.animationDelay = (Math.random() * 40 | 0) + 'ms'; });
    setTimeout(() => tagEls.forEach(el => el.classList.remove('is-glitch')), d + 40);
    gG.style.opacity = 1;
    setTimeout(() => gG.style.opacity = 0, d * 0.4);
    setTimeout(() => gG.style.opacity = 1, d * 0.55);
    setTimeout(() => gG.style.opacity = 0, d);
    const n = 16 + (Math.random() * 12 | 0);
    for (let j = 0; j < n; j++) {
      const long = Math.random() < 0.28, i = document.createElement('i');
      const w = long ? W * (0.25 + Math.random() * 0.75) : 8 + Math.random() * 70;
      const left = Math.random() < 0.4 ? W / 2 + (Math.random() - 0.5) * W * 0.36 : Math.random() * W - (long ? w * 0.3 : 0);
      i.style.cssText = `left:${left}px;top:${Math.random() * H}px;width:${w}px;height:${Math.random() < 0.4 ? 2 : 1}px;background:${cols[Math.random() * cols.length | 0]}`;
      fx.appendChild(i);
      setTimeout(() => i.remove(), d * (0.5 + Math.random() * 0.6));
    }
    setTimeout(() => glitching = false, d + 60);
  }
  (function sched() { setTimeout(() => { glitch(); sched(); }, 2500 + Math.random() * 1500); })();

  /* ---------- Ввод ---------- */
  let lx = 0, ly = 0;
  window.addEventListener('mousemove', e => {
    const r = stage.getBoundingClientRect();
    const inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
    tmx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
    tmy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    mpx = inside ? (e.clientX - r.left) / r.width * VW : -9999;
    mpy = inside ? (e.clientY - r.top) / r.height * VH : -9999;
    if (Math.hypot(e.clientX - lx, e.clientY - ly) > 110 && performance.now() - lastG > 900) glitch();
    lx = e.clientX; ly = e.clientY;
  }, { passive: true });
  stage.addEventListener('wheel', e => {
    vel = Math.max(-0.04, Math.min(0.04, vel + e.deltaY * 0.00012));
    if (Math.abs(e.deltaY) > 80 && performance.now() - lastG > 900) glitch();
  }, { passive: true });
  let lastY = scrollY;
  window.addEventListener('scroll', () => {
    const dy = scrollY - lastY; lastY = scrollY;
    if (!visible) return;
    vel = Math.max(-0.04, Math.min(0.04, vel + dy * 0.0001));
    if (Math.abs(dy) > 40 && performance.now() - lastG > 900) glitch();
  }, { passive: true });
  let tx = null, down = null, moved = false;
  stage.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchmove', e => {
    const x = e.touches[0].clientX;
    vel = Math.max(-0.04, Math.min(0.04, vel + (x - tx) * 0.0003)); tx = x;
  }, { passive: true });
  stage.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; moved = false; });
  stage.addEventListener('pointermove', e => {
    if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) moved = true;
  });
  // клик по работе → нужная вкладка блока «Работы» (целиком), а не одна картинка
  stage.addEventListener('click', e => {
    const c = e.target.closest('.hs-card');
    if (!c || moved) return;
    const t = targetOf(WORKS[+c.dataset.i]);
    if (t && window.openWorks) window.openWorks(t.type, t.brand, t.id);
  });

  /* ---------- Главный цикл ---------- */
  function frame(t) {
    const dt = Math.min(50, t - lastT); lastT = t;
    vel *= 0.95;
    if (!reduce) { st += dt / 1000; rot += vel; }
    mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
    world.style.transform = `rotateX(${-my * 3}deg) rotateY(${mx * 5}deg)`;

    // героиня: невесомость, качание ±SWAY_DEG° (по часовой и обратно), наклон за курсором
    const sway = reduce ? 0 : Math.sin(t / 1000 / SWAY_SEC * TAU) * SWAY_DEG, bob = reduce ? 0 : Math.sin(t / 1300) * 10 * k;
    girl.style.transform = `translate(-50%,-50%) translateY(${bob}px) rotate(${sway}deg) rotateY(${mx * 10}deg) rotateX(${-my * 7}deg)`;

    // орбита
    const Rx = W * 0.44, Rz = 380 * k, P = P0 * k;
    for (let i = 0; i < N + tagEls.length; i++) {
      const m = motion[i], th = m.th0 + m.w * st + rot, s = Math.sin(th), c = Math.cos(th);
      let f = 1, y = m.yb * H;
      if (m.type === 'spiral') {
        const q = m.sr + m.sw * st;
        f = m.smin + (m.smax - m.smin) * (0.5 + 0.5 * Math.sin(q));
        y += Math.sin(q) * 0.1 * H;
      } else if (m.type === 'vert') {
        y = ((((m.vo + st * m.vs) % 1) + 1) % 1 - 0.5) * 1.5 * H;
      }
      const x = (i >= N ? TAG_DIR : 1) * Rx * m.rx * f * s, z = Rz * m.rz * f * c;
      y += c * m.tilt * H + (reduce ? 0 : Math.sin(st * 1.1 + i) * 6 * k);
      const r = (H / 2 + y * P / (P - z)) / H;
      const e = Math.min(1, Math.max(0, (0.12 - r) / 0.12, (r - 0.88) / 0.12));
      const zn = Math.max(-1, Math.min(1, z / Rz));
      const op0 = (0.55 + 0.45 * (zn + 1) / 2) * (1 - e) * (i >= N ? Math.min(1, Math.max(0, (c - Rz * m.rz / P - 0.02) / 0.2)) : 1), isTag = i >= N, el = isTag ? tagEls[i - N] : cards[i];
      el.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateY(${s * 32}deg)` + (e > 0.01 ? ` skewX(${e * (i % 2 ? 24 : -24)}deg)` : '') + (isTag ? ' translate(-50%,-50%)' : '');
      el.style.opacity = isTag ? op0 * TAG_ALPHA : op0 * ALPHA;   // работы и теги чуть прозрачнее
      if (!isTag) el.style.pointerEvents = op0 > 0.25 ? 'auto' : 'none';
      el.style.clipPath = e > 0.02
        ? `polygon(${e*30}% 0,100% 0,100% 33%,${100-e*40}% 33%,${100-e*40}% 66%,${100-e*10}% 66%,${100-e*10}% 100%,${e*20}% 100%,${e*20}% 66%,0 66%,0 33%,${e*30}% 33%)`
        : 'none';
    }
    updateGrid();
  }
  function loop(t) {
    if (!visible) { running = false; return; }
    frame(t);
    requestAnimationFrame(loop);
  }
  function start() { if (running || !visible) return; running = true; lastT = performance.now(); requestAnimationFrame(loop); }
  // не крутим сцену, пока она не на экране (экономит процессор и батарею)
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) start(); }, { threshold: 0 }).observe(stage);
  window.heroScene = { get running() { return running; } };

  syncTheme();
  syncLang();
  resize();
  start();

  /* ====================================================================
     СЕРДЕЧКО: линейное в покое; по нажатию закрашивается и сердечки разлетаются в разные стороны.
     Повторное нажатие снимает отметку. Состояние не сохраняется (каждое открытие сайта — с нуля).
     ==================================================================== */
  const heartBtn = $('heartBtn');
  if (heartBtn) {
    const HEART = 'M12 21s-7.5-4.6-9.6-9.2C1 8.5 2.9 5 6.2 5c2 0 3.6 1.1 5.8 3.4C14.2 6.1 15.8 5 17.8 5c3.3 0 5.2 3.5 3.8 6.8C19.5 16.4 12 21 12 21z';
    const layer = document.createElement('div');
    layer.className = 'heart-layer'; layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
    const palette = () => theme === 'dark' ? ['#C5F82A', '#FF4FA3', '#ECECF2'] : ['#694EE9', '#E9C94E', '#A592F5'];

    function burst() {
      const r = heartBtn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const cols = palette(), n = 16;
      for (let i = 0; i < n; i++) {
        const size = 12 + Math.random() * 14;
        const ang = (i / n) * TAU + (Math.random() - 0.5) * 0.6, dist = 70 + Math.random() * 90;
        const s = document.createElementNS(NS, 'svg');
        s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', size); s.setAttribute('height', size);
        s.style.left = (cx - size / 2) + 'px'; s.style.top = (cy - size / 2) + 'px';
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', HEART); p.setAttribute('fill', cols[i % cols.length]);
        s.appendChild(p); layer.appendChild(s);
        const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 20, rot = (Math.random() - 0.5) * 90;
        const a = s.animate([
          { transform: 'translate(0,0) scale(.3) rotate(0deg)', opacity: 1 },
          { transform: `translate(${dx}px,${dy}px) scale(${0.8 + Math.random() * 0.6}) rotate(${rot}deg)`, opacity: 0 }
        ], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.15,.7,.3,1)' });
        a.onfinish = () => s.remove();
      }
    }
    heartBtn.addEventListener('click', () => {
      const on = heartBtn.getAttribute('aria-pressed') !== 'true';
      heartBtn.setAttribute('aria-pressed', String(on));
      heartBtn.classList.remove('is-pop'); void heartBtn.offsetWidth; heartBtn.classList.add('is-pop');
      if (on && !reduce) burst();
    });
  }
})();
